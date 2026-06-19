"use client";

import { useState } from "react";

const regions = ["Europe", "Africa", "Americas", "Asia Pacific"];

const countriesByRegion: Record<string, string[]> = {
  Europe: ["Austria", "Belgium", "Croatia", "Czech Republic", "Denmark", "Finland", "France", "Germany"],
  Africa: ["Nigeria", "Ghana", "Kenya", "South Africa", "Egypt", "Morocco"],
  Americas: ["United States", "Canada", "Brazil", "Mexico", "Argentina"],
  "Asia Pacific": ["Singapore", "Australia", "Japan", "India", "United Arab Emirates"],
};

export default function GlobalCoverageSection() {
  const [activeRegion, setActiveRegion] = useState(regions[0]);

  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Available in over 30 countries
          </h2>
          <p className="mt-3 text-base text-slate-500">
            We&apos;re expanding fast &mdash; here&apos;s where you can bank
            with 3ribe today.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {regions.map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setActiveRegion(region)}
              aria-pressed={activeRegion === region}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                activeRegion === region
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3 rounded-2xl bg-white p-6">
          {countriesByRegion[activeRegion].map((country) => (
            <span
              key={country}
              className="rounded-full border border-slate-100 px-4 py-2 text-sm font-medium text-slate-600"
            >
              {country}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
