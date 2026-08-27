"use client";

import { useState } from "react";
import { MapPinned } from "lucide-react";
import { HUBS } from "@/lib/constants";
import { DISTRICTS, type DiscomCode } from "@/lib/districts";

const FILTERS: Array<"All" | DiscomCode> = ["All", "APEPDCL", "APCPDCL", "APSPDCL"];

export function DiscomCoverage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const districts =
    filter === "All" ? DISTRICTS : DISTRICTS.filter((d) => d.discom === filter);

  return (
    <section id="coverage" className="scroll-mt-24 bg-cream py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun-600">
          Statewide Footprint
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
          Andhra Pradesh DISCOM Coverage & Regional Hubs
        </h2>
        <p className="mt-3 max-w-2xl text-navy/65">
          Palakol headquarters with Guntur and Tirupati hubs — serving all 26 districts
          through APEPDCL, APCPDCL and APSPDCL empanelment.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {HUBS.map((hub) => (
            <article
              key={hub.id}
              className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-card"
            >
              <div className={`h-2 bg-gradient-to-r ${hub.accent}`} />
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-navy/45">
                  {hub.role}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold">{hub.city}</h3>
                <p className="text-sm text-navy/55">{hub.region}</p>
                <p className="mt-4 inline-flex rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">
                  {hub.discom}
                </p>
                <p className="mt-3 text-sm text-navy/70">{hub.coverage}</p>
                <p className="mt-2 text-xs text-navy/45">{hub.discomFull}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                filter === item ? "bg-navy text-white" : "bg-white text-navy border border-navy/10"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {districts.map((d) => (
            <div
              key={d.name}
              className="flex items-center gap-2 rounded-xl border border-navy/10 bg-white px-3 py-2.5 text-sm"
            >
              <MapPinned className="h-3.5 w-3.5 shrink-0 text-sun-500" />
              <span className="font-medium">{d.name}</span>
              <span className="ml-auto text-[10px] font-bold text-navy/40">{d.discom}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
