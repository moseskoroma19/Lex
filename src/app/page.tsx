import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { LinkDropdown } from "@/components/LinkDropdown";
import { LanguagePicker } from "@/components/LanguagePicker";
import { CATEGORIES } from "@/lib/categories";
import { JURISDICTIONS } from "@/lib/jurisdictions";

const AREAS = CATEGORIES.filter((c) => c.id !== "other");

export default function Home() {
  return (
    <PublicShell>
      <section className="max-w-3xl pt-12 pb-8 md:pt-16">
        <div>
          <p className="eyebrow mb-4">Your laws</p>
          <h1 className="font-display text-2xl leading-snug font-semibold sm:text-3xl">
            Understand your legal situation, with the law that actually applies to it.
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/ask" className="btn btn-primary">Describe your situation</Link>
          </div>
        </div>
      </section>

      <section className="flex flex-wrap items-start gap-3 pb-12">
        <LinkDropdown title="Areas of law" items={AREAS.map((c) => ({ href: `/areas/${c.id}`, label: c.label }))} />
        <LinkDropdown
          title="Jurisdictions"
          items={JURISDICTIONS.map((j) => ({
            href: `/jurisdictions/${j.id}`,
            label: j.name,
            tag: j.coverage === "beta" ? "beta" : undefined,
          }))}
        />
        <LanguagePicker />
      </section>

    </PublicShell>
  );
}

