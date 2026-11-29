import Link from "next/link";
import { SideNav } from "@/components/SideNav";
import { Disclaimer } from "@/components/Disclaimer";

/** Header and footer for the public (signed-out) pages. */
export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SideNav />
      <div className="md:pl-56">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {children}
          <footer className="space-y-4 border-t border-line py-8">
            <Disclaimer />
            <p className="text-xs text-muted">© {new Date().getFullYear()} LEX. Your questions are encrypted, never used to train AI models, and never sold or shared with third parties for their own use.</p>
          </footer>
        </div>
      </div>
    </>
  );
}

export function BetaBadge() {
  return <span className="ml-1.5 rounded-full border border-line px-1.5 py-px align-middle font-mono text-[0.65rem] tracking-wide uppercase">beta</span>;
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="eyebrow mb-4 flex flex-wrap gap-2">
      {items.map((it, i) => (
        <span key={it.label} className="flex gap-2">
          {i > 0 && <span aria-hidden>/</span>}
          {it.href ? <Link href={it.href} className="underline-offset-4 hover:underline">{it.label}</Link> : <span aria-current="page">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}
