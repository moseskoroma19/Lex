import Link from "next/link";
import { entrySlug, SOURCE_KIND_LABEL, SOURCE_KIND_ORDER, STATUS_LABEL_PUBLIC, type GuideEntry, type GuideNote, type ResearchGuide } from "@/lib/legal-guide";

/**
 * Shows research-guide entries as small title-only buttons, grouped by type of source.
 * Each opens the law's own page in LEX, where its description, status and official text are.
 * Repealed laws and bills keep a short tag so they are never mistaken for current law.
 */
export function GuideList({ jurisdictionId, entries }: { jurisdictionId: string; entries: GuideEntry[] }) {
  return (
    <div className="space-y-5">
      {SOURCE_KIND_ORDER.map((kind) => {
        const items = entries.filter((e) => e.kind === kind);
        if (!items.length) return null;
        return (
          <div key={kind}>
            <h4 className="eyebrow mb-2">{SOURCE_KIND_LABEL[kind]}</h4>
            <ul className="flex flex-wrap gap-2">
              {items.map((e) => (
                <li key={`${e.title}-${e.citation}`}>
                  <Link href={`/laws/${jurisdictionId}/${entrySlug(e)}`} className="btn btn-ghost px-3 py-1.5 text-sm">
                    {e.title}
                    {(e.status === "repealed" || e.status === "bill") && (
                      <span className="rounded-full border border-white px-1.5 text-[0.65rem] uppercase">{STATUS_LABEL_PUBLIC[e.status].split(",")[0]}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function GuideNotes({ notes }: { notes: GuideNote[] }) {
  if (!notes.length) return null;
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {notes.map((n) => (
        <div key={n.heading} className="card p-4">
          <h4 className="font-semibold">{n.heading}</h4>
          <p className="mt-1 text-sm text-muted">{n.text}</p>
        </div>
      ))}
    </div>
  );
}

export function GuideCaveat({ guide }: { guide: ResearchGuide }) {
  return (
    <p className="text-xs text-muted">
      Titles and citations checked on {guide.checkedOn}. This list shows where LEX starts its research. It is not a statement that a
      provision applies to you or is current: LEX retrieves and checks the official text every time it answers, and anything marked
      as a bill is not law.
    </p>
  );
}
