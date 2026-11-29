import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BetaBadge, Breadcrumbs, PublicShell } from "@/components/PublicShell";
import { GuideCaveat, GuideList, GuideNotes } from "@/components/GuideList";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { JURISDICTIONS } from "@/lib/jurisdictions";
import { guideEntriesFor, guideNotesFor } from "@/lib/legal-guide";

const AREAS = CATEGORIES.filter((c) => c.id !== "other");

export function generateStaticParams() {
  return AREAS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const c = getCategory((await params).id);
  return { title: c ? `${c.label} | LEX` : "Area of law | LEX" };
}

export default async function AreaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = getCategory(id);
  if (!c || c.id === "other") notFound();

  const withGuide = JURISDICTIONS.filter((j) => j.guide);
  const without = JURISDICTIONS.filter((j) => !j.guide);

  return (
    <PublicShell>
      <main className="space-y-12 py-8">
        <div>
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Areas of law" }, { label: c.label }]} />
          <h1 className="font-display text-4xl font-semibold">{c.label}</h1>
          <p className="mt-4 max-w-3xl text-lg">{c.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/ask?category=${c.id}`} className="btn btn-primary">Describe your {c.label.toLowerCase()} problem</Link>
          </div>
        </div>

        {withGuide.map((j) => {
          const guide = j.guide!;
          const entries = guideEntriesFor(guide, c.id);
          const notes = guideNotesFor(guide, c.id);
          return (
            <section key={j.id} id={j.id} className="scroll-mt-6 space-y-5">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  Relevant laws in{" "}
                  <Link href={`/jurisdictions/${j.id}`} className="underline underline-offset-4">{j.name}</Link>
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {entries.length} {entries.length === 1 ? "law" : "laws"} LEX starts from for {c.label.toLowerCase()} in {j.name}.
                </p>
              </div>
              <GuideList jurisdictionId={j.id} entries={entries} />
              <GuideNotes notes={notes} />
              <GuideCaveat guide={guide} />
            </section>
          );
        })}

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Other jurisdictions</h2>
          <p className="max-w-3xl text-sm text-muted">
            LEX does not have a research guide for these yet. It still answers {c.label.toLowerCase()} questions for them by searching
            their official sources, and links every source it cites.
          </p>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {without.map((j) => (
              <li key={j.id} id={j.id} className="scroll-mt-6">
                <Link href={`/jurisdictions/${j.id}`} className="card block p-4 hover:bg-[#1a1a1a]">
                  <span className="font-semibold">
                    {j.name}
                    {j.coverage === "beta" && <BetaBadge />}
                  </span>
                  <span className="mt-1 block text-xs text-muted">{j.sources.map((s) => s.domain).join(", ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </PublicShell>
  );
}
