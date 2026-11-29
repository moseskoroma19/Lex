import type { CategoryId } from "./categories";

/**
 * Research guides.
 *
 * A research guide lists the statutes and instruments that usually govern
 * each area of law in a jurisdiction. It tells the assistant where to start
 * looking. It is NOT a source: nothing in a guide can be cited. The assistant
 * still has to retrieve the provision from an approved official source in
 * that answer, and lib/verify.ts still marks anything it did not retrieve as
 * unverified.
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

export interface GuideEntry {
  /** Short title as published, e.g. "Labour Act, 2003" */
  title: string;
  /** Official citation, e.g. "Act 651", "PNDCL 111", "L.I. 1833" */
  citation: string;
  /** Areas of law this entry is relevant to. "all" means always include. */
  categories: (CategoryId | "all")[];
  status: GuideStatus;
  /** What it covers and what to watch out for. Plain language, no section numbers from memory. */
  note: string;
  /**
   * Path on the jurisdiction's primary legal publisher (for Ghana, GhaLII),
   * recorded only where it was seen on that publisher when the guide was
   * checked. The assistant may fetch it; it must not cite it unfetched.
   */
  path?: string;
}

export interface ResearchGuide {
  /** ISO date the entries were last checked */
  checkedOn: string;
  /** Base URL that `path` values are relative to */
  publisherBase?: string;
  entries: GuideEntry[];
}

const STATUS_LABEL: Record<GuideStatus, string> = {
  in_force: "in force (confirm amendments)",
  reform_pending: "in force, reform pending",
  recent: "recently enacted",
  repealed: "REPEALED, do not apply",
  bill: "BILL, not law",
};

export function guideEntriesFor(guide: ResearchGuide, category: string): GuideEntry[] {
  const all = category === "other";
  return guide.entries.filter((e) => all || e.categories.includes("all") || e.categories.includes(category as CategoryId));
}

/** Renders the guide for the prompt. Kept as plain text so it caches well per category. */
export function renderGuide(guide: ResearchGuide, category: string): string {
  const lines = guideEntriesFor(guide, category).map((e) => {
    const where = e.path && guide.publisherBase ? ` [${guide.publisherBase}${e.path}]` : "";
    return `- ${e.title} (${e.citation}), ${STATUS_LABEL[e.status]}: ${e.note}${where}`;
  });
  return `Research guide for this area (checked ${guide.checkedOn}). These are leads for where to look, not sources. Never cite an item from this list unless you retrieved its text in this conversation, and confirm from the retrieved text that the provision is current:
${lines.join("\n")}`;
}
