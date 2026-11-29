import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BetaBadge, Breadcrumbs, PublicShell } from "@/components/PublicShell";
import { GuideCaveat, GuideNotes } from "@/components/GuideList";
import { CATEGORIES } from "@/lib/categories";
import { JURISDICTIONS, getJurisdiction, type LegalSystem } from "@/lib/jurisdictions";
import { guideEntriesFor } from "@/lib/legal-guide";

const LEGAL_SYSTEM: Record<LegalSystem, string> = {
  common_law: "Common law",
  civil_law: "Civil law",
  mixed: "Mixed legal system",
};

export function generateStaticParams() {
  return JURISDICTIONS.map((j) => ({ id: j.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const j = getJurisdiction((await params).id);
  return { title: j ? `${j.name} | LEX` : "Jurisdiction | LEX" };
}

export default async function JurisdictionPage({ params }: { params: Promise<{ id: string }> }) {
  const j = getJurisdiction((await params).id);
  if (!j) notFound();
  const inherited = (j.inherits ?? []).map((id) => getJurisdiction(id)).filter((x) => !!x);
  const areas = CATEGORIES.filter((c) => c.id !== "other");

  return (
    <PublicShell>
      <main className="space-y-12 py-8">
        <div>
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Jurisdictions" }, { label: j.name }]} />
          <h1 className="font-display text-4xl font-semibold">
            {j.name}
            {j.coverage === "beta" && <BetaBadge />}
          </h1>
          {j.legalSystem && <p className="mt-3 text-muted">{LEGAL_SYSTEM[j.legalSystem]}</p>}
          {j.coverage === "general" ? (
            <div role="note" className="mt-5 rounded-[10px] border border-white px-4 py-3 text-sm">
              <strong>General guidance only.</strong> Detailed official sources for {j.name} are not loaded yet, so answers explain the
              usual legal principles without citing specific laws. Confirm anything important with a qualified lawyer in {j.name}.
            </div>
          ) : j.coverage === "beta" ? (
            <div role="note" className="mt-5 rounded-[10px] border border-white px-4 py-3 text-sm">
              <strong>Beta coverage.</strong> Questions about {j.name} are answered from the official sources below, but those sources
              have not yet been reviewed by a qualified lawyer in this jurisdiction and there is no research guide for it yet. Treat
              answers with extra care.
            </div>
          ) : (
            <p className="mt-5 text-sm">
              <strong>Core coverage.</strong> Sources reviewed and tested end to end.
              {j.guide && " There is also a research guide of the main laws in each area."}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/ask?jurisdiction=${j.id}`} className="btn btn-primary">Describe your problem in {j.name}</Link>
          </div>
        </div>

        {j.coverage !== "general" && (
        <section>
          <h2 className="font-display text-2xl font-semibold">What to know</h2>
          <p className="mt-3 max-w-3xl">{j.notes}</p>
          {inherited.length > 0 && (
            <p className="mt-3 text-sm text-muted">
              Also applies here:{" "}
              {inherited.map((x, i) => (
                <span key={x.id}>
                  {i > 0 && ", "}
                  <Link href={`/jurisdictions/${x.id}`} className="underline underline-offset-4">{x.name}</Link>
                </span>
              ))}
              .
            </p>
          )}
        </section>
        )}

        <section>
          <h2 className="font-display text-2xl font-semibold">Areas of law covered</h2>
          <p className="mt-2 text-sm text-muted">
            {j.guide
              ? `Each area lists the main ${j.name} laws.`
              : j.coverage === "general"
                ? `General guidance is available in every area.`
                : `Every area is researched from the official ${j.name} sources below.`}
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((c) => {
              return (
                <li key={c.id}>
                  <Link href={`/areas/${c.id}#${j.id}`} className="card flex items-baseline justify-between gap-3 p-4 hover:bg-[#1a1a1a]">
                    <span className="font-semibold">{c.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          {j.guide && (
            <Link href={`/laws/${j.id}`} className="btn btn-ghost mt-4">All {j.name} laws</Link>
          )}
        </section>

        {j.guide && (
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-semibold">Beyond written laws</h2>
            <GuideNotes notes={j.guide.notes ?? []} />
            <GuideCaveat guide={j.guide} />
          </section>
        )}

        {j.sources.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-semibold">Official sources used</h2>
          <p className="mt-2 text-sm text-muted">
            Only these sites are searched and cited when answering about {j.name}. A reference it did not actually open is marked as
            unverified.
          </p>
          <ul className="mt-4 divide-y divide-line rounded-[10px] border border-line">
            {[...j.sources, ...inherited.flatMap((x) => x.sources.map((s) => ({ ...s, from: x.name })))].map((s) => (
              <li key={s.domain} className="flex flex-wrap items-baseline justify-between gap-2 p-4">
                <span>
                  {s.label}
                  {"from" in s && <span className="ml-2 text-xs text-muted">via {String(s.from)}</span>}
                </span>
                <a href={`https://${s.domain}`} target="_blank" rel="noopener noreferrer" className="font-mono text-sm underline underline-offset-4">
                  {s.domain}
                </a>
              </li>
            ))}
          </ul>
        </section>
        )}

        <section>
          <h2 className="font-display text-2xl font-semibold">Where to get help</h2>
          <p className="mt-3 max-w-3xl">{j.helpPointer}</p>
        </section>
      </main>
    </PublicShell>
  );
}
