import { cookies, headers } from "next/headers";
import { LANGUAGE_COOKIE, validLanguage } from "@/lib/language-pref";
import { AskPanel } from "@/components/AskPanel";
import { AreaInfo } from "@/components/AreaInfo";
import { Disclaimer } from "@/components/Disclaimer";
import { DEFAULT_JURISDICTION_ID, JURISDICTIONS, getJurisdiction, suggestJurisdiction } from "@/lib/jurisdictions";
import { CATEGORY_IDS } from "@/lib/categories";
import type { ReactNode } from "react";

export const metadata = { title: "Describe your problem" };

export default async function AskPage({ searchParams }: { searchParams: Promise<{ category?: string; jurisdiction?: string }> }) {
  const h = await headers();
  const suggested = suggestJurisdiction(h.get("x-vercel-ip-country"), h.get("x-vercel-ip-country-region"));
  const { category, jurisdiction } = await searchParams;
  const chosen = jurisdiction ? getJurisdiction(jurisdiction) : undefined;
  const defaultCategory = CATEGORY_IDS.includes(category as never) ? category : "other";

  // Details for every jurisdiction and area, so the page can show them as soon as both are picked.
  const areaInfo: Record<string, ReactNode> = {};
  for (const j of JURISDICTIONS) {
    for (const c of CATEGORY_IDS) {
      if (c !== "other") areaInfo[`${j.id}:${c}`] = <AreaInfo jurisdiction={j} categoryId={c} />;
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">What's happening?</h1>
        {!chosen && suggested && (
          <p className="mt-2 text-muted">
            Based on your location we&apos;ve selected <strong>{suggested.name}</strong>; change it if that&apos;s wrong.
          </p>
        )}
      </div>
      <Disclaimer />
      <AskPanel
        jurisdictions={JURISDICTIONS.map((j) => ({ id: j.id, name: j.name, coverage: j.coverage }))}
        defaultJurisdictionId={chosen?.id ?? suggested?.id ?? DEFAULT_JURISDICTION_ID}
        defaultLanguage={validLanguage((await cookies()).get(LANGUAGE_COOKIE)?.value) ?? "en"}
        defaultCategory={defaultCategory}
        areaInfo={areaInfo}
      />
    </div>
  );
}
