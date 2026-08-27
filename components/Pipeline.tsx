"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PIPELINE_STEPS, type PipelineOwner } from "@/lib/constants";

const OWNER_STYLES: Record<PipelineOwner, string> = {
  Consumer: "bg-cream text-navy border-navy/15",
  "Lakshmi Swathi Solar": "bg-sun-50 text-sun-800 border-sun-200",
  DISCOM: "bg-solar-50 text-solar-800 border-solar-200",
  REC: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export function Pipeline() {
  const [active, setActive] = useState(3);

  const step = PIPELINE_STEPS[active];

  return (
    <section id="pipeline" className="scroll-mt-24 bg-cream py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun-600">
          Transparency Infographic
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">
          10-Step PM Surya Ghar & DISCOM Pipeline
        </h2>
        <p className="mt-3 max-w-2xl text-navy/65">
          From registration to REC DBT — every official stage, with a clear owner. Our
          engineering team handles vendor paperwork and DISCOM liaising so you never chase files.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {(Object.keys(OWNER_STYLES) as PipelineOwner[]).map((owner) => (
            <span
              key={owner}
              className={`rounded-full border px-3 py-1 text-xs font-bold ${OWNER_STYLES[owner]}`}
            >
              {owner}
            </span>
          ))}
        </div>

        <div className="mt-8 hidden gap-1 lg:grid lg:grid-cols-10">
          {PIPELINE_STEPS.map((item, i) => (
            <button
              key={item.n}
              type="button"
              onClick={() => setActive(i)}
              className={`relative rounded-2xl border px-2 py-4 text-left transition ${
                active === i
                  ? "border-sun-400 bg-white shadow-card"
                  : "border-navy/10 bg-white/60 hover:bg-white"
              }`}
            >
              <span className="font-display text-xl font-bold text-sun-600">{item.n}</span>
              <p className="mt-1 text-[11px] font-semibold leading-snug text-navy">{item.title}</p>
              <span
                className={`mt-2 inline-block rounded-full border px-1.5 py-0.5 text-[9px] font-bold ${OWNER_STYLES[item.owner]}`}
              >
                {item.owner === "Lakshmi Swathi Solar" ? "Vendor" : item.owner}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6 flex gap-3 overflow-x-auto pb-2 lg:hidden">
          {PIPELINE_STEPS.map((item, i) => (
            <button
              key={item.n}
              type="button"
              onClick={() => setActive(i)}
              className={`min-w-[9.5rem] shrink-0 rounded-2xl border px-3 py-4 text-left ${
                active === i ? "border-sun-400 bg-white shadow-card" : "border-navy/10 bg-white"
              }`}
            >
              <span className="font-display text-lg font-bold text-sun-600">{item.n}</span>
              <p className="mt-1 text-xs font-semibold text-navy">{item.title}</p>
            </button>
          ))}
        </div>

        <motion.div
          key={step.n}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-3xl border border-navy/10 bg-white p-6 shadow-card sm:p-8"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy font-display text-xl font-bold text-white">
              {step.n}
            </span>
            <div>
              <h3 className="font-display text-2xl font-semibold">{step.title}</h3>
              <span
                className={`mt-1 inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${OWNER_STYLES[step.owner]}`}
              >
                Handled by {step.owner}
              </span>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-navy/70">{step.detail}</p>
        </motion.div>
      </div>
    </section>
  );
}
