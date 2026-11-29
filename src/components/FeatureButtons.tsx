"use client";

import { useState } from "react";

export interface Feature {
  title: string;
  description: string;
}

/** Small title-only buttons. Tapping one shows its description underneath; tapping again hides it. */
export function FeatureButtons({ features }: { features: Feature[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {features.map((f, i) => (
          <button
            key={f.title}
            type="button"
            aria-expanded={open === i}
            aria-controls="feature-detail"
            onClick={() => setOpen(open === i ? null : i)}
            className={`btn btn-ghost px-3 py-1.5 text-sm ${open === i ? "!border-white" : ""}`}
          >
            {f.title}
          </button>
        ))}
      </div>
      {open !== null && (
        <p id="feature-detail" role="region" aria-label={features[open].title} className="mt-3 max-w-2xl text-sm text-muted">
          {features[open].description}
        </p>
      )}
    </div>
  );
}
