"use client";

import { useState } from "react";
import { Sun, Clock, TrendingUp, ShieldCheck } from "lucide-react";

const SYSTEM_SIZES = [1, 2, 3, 5, 10] as const;

export function FinancialAndGenerationMetrics() {
  const [systemSize, setSystemSize] = useState<number>(3);

  const dailyUnits = `${(systemSize * 3.3).toFixed(0)} – ${(systemSize * 4).toFixed(0)}`;
  const monthlyUnits = `${systemSize * 100} – ${systemSize * 120}`;
  const yearlyUnits = `${(systemSize * 1200).toLocaleString("en-IN")} – ${(systemSize * 1400).toLocaleString("en-IN")}`;

  const y1Min = (systemSize * 11500).toLocaleString("en-IN");
  const y1Max = (systemSize * 15000).toLocaleString("en-IN");
  const y5Min = (systemSize * 0.67).toFixed(1);
  const y5Max = (systemSize * 0.83).toFixed(1);
  const y10Min = (systemSize * 1.5).toFixed(1);
  const y10Max = (systemSize * 1.83).toFixed(1);
  const y25Min = (systemSize * 4.0).toFixed(1);
  const y25Max = (systemSize * 5.0).toFixed(1);

  return (
    <section
      id="metrics"
      className="scroll-mt-24 border-t border-navy/10 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun-600">
            Generation & Returns
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">
            Realistic Generation & 25-Year Financial Picture
          </h2>
          <p className="mt-3 text-navy/65">
            Engineered transparently with no inflated figures. See realistic
            power generation and long-term financial returns for your rooftop.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {SYSTEM_SIZES.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => setSystemSize(kw)}
                className={`rounded-lg px-4 py-2 text-sm font-bold transition-all ${
                  systemSize === kw
                    ? "bg-sun-500 text-white shadow-glow"
                    : "bg-cream text-navy/70 hover:bg-cream-200"
                }`}
              >
                {kw} kW System
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-navy/10 bg-cream p-6 shadow-card">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-sun-100 p-2.5 text-sun-600">
                  <Sun className="h-6 w-6" aria-hidden />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy">
                    Expected Generation ({systemSize} kW System)
                  </h3>
                  <p className="text-xs text-navy/55">
                    Setting realistic performance benchmarks
                  </p>
                </div>
              </div>

              <div className="mb-6 grid grid-cols-3 gap-4 text-center">
                {[
                  { label: "Per Day", value: dailyUnits },
                  { label: "Per Month", value: monthlyUnits },
                  { label: "Per Year", value: yearlyUnits },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-navy/10 bg-white p-4 shadow-sm"
                  >
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/45">
                      {metric.label}
                    </span>
                    <div className="text-xl font-black text-navy sm:text-2xl">
                      {metric.value}
                    </div>
                    <span className="text-xs font-medium text-sun-600">
                      Units
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 rounded-xl border border-sun-200/70 bg-sun-50/70 p-4 text-xs text-navy/80">
              <p className="flex items-start">
                <Clock
                  className="mr-2 mt-0.5 h-4 w-4 shrink-0 text-sun-600"
                  aria-hidden
                />
                <span>
                  <strong>Site Orientation:</strong> Ensure a shadow-free roof
                  area between <strong>9:00 AM – 3:00 PM</strong> for optimal
                  daily yield.
                </span>
              </p>
              <p className="text-navy/60">
                *Generation depends on seasonal sunlight, roof orientation,
                south-facing tilt angle, and local weather patterns across AP.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-navy/10 bg-cream p-6 shadow-card">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-solar-100 p-2.5 text-solar-600">
                  <TrendingUp className="h-6 w-6" aria-hidden />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy">
                    25-Year Financial Picture
                  </h3>
                  <p className="text-xs text-navy/55">
                    Projected cumulative bill savings over warranty lifespan
                  </p>
                </div>
              </div>

              <div className="mb-6 overflow-hidden rounded-xl border border-navy/10 bg-white">
                <table className="min-w-full divide-y divide-navy/10 text-left text-sm">
                  <thead className="bg-navy text-white">
                    <tr>
                      <th className="px-4 py-3 font-display font-semibold">
                        Timeline
                      </th>
                      <th className="px-4 py-3 font-display font-semibold">
                        Cumulative Savings*
                      </th>
                      <th className="hidden px-4 py-3 font-display font-semibold sm:table-cell">
                        Milestone
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10">
                    <tr>
                      <td className="px-4 py-3 font-bold text-navy">1 Year</td>
                      <td className="px-4 py-3 font-extrabold text-solar-700">
                        ₹{y1Min} – ₹{y1Max}
                      </td>
                      <td className="hidden px-4 py-3 text-xs text-navy/55 sm:table-cell">
                        Immediate Bill Relief
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-bold text-navy">5 Years</td>
                      <td className="px-4 py-3 font-extrabold text-solar-700">
                        ₹{y5Min} – ₹{y5Max} Lakhs
                      </td>
                      <td className="hidden px-4 py-3 text-xs text-navy/55 sm:table-cell">
                        Full Payback Achieved
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-bold text-navy">
                        10 Years
                      </td>
                      <td className="px-4 py-3 font-extrabold text-solar-700">
                        ₹{y10Min} – ₹{y10Max} Lakhs
                      </td>
                      <td className="hidden px-4 py-3 text-xs text-navy/55 sm:table-cell">
                        Pure Profit Phase
                      </td>
                    </tr>
                    <tr className="bg-solar-50/50">
                      <td className="px-4 py-3 font-black text-navy">
                        25 Years
                      </td>
                      <td className="px-4 py-3 text-base font-black text-solar-700">
                        ₹{y25Min} – ₹{y25Max}+ Lakhs
                      </td>
                      <td className="hidden px-4 py-3 text-xs font-semibold text-solar-800 sm:table-cell">
                        Long-Term Wealth Safeguard
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-navy/10 bg-white p-3.5 text-xs text-navy/65">
              <ShieldCheck
                className="h-5 w-5 shrink-0 text-solar-600"
                aria-hidden
              />
              <span>
                Tier-1 solar panels carry a{" "}
                <strong>25-Year Performance Warranty</strong>. Savings compound
                over time as DISCOM grid power tariffs increase.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
