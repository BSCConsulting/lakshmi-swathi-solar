import { SUBSIDY_SLABS, BRAND } from "@/lib/constants";

export function SubsidyMatrix() {
  return (
    <section id="subsidy" className="scroll-mt-24 bg-cream py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun-600">
          Central Financial Assistance
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
          PM Surya Ghar Muft Bijli Yojana Slab Matrix
        </h2>
        <p className="mt-3 max-w-2xl text-navy/65">
          Current CFA for residential rooftop solar. The 3 kW system is the sweet
          spot — maximum ₹78,000 DBT with typical household generation of 300–360 units/month.
        </p>

        <div className="mt-8 overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-5 py-4 font-display font-semibold">System</th>
                  <th className="px-5 py-4 font-display font-semibold">Subsidy (DBT)</th>
                  <th className="px-5 py-4 font-display font-semibold">Typical Bill</th>
                  <th className="px-5 py-4 font-display font-semibold">Generation</th>
                </tr>
              </thead>
              <tbody>
                {SUBSIDY_SLABS.map((row) => (
                  <tr
                    key={row.kw}
                    className={
                      row.highlight
                        ? "bg-sun-50/80 font-semibold text-navy"
                        : "border-t border-navy/5 text-navy/80"
                    }
                  >
                    <td className="px-5 py-4">
                      <span className="font-display text-base">{row.kw}</span>
                      {row.highlight ? (
                        <span className="ml-2 rounded-full bg-sun-500 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                          {row.note}
                        </span>
                      ) : (
                        <span className="ml-2 text-[11px] font-medium text-navy/45">
                          {row.note}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-sun-700">{row.subsidy}</td>
                    <td className="px-5 py-4">{row.bills}</td>
                    <td className="px-5 py-4">{row.units}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-bronze-200 bg-gradient-to-r from-bronze-50 to-sun-50 px-5 py-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-bronze-700">
            Telugu Explainer
          </p>
          <p className="mt-1 font-telugu text-base font-semibold leading-relaxed text-navy sm:text-lg">
            {BRAND.teluguSubsidy}
          </p>
        </div>
      </div>
    </section>
  );
}
