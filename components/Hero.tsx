"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Zap,
  MapPin,
  Home,
  IndianRupee,
  BatteryCharging,
  Clock3,
  Landmark,
  MessageCircle,
} from "lucide-react";
import { DISTRICTS, DISCOM_META } from "@/lib/districts";
import { calculateSavings, formatInr } from "@/lib/calculator";
import { quoteWhatsAppUrl } from "@/lib/whatsapp";
import { BRAND } from "@/lib/constants";

export function Hero() {
  const [bill, setBill] = useState(3500);
  const [district, setDistrict] = useState("West Godavari");
  const [roof, setRoof] = useState(400);
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);

  const selected = DISTRICTS.find((d) => d.name === district) ?? DISTRICTS[9];
  const result = useMemo(
    () => calculateSavings({ bill, roofSqft: roof }),
    [bill, roof],
  );

  const progress = Math.min(((bill - 1000) / 24000) * 100, 100);

  async function handleQuote() {
    setSending(true);
    // Open WhatsApp in the same user-gesture turn so popup blockers do not drop the handoff.
    const waUrl = quoteWhatsAppUrl({ district, bill, kw: result.kw, phone });
    window.open(waUrl, "_blank", "noopener,noreferrer");
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone,
          district,
          bill,
          kw: result.kw,
          roofSqft: roof,
          source: "hero-calculator",
        }),
      });
    } catch {
      // Lead backup is best-effort; WhatsApp is the conversion path.
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="top"
      className="relative overflow-x-hidden bg-navy text-white bg-hero-radial"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sun-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-solar-600/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-6 lg:pb-20 lg:pt-14">
        <div>
          <div
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-sun-100"
          >
            <Zap className="h-3.5 w-3.5 text-sun-400" />
            Empanelled Vendor across APEPDCL | APCPDCL | APSPDCL
          </div>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.12] text-balance sm:text-5xl lg:text-[3.4rem]">
            Near-Zero Electricity Bills.{" "}
            <span className="bg-gradient-to-r from-sun-400 to-bronze-400 bg-clip-text text-transparent">
              Up to ₹78,000 PM Surya Ghar Subsidy
            </span>{" "}
            Across Andhra Pradesh.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Engineered by {BRAND.engineer} ({BRAND.engineerTitle}). Turnkey rooftop
            solar installations under PM Surya Ghar Muft Bijli Yojana with up to{" "}
            <strong className="text-white">₹78,000 direct bank subsidy</strong>.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/70">
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
              APS Channel Partner · Valid to Mar 2027
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
              Palakol · Tirupati · Guntur
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
              All 26 AP Districts
            </span>
          </div>
        </div>

        <motion.div
          id="calculator"
          className="scroll-mt-28 rounded-3xl border border-white/15 bg-white p-5 text-navy shadow-2xl sm:p-6"
        >
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-lg font-semibold">Instant Savings Calculator</p>
              <p className="text-sm text-navy/60">
                Bill, district &amp; roof — live sizing in seconds.
              </p>
            </div>
            <span className="rounded-full bg-sun-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-sun-700">
              Live
            </span>
          </div>

          <label className="block text-sm font-semibold">
            <span className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5">
                <IndianRupee className="h-4 w-4 text-sun-600" />
                Monthly Electricity Bill
              </span>
              <span className="font-display text-lg text-sun-600">{formatInr(bill)}</span>
            </span>
            <input
              type="range"
              min={1000}
              max={25000}
              step={100}
              value={bill}
              onChange={(e) => setBill(Number(e.target.value))}
              className="w-full"
              style={{ ["--progress" as string]: `${progress}%` }}
            />
            <span className="mt-1 flex justify-between text-[11px] font-medium text-navy/45">
              <span>₹1,000</span>
              <span>₹25,000+</span>
            </span>
          </label>

          <label className="mt-5 block text-sm font-semibold">
            <span className="mb-2 inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-solar-600" />
              Select District / DISCOM Zone
            </span>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="mt-1 w-full rounded-xl border border-navy/10 bg-cream px-3 py-3 text-sm font-medium outline-none ring-sun-500/40 focus:ring-2"
            >
              {(["APEPDCL", "APCPDCL", "APSPDCL"] as const).map((code) => (
                <optgroup key={code} label={DISCOM_META[code].label}>
                  {DISTRICTS.filter((d) => d.discom === code).map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name} · {d.discom}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <span
              className={`mt-2 inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${DISCOM_META[selected.discom].color}`}
            >
              {selected.discom} · Served from {selected.hub} hub
            </span>
          </label>

          <label className="mt-5 block text-sm font-semibold">
            <span className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5">
                <Home className="h-4 w-4 text-solar-600" />
                Rooftop Area (Sq.Ft.)
              </span>
              <span className="font-display text-lg">{roof} sq.ft</span>
            </span>
            <input
              type="range"
              min={80}
              max={2500}
              step={10}
              value={roof}
              onChange={(e) => setRoof(Number(e.target.value))}
              className="w-full"
              style={{ ["--progress" as string]: `${((roof - 80) / 2420) * 100}%` }}
            />
            {!result.roofOk ? (
              <span className="mt-2 block text-[11px] font-medium text-sun-700">
                Available roof limits this to {result.kw} kW. About {result.roofNeeded}{" "}
                sq.ft is needed for the bill-based recommendation.
              </span>
            ) : null}
          </label>

          <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-navy p-4 text-white">
            <Output
              icon={<BatteryCharging className="h-4 w-4 text-sun-400" />}
              label="Recommended Size"
              value={`${result.kw} kW`}
            />
            <Output
              icon={<Zap className="h-4 w-4 text-sun-400" />}
              label="Monthly Generation"
              value={`${result.minUnits}–${result.maxUnits} units`}
              sub={result.teluguUnits}
            />
            <Output
              icon={<Landmark className="h-4 w-4 text-sun-400" />}
              label="PM Surya Ghar Subsidy"
              value={`${formatInr(result.subsidy)} DBT`}
            />
            <Output
              icon={<Clock3 className="h-4 w-4 text-sun-400" />}
              label="Estimated Payback"
              value={`${result.paybackMin} – ${result.paybackMax} Years`}
            />
          </div>

          <label className="mt-4 block text-sm font-semibold">
            Mobile number (for quote follow-up)
            <input
              type="tel"
              inputMode="numeric"
              placeholder="10-digit mobile"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-navy/10 bg-cream px-3 py-3 text-sm font-medium outline-none ring-sun-500/40 focus:ring-2"
            />
          </label>

          <button
            type="button"
            onClick={handleQuote}
            disabled={sending}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-700 disabled:opacity-70"
          >
            <MessageCircle className="h-4 w-4" />
            {sending ? "Preparing WhatsApp…" : "Get Detailed Quote on WhatsApp"}
          </button>
          <p className="mt-2 text-center text-[11px] text-navy/50">
            Opens WhatsApp to {BRAND.engineer} with your {result.kw} kW sizing for {district}.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Output({
  icon,
  label,
  value,
  sub,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div>
      <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/55">
        {icon}
        {label}
      </p>
      <p className="mt-1 font-display text-lg font-semibold leading-tight">{value}</p>
      {sub ? <p className="mt-0.5 font-telugu text-[11px] text-sun-200">{sub}</p> : null}
    </div>
  );
}
