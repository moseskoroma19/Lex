"use client";

import { useEffect, useState } from "react";
import { LANGUAGES } from "@/lib/categories";
import { LANGUAGE_COOKIE, saveLanguage, validLanguage } from "@/lib/language-pref";

/** Compact language dropdown. The choice is remembered and pre-selected on Describe your problem. */
export function LanguagePicker() {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const m = document.cookie.match(new RegExp(`(?:^|; )${LANGUAGE_COOKIE}=([^;]+)`));
    const saved = validLanguage(m?.[1]);
    if (saved) setLang(saved);
  }, []);

  return (
    <label className="relative block w-full sm:w-60">
      <span className="sr-only">Language</span>
      <select
        value={lang}
        onChange={(e) => {
          setLang(e.target.value);
          saveLanguage(e.target.value);
        }}
        className="w-full cursor-pointer appearance-none rounded-lg border border-line bg-[#000] px-3 py-2 pr-9 text-sm font-medium hover:border-white"
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.code === lang ? `Language: ${l.label}` : l.label}
          </option>
        ))}
      </select>
      <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </label>
  );
}
