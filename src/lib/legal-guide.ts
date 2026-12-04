import type { CategoryId } from "./categories";

/**
 * Research guides.
 *
 * A research guide lists the statutes and instruments that usually govern
 * each area of law in a jurisdiction, organised by type of source, plus
 * notes on case law, customary law, local by-laws and treaties. It tells the
 * assistant where to start looking. It is NOT a source: nothing in a guide
 * can be cited. The assistant still has to retrieve the provision from an
 * approved official source in that answer, and lib/verify.ts still marks
 * anything it did not retrieve as unverified.
 *
 * Entries were checked for their title, number and year against the
 * jurisdiction's official or authoritative publisher on `checkedOn`. That
 * check is not a section-by-section currency review, so the assistant is
 * told to confirm currency from the retrieved text every time.
 */

export type GuideStatus =
  /** Believed in force. Amendments may exist; confirm from the text. */
  | "in_force"
  /** In force, but a replacement or major amendment has been proposed. */
  | "reform_pending"
  /** Enacted recently; commentary and consolidations may lag behind. */
  | "recent"
  /** Repealed or abolished. Listed so the assistant does not rely on it. */
  | "repealed"
  /** A bill, not law. Listed so the assistant does not present it as law. */
  | "bill";

/** Type of written source, in order of authority. */
export type SourceKind =
  | "constitution"
  /** Acts of Parliament */
  | "act"
  /** Laws and decrees of earlier regimes still in force (e.g. PNDCL, NRCD, CAP) */
  | "historical"
  /** Legislative Instruments: regulations made under an Act */
  | "li"
  /** Constitutional Instruments: mostly rules of court */
  | "ci"
  /** International and regional treaties */
  | "treaty"
  /** Bills before Parliament: not law */
  | "bill";

export const SOURCE_KIND_ORDER: SourceKind[] = ["constitution", "act", "historical", "li", "ci", "treaty", "bill"];

export const SOURCE_KIND_LABEL: Record<SourceKind, string> = {
  constitution: "Constitution",
  act: "Acts of Parliament",
  historical: "PNDC laws and earlier decrees still in force",
  li: "Legislative Instruments (L.I.)",
  ci: "Constitutional Instruments (C.I.)",
  treaty: "International treaties",
  bill: "Bills (not law)",
};

export interface GuideEntry {
  /** Short title as published, e.g. "Labour Act, 2003" */
  title: string;
  /** Official citation, e.g. "Act 651", "PNDCL 111", "L.I. 1833" */
  citation: string;
  kind: SourceKind;
  /** Areas of law this entry is relevant to. "all" means always include. */
  categories: (CategoryId | "all")[];
  status: GuideStatus;
  /** What it covers and what to watch out for. Plain language, no section numbers from memory. */
  note: string;
  /** Known amending instruments, by citation. Not exhaustive. */
  amendedBy?: string[];
  /** The instrument that replaced this one, for repealed entries. */
  replacedBy?: string;
  /**
   * Path on the jurisdiction's primary legal publisher (for Ghana, GhaLII),
   * recorded only where it was seen on that publisher when the guide was
   * checked. The assistant may fetch it; it must not cite it unfetched.
   */
  path?: string;
}

/** Guidance on sources that are not single instruments: case law, customary law, by-laws. */
export interface GuideNote {
  heading: string;
  text: string;
  /** Limit to these categories; omit to show for every category. */
  categories?: CategoryId[];
}

/** A document LEX links to or shows, with who published it. */
export interface LawSource {
  /** Who published this copy, e.g. "Ghana Audit Service" */
  publisher: string;
  url: string;
}

/**
 * Extra detail for a law's page in LEX, gathered from a named source.
 *
 * Everything here must be copied from the source it names, on `checkedOn`.
 * Never fill a field from memory. LEX links to official PDFs rather than
 * re-hosting them, because publishers' licences differ (GhaLII content is
 * CC BY-NC 4.0 and its terms forbid scraping and bulk download).
 */
export interface LawDetail {
  checkedOn: string;
  /** Official PDF, shown in LEX's viewer and opened from the publisher for download */
  pdf?: LawSource & {
    /** Which version this copy is, and anything a reader should know about it */
    edition: string;
  };
  /** Parts or chapters, with headings exactly as printed in `contentsSource` */
  contents?: string[];
  contentsSource?: LawSource;
}

export interface ResearchGuide {
  /** ISO date the entries were last checked */
  checkedOn: string;
  /** Base URL that `path` values are relative to */
  publisherBase?: string;
  /** Publisher's name for links, e.g. "GhaLII" */
  publisherName?: string;
  entries: GuideEntry[];
  notes?: GuideNote[];
  /**
   * When entries without `amendedBy` were searched for amendments, and where.
   * Lets law pages say "no amendments found as of <date>" rather than nothing.
   */
  amendmentCheck?: {
    on: string;
    /** Where amendments were looked for, in plain words */
    sources: string;
    /** Titles that could not be checked */
    notChecked: string[];
  };
  /** Detail for law pages, keyed by entrySlug() */
  details?: Record<string, LawDetail>;
}

/** URL-safe id for a guide entry, from its title, e.g. "labour-act-2003". */
export function entrySlug(e: Pick<GuideEntry, "title">): string {
  return e.title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function findEntry(guide: ResearchGuide, slug: string): GuideEntry | undefined {
  return guide.entries.find((e) => entrySlug(e) === slug);
}

/** The publisher's page for an entry (e.g. on GhaLII), when one was recorded. */
export function entryPublisherUrl(guide: ResearchGuide, e: GuideEntry): string | undefined {
  return e.path && guide.publisherBase ? `${guide.publisherBase}${e.path}` : undefined;
}

const STATUS_LABEL: Record<GuideStatus, string> = {
  in_force: "in force (confirm amendments)",
  reform_pending: "in force, reform pending",
  recent: "recently enacted",
  repealed: "REPEALED, do not apply",
  bill: "BILL, not law",
};

/** Plain-language status for people reading a guide in the app. */
export const STATUS_LABEL_PUBLIC: Record<GuideStatus, string> = {
  in_force: "In force",
  reform_pending: "In force, reform pending",
  recent: "Recently enacted",
  repealed: "Repealed",
  bill: "Bill, not yet law",
};

/** Guide notes that apply to a category (notes without categories apply to all). */
export function guideNotesFor(guide: ResearchGuide, category: string): GuideNote[] {
  return (guide.notes ?? []).filter((n) => applies(n.categories, category));
}

function applies(categories: readonly string[] | undefined, category: string): boolean {
  return category === "other" || !categories || categories.includes("all") || categories.includes(category);
}

export function guideEntriesFor(guide: ResearchGuide, category: string): GuideEntry[] {
  return guide.entries.filter((e) => applies(e.categories, category));
}

function renderEntry(guide: ResearchGuide, e: GuideEntry): string {
  const extra: string[] = [];
  if (e.amendedBy?.length) extra.push(`Amended by ${e.amendedBy.join(", ")}.`);
  if (e.replacedBy) extra.push(`Replaced by ${e.replacedBy}.`);
  const where = e.path && guide.publisherBase ? ` [${guide.publisherBase}${e.path}]` : "";
  return `- ${e.title} (${e.citation}), ${STATUS_LABEL[e.status]}: ${e.note}${extra.length ? ` ${extra.join(" ")}` : ""}${where}`;
}

/** Renders the guide for the prompt, grouped by type of source. */
export function renderGuide(guide: ResearchGuide, category: string): string {
  const entries = guideEntriesFor(guide, category);
  const groups = SOURCE_KIND_ORDER.map((kind) => {
    const items = entries.filter((e) => e.kind === kind);
    return items.length ? `${SOURCE_KIND_LABEL[kind]}:\n${items.map((e) => renderEntry(guide, e)).join("\n")}` : "";
  }).filter(Boolean);
  const notes = (guide.notes ?? []).filter((n) => applies(n.categories, category)).map((n) => `${n.heading}: ${n.text}`);
  return `Research guide for this area (checked ${guide.checkedOn}). These are leads for where to look, not sources. Never cite an item from this guide unless you retrieved its text in this conversation, and confirm from the retrieved text that the provision is current:

${[...groups, ...notes].join("\n\n")}`;
}

/** Plain-language amendments line for a law page. */
export function amendmentsText(guide: ResearchGuide, e: GuideEntry): string {
  if (e.amendedBy?.length) return e.amendedBy.join("; ");
  if (e.kind === "treaty") return "Not tracked for treaties. Check the treaty body for protocols and Ghana's reservations.";
  const check = guide.amendmentCheck;
  if (check && !check.notChecked.includes(e.title)) {
    return `No amendments found as of ${formatDate(check.on)} (searched ${check.sources}). Older amendments are sometimes missing from online records, so check the official text.`;
  }
  return "Not checked yet. Check the official text for amendments.";
}

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
