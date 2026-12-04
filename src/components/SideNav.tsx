"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";
import { Logo } from "@/components/Logo";

type Item = { href: string; label: string };

/**
 * Left menu bar on desktop; a top bar with a menu button on phones.
 * `signedIn` is known on signed-in pages; on public (static) pages it is read from the session endpoint after load.
 */
export function SideNav({ signedIn: initial }: { signedIn?: boolean }) {
  const pathname = usePathname();
  const [signedIn, setSignedIn] = useState<boolean>(initial ?? false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (initial !== undefined) return;
    let live = true;
    fetch("/api/auth/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((s) => live && setSignedIn(!!s?.user))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [initial]);

  useEffect(() => setOpen(false), [pathname]);

  const items: Item[] = [
    { href: "/", label: "Home" },
    { href: "/ask", label: "Describe your problem" },
    ...(signedIn ? [{ href: "/dashboard", label: "Dashboard" }] : [{ href: "/signin", label: "Sign in" }]),
  ];

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  const links = (
    <ul className="space-y-1">
      {items.map((it) => (
        <li key={it.href}>
          <Link
            href={it.href}
            aria-current={isActive(it.href) ? "page" : undefined}
            className={`block rounded-lg border px-3 py-2 text-sm font-medium ${
              isActive(it.href) ? "border-white bg-white text-black" : "border-transparent hover:border-line"
            }`}
          >
            {it.label}
          </Link>
        </li>
      ))}
      {signedIn && (
        <li>
          <button
            type="button"
            onClick={() => signOut({ redirectTo: "/" })}
            className="block w-full rounded-lg border border-transparent px-3 py-2 text-left text-sm text-muted hover:border-line"
          >
            Sign out
          </button>
        </li>
      )}
    </ul>
  );

  return (
    <>
      {/* Desktop: fixed left menu bar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-56 flex-col gap-8 border-r border-line bg-[#000] px-4 py-6 md:flex">
        <Logo />
        <nav aria-label="Main">{links}</nav>
      </aside>

      {/* Phone: top bar with a menu button */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-[#000] px-4 py-3 md:hidden">
        <Logo />
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="btn btn-ghost px-3 py-1.5 text-sm"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="sticky top-[61px] z-20 border-b border-line bg-[#000] px-4 py-3 md:hidden">
          {links}
        </nav>
      )}
    </>
  );
}
