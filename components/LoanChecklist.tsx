"use client";

import { useMemo, useState } from "react";
import { CheckSquare, Square, Landmark } from "lucide-react";
import { LOAN_DOCS, BANK_PARTNERS, BRAND } from "@/lib/constants";

export function LoanChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(LOAN_DOCS.map((d) => [d.id, true])),
  );

  const ready = useMemo(
    () => LOAN_DOCS.filter((d) => checked[d.id]).length,
    [checked],
  );

  const loanUrl = `https://wa.me/${BRAND.whatsapp.replace("+", "")}?text=${encodeURIComponent(
    "Hello Er. Harikrishna, I want to apply for a 0-collateral green solar loan at 6% interest. Please share the document checklist and bank options.",
  )}`;

  return (
    <section id="loans" className="scroll-mt-24 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun-600">
              Document Readiness
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Loan Assistance & Checklist
            </h2>
            <p className="mt-3 text-navy/65">
              Tick what you already have. Collateral-free solar loans from 6% to 6.75%
              through nationalised and private banking partners.
            </p>

            <ul className="mt-6 space-y-2">
              {LOAN_DOCS.map((doc) => {
                const on = checked[doc.id];
                return (
                  <li key={doc.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setChecked((prev) => ({ ...prev, [doc.id]: !prev[doc.id] }))
                      }
                      className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition ${
                        on
                          ? "border-emerald-200 bg-emerald-50 text-navy"
                          : "border-navy/10 bg-cream text-navy/70"
                      }`}
                    >
                      {on ? (
                        <CheckSquare className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <Square className="h-5 w-5 text-navy/35" />
                      )}
                      {doc.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-4 text-sm font-medium text-navy/55">
              {ready}/{LOAN_DOCS.length} documents ready
            </p>
            <a
              href={loanUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-navy px-5 py-3.5 text-sm font-bold text-white hover:bg-navy-800"
            >
              <Landmark className="h-4 w-4" />
              Apply with 0-Collateral Green Loan (6% Interest Rate)
            </a>
          </div>

          <aside className="rounded-3xl border border-navy/10 bg-cream p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold">Banking partners</h3>
            <p className="mt-2 text-sm text-navy/60">
              6% – 6.75% collateral-free solar loans. We prep the file; the bank
              disburses to the vendor as per scheme norms.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {BANK_PARTNERS.map((bank) => (
                <span
                  key={bank}
                  className="rounded-full border border-navy/10 bg-white px-3 py-1.5 text-xs font-bold text-navy"
                >
                  {bank}
                </span>
              ))}
            </div>
            <p className="mt-6 text-xs text-navy/50">
              Call {BRAND.phoneDisplay} for eligibility screening before you visit the branch.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
