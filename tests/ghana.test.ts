import { describe, expect, it } from "vitest";
import { CATEGORY_IDS } from "@/lib/categories";
import { DEFAULT_JURISDICTION_ID, JURISDICTIONS, allowedDomains, getJurisdiction } from "@/lib/jurisdictions";
import { GHANA_GUIDE } from "@/lib/guides/ghana";
import { SOURCE_KIND_LABEL, guideEntriesFor, renderGuide } from "@/lib/legal-guide";
import { jurisdictionContext } from "@/lib/prompt";
import { verifyReferences } from "@/lib/verify";

const gh = getJurisdiction("gh")!;

describe("Ghana jurisdiction", () => {
  it("is first in the list and the default", () => {
    expect(JURISDICTIONS[0].id).toBe("gh");
    expect(DEFAULT_JURISDICTION_ID).toBe("gh");
    expect(gh.coverage).toBe("core");
  });

  it("allows only Ghanaian official sources", () => {
    const domains = allowedDomains(gh);
    expect(domains).toContain("ghalii.org");
    expect(domains).toContain("parliament.gh");
    const nonGh = domains.filter((d) => !d.endsWith(".gh"));
    expect(nonGh.sort()).toEqual(["ghalii.org", "gpclonline.com"]);
    expect(domains).not.toContain("superlawgh.com");
  });
});

describe("Ghana research guide", () => {
  it("covers every legal category", () => {
    for (const c of CATEGORY_IDS) {
      if (c === "other") continue;
      const own = GHANA_GUIDE.entries.filter((e) => e.categories.includes(c));
      expect(own.length, c).toBeGreaterThan(0);
    }
  });

  it("has well-formed, unique entries", () => {
    const keys = new Set<string>();
    for (const e of GHANA_GUIDE.entries) {
      expect(e.title.length).toBeGreaterThan(3);
      expect(e.note.length).toBeGreaterThan(10);
      for (const c of e.categories) expect(c === "all" || CATEGORY_IDS.includes(c)).toBe(true);
      if (e.path) expect(e.path).toMatch(/^\/akn\/gh\/act\//);
      const key = `${e.title}|${e.citation}`;
      expect(keys.has(key), key).toBe(false);
      keys.add(key);
    }
  });

  it("includes every law on Moses's 2026-11-29 list", () => {
    const wanted = ["Act 683", "L.I. 2180", "Act 651", "L.I. 1833", "PNDCL 187", "Act 456", "Act 29", "Act 30", "Act 459", "NRCD 323", "Act 936", "PNDCL 327", "Act 989", "Act 921", "Act 663", "Act 992", "Act 1015", "Act 896", "Act 915", "Act 1151", "Act 891", "Act 930", "Act 612", "Act 987", "Act 1061", "Act 1036", "Act 1047", "Act 220", "CAP 127", "Act 367", "Act 560", "Act 653", "Act 732", "PNDCL 111", "Act 360", "Act 573", "Act 591", "Act 851", "Act 846", "Act 715", "Act 766", "Act 772", "Act 1038", "Act 843", "Act 703", "Act 691", "Act 541", "Act 690", "Act 25", "Act 137", "Act 759", "Act 959", "Act 720", "Act 798", "Act 574", "Act 694"];
    const have = new Set(GHANA_GUIDE.entries.map((e) => e.citation));
    expect(wanted.filter((c) => !have.has(c))).toEqual([]);
  });

  it("classifies each entry's source type consistently with its citation", () => {
    for (const e of GHANA_GUIDE.entries) {
      if (e.citation.startsWith("Act ")) expect(e.kind, e.title).toBe("act");
      if (e.citation.startsWith("L.I.")) expect(e.kind, e.title).toBe("li");
      if (e.citation.startsWith("C.I.")) expect(e.kind, e.title).toBe("ci");
      if (/^(PNDCL|NRCD|CAP)\b/.test(e.citation)) expect(e.kind, e.title).toBe("historical");
      if (e.status === "bill") expect(e.kind, e.title).toBe("bill");
      if (e.status === "repealed") expect(e.replacedBy ?? e.note, e.title).toBeTruthy();
    }
  });

  it("groups the prompt by source type and adds case-law and customary-law notes", () => {
    const text = renderGuide(GHANA_GUIDE, "property");
    const order = ["Constitution", "Acts of Parliament", SOURCE_KIND_LABEL.historical].map((h) => text.indexOf(`${h}:`));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(text).toContain("Court judgments:");
    expect(text).toContain("Customary law:");
    expect(text).toContain("District Assembly by-laws:");
    expect(text).toContain("Amendments and repeals:");
    expect(renderGuide(GHANA_GUIDE, "criminal")).not.toContain("Customary law:");
    expect(renderGuide(GHANA_GUIDE, "tax")).toContain("Replaced by Value Added Tax Act, 2025 (Act 1151)");
  });

  it("never cites a section number from memory", () => {
    for (const e of GHANA_GUIDE.entries) expect(e.note, e.title).not.toMatch(/\b(section|s\.)\s*\d/i);
  });

  it("includes the Constitution in every category and filters the rest", () => {
    const employment = guideEntriesFor(GHANA_GUIDE, "employment").map((e) => e.citation);
    expect(employment).toContain("Act 651");
    expect(employment).not.toContain("Act 1036");
    expect(guideEntriesFor(GHANA_GUIDE, "tax").some((e) => e.title.startsWith("Constitution"))).toBe(true);
    expect(guideEntriesFor(GHANA_GUIDE, "other").length).toBe(GHANA_GUIDE.entries.length);
  });

  it("flags bills and repealed laws so they are not presented as law", () => {
    const text = renderGuide(GHANA_GUIDE, "consumer");
    expect(text).toMatch(/Consumer Protection Bill \(not enacted\), BILL, not law/);
    expect(renderGuide(GHANA_GUIDE, "tax")).toMatch(/Act 870\), REPEALED/);
  });

  it("is added to the prompt as leads, not sources", () => {
    const ctx = jurisdictionContext({ jurisdiction: gh, category: "property", language: "en", today: "2026-11-29" });
    expect(ctx).toContain("Land Act, 2020 (Act 1036)");
    expect(ctx).toContain("not sources");
    expect(ctx).not.toContain("Labour Act, 2003");
  });

  it("does not make a guide link count as verified unless it was retrieved", () => {
    const url = `${GHANA_GUIDE.publisherBase}/akn/gh/act/2003/651`;
    const answer = { references: [{ id: "r1", title: "Labour Act, 2003", url, source_type: "legislation", currency: { status: "unknown", note: "" } }] };
    const [ref] = verifyReferences(answer as any, [], allowedDomains(gh));
    expect(ref.verified).toBe(false);
  });
});

describe("Ghana law pages", () => {
  it("gives every law a unique page slug", async () => {
    const { entrySlug } = await import("@/lib/legal-guide");
    const slugs = GHANA_GUIDE.entries.map(entrySlug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("only has detail for laws in the guide, with sourced PDFs and contents", async () => {
    const { findEntry } = await import("@/lib/legal-guide");
    for (const [slug, d] of Object.entries(GHANA_GUIDE.details ?? {})) {
      expect(findEntry(GHANA_GUIDE, slug), slug).toBeDefined();
      expect(d.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (d.pdf) {
        // GhaLII forbids bulk download and is CC BY-NC: PDFs come from official government sites.
        expect(new URL(d.pdf.url).hostname.endsWith(".gov.gh"), slug).toBe(true);
        expect(d.pdf.edition.length).toBeGreaterThan(10);
      }
      if (d.contents?.length) expect(d.contentsSource, slug).toBeDefined();
    }
  });

  it("has a page for the Constitution with its official PDF", async () => {
    const { findEntry } = await import("@/lib/legal-guide");
    const d = GHANA_GUIDE.details?.["constitution-of-the-republic-of-ghana-1992"];
    expect(findEntry(GHANA_GUIDE, "constitution-of-the-republic-of-ghana-1992")?.kind).toBe("constitution");
    expect(d?.pdf?.url).toMatch(/^https:\/\/audit\.gov\.gh\//);
    expect(d?.contents?.length).toBe(27);
  });
});

describe("Ghana amendment records", () => {
  it("only lists real guide titles as not checked", () => {
    const titles = new Set(GHANA_GUIDE.entries.map((e) => e.title));
    for (const t of GHANA_GUIDE.amendmentCheck?.notChecked ?? []) expect(titles.has(t), t).toBe(true);
  });

  it("gives every law an amendments line", async () => {
    const { amendmentsText } = await import("@/lib/legal-guide");
    for (const e of GHANA_GUIDE.entries) expect(amendmentsText(GHANA_GUIDE, e).length, e.title).toBeGreaterThan(5);
    const dv = GHANA_GUIDE.entries.find((e) => e.title === "Domestic Violence Act, 2007")!;
    expect(amendmentsText(GHANA_GUIDE, dv)).toMatch(/^No amendments found as of 29 November 2026/);
  });

  it("marks laws repealed in 2026", () => {
    const gipc = GHANA_GUIDE.entries.find((e) => e.citation === "Act 865")!;
    expect(gipc.status).toBe("repealed");
    expect(gipc.replacedBy).toMatch(/Act 1173/);
    const rtr = GHANA_GUIDE.entries.find((e) => e.citation === "L.I. 2180")!;
    expect(rtr.status).toBe("repealed");
  });
});
