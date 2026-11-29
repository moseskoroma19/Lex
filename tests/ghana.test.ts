import { describe, expect, it } from "vitest";
import { CATEGORY_IDS } from "@/lib/categories";
import { DEFAULT_JURISDICTION_ID, JURISDICTIONS, allowedDomains, getJurisdiction } from "@/lib/jurisdictions";
import { GHANA_GUIDE } from "@/lib/guides/ghana";
import { guideEntriesFor, renderGuide } from "@/lib/legal-guide";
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
    for (const d of domains) expect(d.endsWith(".gh") || d === "ghalii.org").toBe(true);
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
