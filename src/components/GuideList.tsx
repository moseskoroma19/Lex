import { SOURCE_KIND_LABEL, SOURCE_KIND_ORDER, STATUS_LABEL_PUBLIC, type GuideEntry, type GuideNote, type ResearchGuide } from "@/lib/legal-guide";

/** Shows research-guide entries grouped by type of source, with their status. */
export function GuideList({ guide, entries }: { guide: ResearchGuide; entries: GuideEntry[] }) {
  return (
    <div className="space-y-6">
      {SOURCE_KIND_ORDER.map((kind) => {
        const items = entries.filter((e) => e.kind === kind);
        if (!items.length) return null;
        return (
          <div key={kind}>
            <h4 className="eyebrow mb-2">{SOURCE_KIND_LABEL[kind]}</h4>
            <ul className="divide-y divide-line rounded-[10px] border border-line">
              {items.map((e) => (
                <li key={`${e.title}-${e.citation}`} className="p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="font-semibold">
                      {e.path && guide.publisherBase ? (
                        <a href={`${guide.publisherBase}${e.path}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                          {e.title}
                        </a>
                      ) : (
                        e.title
                      )}
                      <span className="ml-2 font-mono text-xs font-normal">{e.citation}</span>
                    </p>
                    <span className={`rounded-full border px-2 py-0.5 text-xs ${e.status === "repealed" || e.status === "bill" ? "border-white" : "border-line"}`}>
                      {STATUS_LABEL_PUBLIC[e.status]}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted">{e.note}</p>
                  {(e.amendedBy?.length || e.replacedBy) && (
                    <p className="mt-1 text-xs text-muted">
                      {e.amendedBy?.length ? `Amended by ${e.amendedBy.join(", ")}. ` : ""}
                      {e.replacedBy ? `Replaced by ${e.replacedBy}.` : ""}
                    </p>
                  )}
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
