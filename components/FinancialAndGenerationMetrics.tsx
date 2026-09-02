"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Clock,
  TrendingUp,
  ShieldCheck,
  Zap,
  Calendar,
  CalendarDays,
  BarChart3,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const SYSTEM_SIZES = [1, 2, 3, 5, 10] as const;

type Metrics = {
  dailyUnits: string;
  monthlyUnits: string;
  yearlyUnits: string;
  y1Min: string;
  y1Max: string;
  y5Min: string;
  y5Max: string;
  y10Min: string;
  y10Max: string;
  y25Min: string;
  y25Max: string;
};

function computeMetrics(systemSize: number): Metrics {
  return {
    dailyUnits: `${(systemSize * 3.3).toFixed(0)} – ${(systemSize * 4).toFixed(0)}`,
    monthlyUnits: `${systemSize * 100} – ${systemSize * 120}`,
    yearlyUnits: `${(systemSize * 1200).toLocaleString("en-IN")} – ${(systemSize * 1440).toLocaleString("en-IN")}`,
    y1Min: (systemSize * 11500).toLocaleString("en-IN"),
    y1Max: (systemSize * 15000).toLocaleString("en-IN"),
    y5Min: (systemSize * 0.67).toFixed(1),
    y5Max: (systemSize * 0.83).toFixed(1),
    y10Min: (systemSize * 1.5).toFixed(1),
    y10Max: (systemSize * 1.83).toFixed(1),
    y25Min: (systemSize * 4.0).toFixed(1),
    y25Max: (systemSize * 5.0).toFixed(1),
  };
}

const GENERATION_CARDS = [
  {
    key: "day",
    label: "Per Day",
    icon: Calendar,
    accent: "from-sun-400/20 to-sun-500/5",
    iconBg: "bg-sun-500/15 text-sun-600",
    valueKey: "dailyUnits" as const,
  },
  {
    key: "month",
    label: "Per Month",
    icon: CalendarDays,
    accent: "from-sun-500/15 to-orange-400/5",
    iconBg: "bg-sun-600/15 text-sun-700",
    valueKey: "monthlyUnits" as const,
  },
  {
    key: "year",
    label: "Per Year",
    icon: BarChart3,
    accent: "from-bronze-400/15 to-sun-400/5",
    iconBg: "bg-bronze-500/15 text-bronze-700",
    valueKey: "yearlyUnits" as const,
  },
] as const;

const FINANCIAL_ROWS = [
  {
    year: "1 Year",
    savings: (m: Metrics) => `₹${m.y1Min} – ₹${m.y1Max}`,
    milestone: "Immediate Bill Relief",
    progress: 12,
    highlight: false,
  },
  {
    year: "5 Years",
    savings: (m: Metrics) => `₹${m.y5Min} – ₹${m.y5Max} Lakhs`,
    milestone: "Full Payback Achieved",
    progress: 35,
    highlight: false,
  },
  {
    year: "10 Years",
    savings: (m: Metrics) => `₹${m.y10Min} – ₹${m.y10Max} Lakhs`,
    milestone: "Pure Profit Phase",
    progress: 58,
    highlight: false,
  },
  {
    year: "25 Years",
    savings: (m: Metrics) => `₹${m.y25Min} – ₹${m.y25Max}+ Lakhs`,
    milestone: "Long-Term Wealth Safeguard",
    progress: 100,
    highlight: true,
  },
] as const;

export function FinancialAndGenerationMetrics() {
  const [systemSize, setSystemSize] = useState<number>(3);
  const metrics = useMemo(() => computeMetrics(systemSize), [systemSize]);

  return (
    <section
      id="metrics"
      className="scroll-mt-24 relative overflow-hidden border-t border-navy/10 bg-gradient-to-b from-white via-cream/40 to-white py-16 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(249,115,22,0.08), transparent 40%), radial-gradient(circle at 85% 80%, rgba(30,64,175,0.07), transparent 45%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-solar-grid bg-[length:48px_48px] opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-sun-200 bg-sun-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-sun-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Generation & Returns
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.65rem]">
              Realistic Generation &{" "}
              <span className="bg-gradient-to-r from-sun-600 to-solar-600 bg-clip-text text-transparent">
                25-Year Financial Picture
              </span>
            </h2>
            <p className="mt-3 text-navy/65">
              Engineered transparently with no inflated figures. See realistic
              power generation and long-term financial returns for your rooftop.
            </p>
          </motion.div>

          <div className="mt-8 inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-navy/10 bg-white/80 p-1.5 shadow-card backdrop-blur-sm">
            {SYSTEM_SIZES.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => setSystemSize(kw)}
                aria-pressed={systemSize === kw}
                className={`relative rounded-xl px-4 py-2.5 text-sm font-bold transition-colors duration-200 ${
                  systemSize === kw
                    ? "text-white"
                    : "text-navy/60 hover:bg-cream hover:text-navy"
                }`}
              >
                {systemSize === kw && (
                  <motion.span
                    layoutId="metrics-kw-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-sun-500 to-sun-600 shadow-glow"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5" aria-hidden />
                  {kw} kW
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Generation card */}
          <motion.article
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-sun-200/60 bg-gradient-to-br from-white via-sun-50/30 to-cream p-6 shadow-card sm:p-7"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sun-400/20 blur-3xl transition-opacity group-hover:opacity-100" />

            <div className="relative mb-7 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-gradient-to-br from-sun-400 to-sun-600 p-3 text-white shadow-lg shadow-sun-500/25">
                  <Sun className="h-6 w-6" aria-hidden />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy sm:text-xl">
                    Expected Generation
                  </h3>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={systemSize}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="text-sm font-semibold text-sun-700"
                    >
                      {systemSize} kW System
                    </motion.p>
                  </AnimatePresence>
                  <p className="text-xs text-navy/50">
                    Setting realistic performance benchmarks
                  </p>
                </div>
              </div>
              <span className="hidden shrink-0 rounded-full border border-sun-200 bg-white/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-sun-700 sm:inline-flex">
                AP Yield
              </span>
            </div>

            <div className="relative mb-7 grid grid-cols-3 gap-3 sm:gap-4">
              {GENERATION_CARDS.map((card, index) => (
                <motion.div
                  key={card.key}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + index * 0.08 }}
                  className={`relative overflow-hidden rounded-2xl border border-white/80 bg-gradient-to-b ${card.accent} p-3.5 text-center shadow-sm backdrop-blur-sm sm:p-4`}
                >
                  <div
                    className={`mx-auto mb-2 inline-flex rounded-lg p-1.5 ${card.iconBg}`}
                  >
                    <card.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
                  </div>
                  <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-navy/45 sm:text-xs">
                    {card.label}
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${systemSize}-${card.key}`}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="font-display text-xl font-black leading-none text-navy sm:text-2xl lg:text-[1.65rem]">
                        {metrics[card.valueKey]}
                      </div>
                      <span className="mt-1.5 inline-block rounded-full bg-sun-500/10 px-2 py-0.5 text-[10px] font-bold text-sun-700">
                        Units
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto space-y-2 rounded-2xl border border-sun-200/80 bg-gradient-to-r from-sun-50/90 to-white/90 p-4 text-xs text-navy/80">
              <p className="flex items-start gap-2">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-sun-600"
                  aria-hidden
                />
                <span>
                  <strong className="text-navy">Site Orientation:</strong> Ensure
                  a shadow-free roof area between{" "}
                  <strong className="text-sun-700">9:00 AM – 3:00 PM</strong>{" "}
                  for optimal daily yield.
                </span>
              </p>
              <p className="pl-6 text-[11px] leading-relaxed text-navy/55">
                *Generation depends on seasonal sunlight, roof orientation,
                south-facing tilt angle, and local weather patterns across AP.
              </p>
            </div>
          </motion.article>

          {/* Financial card */}
          <motion.article
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-solar-200/60 bg-gradient-to-br from-white via-solar-50/25 to-cream p-6 shadow-card sm:p-7"
          >
            <div className="pointer-events-none absolute -left-8 -bottom-8 h-36 w-36 rounded-full bg-solar-500/15 blur-3xl" />

            <div className="relative mb-7 flex items-center gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-solar-500 to-solar-700 p-3 text-white shadow-lg shadow-solar-600/25">
                <TrendingUp className="h-6 w-6" aria-hidden />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-navy sm:text-xl">
                  25-Year Financial Picture
                </h3>
                <p className="text-xs text-navy/50">
                  Projected cumulative bill savings over warranty lifespan
                </p>
              </div>
            </div>

            <div className="relative mb-5 space-y-2.5">
              {FINANCIAL_ROWS.map((row, index) => (
                <motion.div
                  key={row.year}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.1 + index * 0.06 }}
                  className={`relative overflow-hidden rounded-xl border px-4 py-3.5 transition-shadow hover:shadow-md ${
                    row.highlight
                      ? "border-solar-300/80 bg-gradient-to-r from-solar-50 to-white shadow-sm"
                      : "border-navy/8 bg-white/90"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                          row.highlight
                            ? "bg-solar-600 text-white"
                            : "bg-navy/5 text-navy/70"
                        }`}
                      >
                        {row.year.replace(" Years", "Y").replace(" Year", "Y")}
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-navy/45">
                          {row.year}
                        </p>
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={`${systemSize}-${row.year}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className={`font-display font-extrabold ${
                              row.highlight
                                ? "text-lg text-solar-700 sm:text-xl"
                                : "text-base text-solar-700"
                            }`}
                          >
                            {row.savings(metrics)}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                    </div>
                    <span
                      className={`hidden text-xs sm:inline ${
                        row.highlight
                          ? "font-semibold text-solar-800"
                          : "text-navy/50"
                      }`}
                    >
                      {row.milestone}
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-navy/5">
                    <motion.div
                      key={`bar-${systemSize}-${row.year}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${row.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                      className={`h-full rounded-full ${
                        row.highlight
                          ? "bg-gradient-to-r from-solar-500 to-sun-500"
                          : "bg-gradient-to-r from-solar-400/80 to-solar-500/60"
                      }`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto flex items-start gap-3 rounded-2xl border border-solar-200/70 bg-gradient-to-r from-solar-50/80 to-white/90 p-4 text-xs text-navy/70">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-solar-600"
                aria-hidden
              />
              <span>
                Tier-1 solar panels carry a{" "}
                <strong className="text-navy">25-Year Performance Warranty</strong>.
                Savings compound over time as DISCOM grid power tariffs increase.
              </span>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-solar-700/80">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              <AnimatePresence mode="wait">
                <motion.span
                  key={systemSize}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {systemSize} kW → up to ₹{metrics.y25Max}+ Lakhs over 25 years
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
