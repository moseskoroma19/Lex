import Link from "next/link";

export interface DropdownItem {
  href: string;
  label: string;
  /** Small tag shown after the label, e.g. "beta" */
  tag?: string;
  hint?: string;
}

/**
 * A dropdown of links built on <details>, so it works without JavaScript
 * and is keyboard accessible (Enter / Space on the summary toggles it).
 */
export function LinkDropdown({ title, items }: { title: string; items: DropdownItem[] }) {
  return (
    <details className="lex-dropdown group relative w-full sm:w-60">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg border border-line px-3 py-2 text-sm font-medium hover:border-white">
        {title}
        <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <ul className="absolute z-10 mt-1 max-h-80 w-full overflow-y-auto rounded-lg border border-line bg-[#000] p-1 text-sm">
        {items.map((it) => (
          <li key={it.href}>
            <Link href={it.href} className="flex items-baseline justify-between gap-3 rounded-md px-3 py-2 hover:bg-[#1a1a1a]">
              <span>
                {it.label}
                {it.tag && <span className="ml-2 rounded-full border border-line px-1.5 py-px font-mono text-[0.65rem] tracking-wide uppercase">{it.tag}</span>}
              </span>
              {it.hint && <span className="text-right text-xs text-muted">{it.hint}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
