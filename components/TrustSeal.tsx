"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  ShieldCheck,
  Ruler,
  Zap,
  X,
  FileBadge,
  Building2,
} from "lucide-react";
import { BRAND } from "@/lib/constants";

export function TrustSeal() {
  const [open, setOpen] = useState<"aps" | "gst" | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="partner" className="scroll-mt-24 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun-600">
          Trust & Engineering Seal
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
          Chief Engineer & APS Channel Partner
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="relative overflow-hidden rounded-3xl border border-navy/10 bg-navy p-7 text-white shadow-card sm:p-8">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sun-500/20 blur-2xl" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sun-300">
              Proprietor · Chief Engineer
            </p>
            <h3 className="mt-3 font-display text-3xl font-semibold">
              {BRAND.engineer}
            </h3>
            <p className="mt-1 text-sun-200">{BRAND.engineerTitle}</p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/75">
              Site assessment, precision string sizing, and earthing safety are
              engineered in-house — not outsourced. Every rooftop is treated as an
              electrical plant, not a commodity kit.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                { icon: Ruler, t: "Technical site assessment & shadow-free array layout" },
                { icon: Zap, t: "Precision string sizing matched to inverter MPPT windows" },
                { icon: ShieldCheck, t: "Earthing, lightning and isolation safety as per CEA / DISCOM" },
              ].map((item) => (
                <li key={item.t} className="flex items-start gap-3">
                  <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-sun-400" />
                  {item.t}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-navy/10 bg-cream p-7 shadow-card sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-solar-600">
              Authorised Channel Partner
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-navy">
              Australian Premium Solar (APS)
            </h3>
            <p className="mt-2 text-sm text-navy/65">
              Official APS (India) Ltd. Channel Partner — valid through{" "}
              <strong>{BRAND.partnerValidThrough}</strong>. Legal entity{" "}
              {BRAND.legalEntity}, GSTIN {BRAND.gstin}.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setOpen("aps")}
                className="rounded-2xl border border-navy/10 bg-white p-4 text-left transition hover:border-sun-300 hover:shadow-md"
              >
                <FileBadge className="h-5 w-5 text-sun-600" />
                <p className="mt-2 font-display font-semibold">APS Certificate</p>
                <p className="text-xs text-navy/55">Valid to March 2027 · Open proof</p>
              </button>
              <button
                type="button"
                onClick={() => setOpen("gst")}
                className="rounded-2xl border border-navy/10 bg-white p-4 text-left transition hover:border-sun-300 hover:shadow-md"
              >
                <Building2 className="h-5 w-5 text-solar-600" />
                <p className="mt-2 font-display font-semibold">GST Registration</p>
                <p className="text-xs text-navy/55">{BRAND.gstin}</p>
              </button>
            </div>

            <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <BadgeCheck className="h-4 w-4" />
              Empanelled under PM Surya Ghar: Muft Bijli Yojana
            </p>
          </article>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/70 p-4"
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={open === "aps" ? "APS Channel Partner certificate" : "GST registration details"}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="absolute right-3 top-3 rounded-full bg-navy/5 p-2"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              {open === "aps" ? <ApsCertificate /> : <GstCard />}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ApsCertificate() {
  return (
    <div className="border-[10px] border-bronze-400/70 bg-gradient-to-b from-cream to-white p-8 text-center">
      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-bronze-700">
        Authorised Channel Partner
      </p>
      <h4 className="mt-2 font-display text-2xl font-semibold text-navy">
        Australian Premium Solar
      </h4>
      <p className="text-xs text-navy/55">(India) Ltd.</p>
      <div className="mx-auto my-5 h-px w-24 bg-bronze-400" />
      <p className="text-sm text-navy/70">This certifies that</p>
      <p className="mt-1 font-display text-xl font-semibold text-navy">{BRAND.name}</p>
      <p className="mt-1 text-sm text-navy/60">
        Proprietor {BRAND.engineer} · {BRAND.legalEntity}
      </p>
      <p className="mt-5 text-sm leading-relaxed text-navy/70">
        is an authorised Channel Partner for rooftop solar modules and turnkey
        systems in Andhra Pradesh.
      </p>
      <p className="mt-6 rounded-full bg-navy px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
        Valid through {BRAND.partnerValidThrough}
      </p>
    </div>
  );
}

function GstCard() {
  return (
    <div className="p-8">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-solar-600">
        GST Registration
      </p>
      <h4 className="mt-2 font-display text-2xl font-semibold">{BRAND.legalEntity}</h4>
      <dl className="mt-6 space-y-3 text-sm">
        <Row k="Trade name" v={BRAND.name} />
        <Row k="GSTIN" v={BRAND.gstin} />
        <Row k="Jurisdiction" v="Palakol / Jinnuru, West Godavari, AP" />
        <Row k="State code" v="37 — Andhra Pradesh" />
      </dl>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-navy/10 pb-2">
      <dt className="text-navy/50">{k}</dt>
      <dd className="font-semibold text-navy">{v}</dd>
    </div>
  );
}
