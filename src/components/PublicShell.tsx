import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Disclaimer } from "@/components/Disclaimer";

/** Header and footer for the public (signed-out) pages. */
export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <header className="flex items-center justify-between py-5">
        <Logo />
        <nav className="flex items-center gap-2">
          <Link href="/signin" className="btn btn-ghost">Sign in</Link>
          <Link href="/ask" className="btn btn-primary">Describe your problem</Link>
        </nav>
      </header>
      {children}
      <footer className="space-y-4 border-t border-line py-8">
        <Disclaimer />
        <p className="text-xs text-muted">© {new Date().getFullYear()} LEX. Your questions are encrypted, never used to train AI models, and never sold or shared with third parties for their own use.</p>
      </footer>
    </div>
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
