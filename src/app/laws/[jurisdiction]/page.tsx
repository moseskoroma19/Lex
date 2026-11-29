import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs, PublicShell } from "@/components/PublicShell";
import { GuideCaveat, GuideList } from "@/components/GuideList";
import { JURISDICTIONS, getJurisdiction } from "@/lib/jurisdictions";

export function generateStaticParams() {
  return JURISDICTIONS.filter((j) => j.guide).map((j) => ({ jurisdiction: j.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ jurisdiction: string }> }): Promise<Metadata> {
  const j = getJurisdiction((await params).jurisdiction);
  return { title: j ? `Laws of ${j.name} | LEX` : "Laws | LEX" };
}

export default async function LawsIndexPage({ params }: { params: Promise<{ jurisdiction: string }> }) {
  const j = getJurisdiction((await params).jurisdiction);
  if (!j?.guide) notFound();

  return (
    <PublicShell>
      <main className="space-y-8 py-8">
        <div>
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: `/jurisdictions/${j.id}`, label: j.name }, { label: "Laws" }]} />
          <h1 className="font-display text-4xl font-semibold">Laws of {j.name}</h1>
          <p className="mt-4 max-w-3xl text-lg">
            The {j.guide.entries.length} laws LEX starts its research from. Open one to see what it covers, its status and amendments, and
            its official text.
          </p>
        </div>
        <GuideList jurisdictionId={j.id} entries={j.guide.entries} />
        <GuideCaveat guide={j.guide} />
      </main>
    </PublicShell>
  );
}
