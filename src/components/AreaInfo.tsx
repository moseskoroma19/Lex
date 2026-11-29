import Link from "next/link";
import { GuideCaveat, GuideList, GuideNotes } from "@/components/GuideList";
import { getCategory } from "@/lib/categories";
import type { Jurisdiction } from "@/lib/jurisdictions";
import { guideEntriesFor, guideNotesFor } from "@/lib/legal-guide";

/** What an area of law covers in a jurisdiction, and the laws LEX starts from. Same content as the area page. */
export function AreaInfo({ jurisdiction: j, categoryId }: { jurisdiction: Jurisdiction; categoryId: string }) {
  const c = getCategory(categoryId);
  if (!c || c.id === "other") return null;
  const entries = j.guide ? guideEntriesFor(j.guide, c.id) : [];
  const notes = j.guide ? guideNotesFor(j.guide, c.id) : [];

  return (
    <section aria-label={`${c.label} in ${j.name}`} className="space-y-5">
      <div>
        <p className="eyebrow">{j.name}</p>
        <h2 className="mt-1 font-display text-2xl font-semibold">{c.label}</h2>
        <p className="mt-2 max-w-3xl">{c.description}</p>
      </div>
      {j.guide ? (
        <>
          <p className="text-sm text-muted">
            {entries.length} {entries.length === 1 ? "law" : "laws"} LEX starts from for {c.label.toLowerCase()} in {j.name}. Open one to
            read about it and its official text.
          </p>
          <GuideList jurisdictionId={j.id} entries={entries} />
          <GuideNotes notes={notes} />
          <GuideCaveat guide={j.guide} />
        </>
      ) : (
        <p className="max-w-3xl text-sm text-muted">
          LEX doesn&apos;t have a list of the main {j.name} laws for this area yet. It still answers by searching these official sources:{" "}
          {j.sources.map((s) => s.domain).join(", ")}.
        </p>
      )}
      <p className="text-sm">
        <Link href={`/areas/${c.id}#${j.id}`} className="underline underline-offset-4">
          Open the {c.label.toLowerCase()} page
        </Link>
      </p>
    </section>
  );
}
