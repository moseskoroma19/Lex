import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { LinkDropdown } from "@/components/LinkDropdown";
import { CATEGORIES } from "@/lib/categories";
import { JURISDICTIONS } from "@/lib/jurisdictions";

const AREAS = CATEGORIES.filter((c) => c.id !== "other");

const STRUCTURE = [
  "Summary of your situation",
  "Which jurisdiction's law applies",
  "Relevant laws and provisions",
  "Your rights and obligations",
  "Your options, with pros and cons",
  "Risks and deadlines",
  "Recommended next steps",
  "Verified links to official sources",
  "Whether you need a lawyer",
];

export default function Home() {
  return (
    <PublicShell>
      <section className="grid gap-10 py-12 md:grid-cols-[1.2fr_1fr] md:py-20">
        <div>
          <p className="eyebrow mb-4">Legal information for where you live</p>
          <h1 className="font-display text-4xl leading-tight font-semibold sm:text-5xl">
            Understand your legal situation, with the law that actually applies to you.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Describe what happened in plain words. LEX researches the official legislation and case law for your
            jurisdiction and explains your rights, options, risks and next steps, with every source linked and checked.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/ask" className="btn btn-primary">Describe your situation</Link>
            <Link href="#how" className="btn btn-ghost">How LEX works</Link>
          </div>
        </div>
        <div className="card p-6">
          <p className="eyebrow mb-3">Every answer includes</p>
          <ol className="space-y-2">
            {STRUCTURE.map((s, i) => (
              <li key={s} className="flex gap-3 text-sm">
                <span className="font-mono text-muted">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="how" className="grid gap-4 py-10 md:grid-cols-3">
        {[
          ["Jurisdiction first", "Pick your country or state, or let LEX suggest it from your location. Answers use that jurisdiction's law, and flag where another might apply."],
          ["No invented citations", "LEX can only cite pages it retrieved from approved official sources while answering. Anything it cannot match is clearly marked as unverified."],
          ["Honest about uncertainty", "Every answer lists its assumptions, what it is unsure about, and whether you should speak to a lawyer, with urgent deadlines up front."],
        ].map(([t, d]) => (
          <div key={t} className="card p-5">
            <h2 className="font-display text-lg font-semibold">{t}</h2>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </div>
        ))}
      </section>

      <section className="grid items-start gap-4 py-10 md:grid-cols-2">
        <LinkDropdown
          title="Areas of law"
          summary={`${AREAS.length} areas. Pick one to see what it covers and the laws that apply.`}
          items={AREAS.map((c) => ({ href: `/areas/${c.id}`, label: c.label }))}
        />
        <LinkDropdown
          title="Jurisdictions"
          summary={`${JURISDICTIONS.length} jurisdictions. Pick one to see what LEX covers there.`}
          items={JURISDICTIONS.map((j) => ({
            href: `/jurisdictions/${j.id}`,
            label: j.name,
            tag: j.coverage === "beta" ? "beta" : undefined,
          }))}
        />
      </section>

    </PublicShell>
  );
}

