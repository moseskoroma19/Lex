import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs, PublicShell } from "@/components/PublicShell";
import { categoryLabel } from "@/lib/categories";
import { JURISDICTIONS, getJurisdiction } from "@/lib/jurisdictions";
import { SOURCE_KIND_LABEL, amendmentsText, STATUS_LABEL_PUBLIC, entryPublisherUrl, entrySlug, findEntry } from "@/lib/legal-guide";

export function generateStaticParams() {
  return JURISDICTIONS.flatMap((j) => (j.guide ? j.guide.entries.map((e) => ({ jurisdiction: j.id, slug: entrySlug(e) })) : []));
}

async function load(params: Promise<{ jurisdiction: string; slug: string }>) {
  const { jurisdiction, slug } = await params;
  const j = getJurisdiction(jurisdiction);
  const guide = j?.guide;
  const entry = guide && findEntry(guide, slug);
  if (!j || !guide || !entry) return null;
  return { j, guide, entry, detail: guide.details?.[slug] };
}

export async function generateMetadata({ params }: { params: Promise<{ jurisdiction: string; slug: string }> }): Promise<Metadata> {
  const found = await load(params);
  return { title: found ? `${found.entry.title} | LEX` : "Law | LEX" };
}

const STATUS_WARNING: Partial<Record<string, string>> = {
  repealed: "This law has been repealed. LEX lists it so it is not relied on by mistake.",
  bill: "This is a bill before Parliament, not law. It has no legal effect unless it is passed and assented to.",
  reform_pending: "A replacement or major amendment has been proposed. Check the current position before relying on this law.",
};

export default async function LawPage({ params }: { params: Promise<{ jurisdiction: string; slug: string }> }) {
  const found = await load(params);
  if (!found) notFound();
  const { j, guide, entry, detail } = found;
  const publisherUrl = entryPublisherUrl(guide, entry);
  const publisher = guide.publisherName ?? "the official publisher";
  const areas = entry.categories.filter((c) => c !== "all" && c !== "other");
  const askCategory = areas[0] ?? "other";
  const warning = STATUS_WARNING[entry.status];

  return (
    <PublicShell>
      <main className="space-y-10 py-8">
        <div>
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: `/jurisdictions/${j.id}`, label: j.name },
              { href: `/laws/${j.id}`, label: "Laws" },
              { label: entry.title },
            ]}
          />
          <p className="eyebrow">{SOURCE_KIND_LABEL[entry.kind]}</p>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{entry.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm">{entry.citation}</span>
            <span className={`rounded-full border px-2 py-0.5 text-xs ${warning ? "border-white" : "border-line"}`}>
              {STATUS_LABEL_PUBLIC[entry.status]}
            </span>
          </div>
          {warning && <p className="mt-4 max-w-3xl rounded-[10px] border border-white p-4 text-sm">{warning}</p>}
        </div>

        <section className="grid gap-6 md:grid-cols-3">
          <div className="space-y-3 md:col-span-2">
            <h2 className="font-display text-2xl font-semibold">What it covers</h2>
            <p className="text-lg">{entry.note}</p>
            <p className="text-xs text-muted">
              LEX&apos;s plain-language summary, checked on {guide.checkedOn}. It is not the text of the law: read the official text below
              before relying on any provision.
            </p>
          </div>
          <dl className="card space-y-4 p-4 text-sm">
            <div>
              <dt className="eyebrow">Status</dt>
              <dd className="mt-1">{STATUS_LABEL_PUBLIC[entry.status]}</dd>
            </div>
            <div>
              <dt className="eyebrow">Amendments</dt>
              <dd className="mt-1">
                {entry.amendedBy?.length ? (
                  <ul className="list-disc space-y-1 pl-4">
                    {entry.amendedBy.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                ) : (
                  amendmentsText(guide, entry)
                )}
              </dd>
            </div>
            {entry.replacedBy && (
              <div>
                <dt className="eyebrow">Replaced by</dt>
                <dd className="mt-1">{entry.replacedBy}</dd>
              </div>
            )}
            <div>
              <dt className="eyebrow">Areas of law</dt>
              <dd className="mt-1 flex flex-wrap gap-2">
                {entry.categories.includes("all") ? (
                  <span>Every area</span>
                ) : (
                  areas.map((c) => (
                    <Link key={c} href={`/areas/${c}#${j.id}`} className="underline underline-offset-4">
                      {categoryLabel(c)}
                    </Link>
                  ))
                )}
              </dd>
            </div>
          </dl>
        </section>

        {detail?.contents?.length ? (
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-semibold">Contents</h2>
            <ol className="divide-y divide-line rounded-[10px] border border-line">
              {detail.contents.map((c) => (
                <li key={c} className="px-4 py-3">{c}</li>
              ))}
            </ol>
            {detail.contentsSource && (
              <p className="text-xs text-muted">
                Headings as printed in the copy published by{" "}
                <a href={detail.contentsSource.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {detail.contentsSource.publisher}
                </a>
                , read on {detail.checkedOn}.
              </p>
            )}
          </section>
        ) : null}

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Official text</h2>
          {detail?.pdf && (
            <div className="space-y-3">
              <div className="hidden overflow-hidden rounded-[10px] border border-line bg-white md:block">
                <iframe
                  src={`${detail.pdf.url}#view=FitH`}
                  title={`${entry.title}, official PDF`}
                  className="block h-[75vh] w-full"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={detail.pdf.url} target="_blank" rel="noopener noreferrer" download className="btn btn-primary">
                  Download PDF
                </a>
                <a href={detail.pdf.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Open PDF in a new tab
                </a>
              </div>
              <p className="text-xs text-muted">
                From {detail.pdf.publisher}. {detail.pdf.edition}{" "}
                <span className="hidden md:inline">If the PDF does not appear above, your browser may not show PDFs inside a page: use Open PDF instead.</span>
                <span className="md:hidden">On a phone the PDF opens full screen in your browser&apos;s PDF viewer.</span>
              </p>
            </div>
          )}
          {publisherUrl ? (
            <div className="card flex flex-wrap items-center justify-between gap-4 p-4">
              <p className="max-w-2xl text-sm">
                {publisher} publishes the full text{detail?.pdf ? ", with its version history" : " and the official PDF"}. It is the
                best place to check the current, amended version.
              </p>
              <a href={publisherUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Read on {publisher}
              </a>
            </div>
          ) : (
            !detail?.pdf && (
              <p className="max-w-3xl text-sm text-muted">
                LEX has not linked the official text of this law yet. When you ask about it, LEX searches the official {j.name} sources and
                links the text it finds.
              </p>
            )
          )}
        </section>

        <section className="card flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <h2 className="font-display text-xl font-semibold">Does this law apply to you?</h2>
            <p className="mt-1 text-sm text-muted">Describe your situation and LEX will check the current official text for you.</p>
          </div>
          <Link href={`/ask?category=${askCategory}&jurisdiction=${j.id}`} className="btn btn-primary">
            Describe your problem
          </Link>
        </section>
      </main>
    </PublicShell>
  );
}
