"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, Phone, MessageCircle, X, Languages } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { CallLink } from "@/components/CallLink";
import { genericWhatsAppUrl } from "@/lib/whatsapp";

const LINKS = [
  { href: "#calculator", label: "Instant Savings Calculator" },
  { href: "#pipeline", label: "10-Step Subsidy Tracker" },
  { href: "#subsidy", label: "PM Surya Ghar (Subsidy)" },
  { href: "#metrics", label: "Generation & Returns" },
  { href: "#ci-solar", label: "C&I Solar" },
  { href: "#coverage", label: "DISCOM Coverage" },
  { href: "#documents", label: "Upload Documents" },
  { href: "#partner", label: "Channel Partner Proof" },
  { href: "#partners", label: "Hardware & Bank Partners" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [telugu, setTelugu] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const tone = scrolled
    ? "text-navy/70 hover:bg-cream hover:text-navy"
    : "text-white/80 hover:bg-white/10 hover:text-white";

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-navy/10 bg-white/90 shadow-sm backdrop-blur-xl"
          : "bg-navy/85 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex items-center justify-between gap-3 py-2">
          <a href="#top" className="flex min-w-0 items-center">
            <Image
              src="/logo.jpg"
              alt="Lakshmi Swathi Solar Power Systems"
              width={280}
              height={90}
              priority
              className="h-12 w-auto rounded-md bg-white object-contain px-1.5 py-1 sm:h-[3.35rem]"
            />
          </a>

          <div className="flex items-center gap-2">
            <div className="relative hidden sm:block">
              <button
                type="button"
                onMouseEnter={() => setTelugu(true)}
                onMouseLeave={() => setTelugu(false)}
                onClick={() => setTelugu((v) => !v)}
                aria-label="Telugu subsidy message"
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold ${
                  scrolled
                    ? "border-bronze-400/50 bg-bronze-50 text-bronze-700"
                    : "border-white/20 bg-white/10 text-bronze-100"
                }`}
              >
                <Languages className="h-3.5 w-3.5" />
                తెలుగు
              </button>
              {telugu && (
                <div className="absolute right-0 top-full z-50 mt-2 w-72 rounded-xl border border-bronze-200 bg-white p-3 text-left shadow-card">
                  <p className="font-telugu text-sm font-semibold leading-relaxed text-navy">
                    {BRAND.teluguTooltip}
                  </p>
                </div>
              )}
            </div>

            <CallLink className="inline-flex items-center gap-1.5 rounded-full bg-sun-500 px-3 py-2 text-xs font-bold text-white shadow-glow transition hover:bg-sun-600">
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Call Chief Engineer</span>
              <span className="sm:hidden">Call</span>
            </CallLink>
            <a
              href={genericWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-700 sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Instant WhatsApp
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              className={`inline-flex rounded-lg p-2 lg:hidden ${
                scrolled ? "text-navy" : "text-white"
              }`}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        <nav className="hidden items-center justify-between gap-1 border-t border-white/10 py-1.5 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-2 py-1.5 text-[11px] font-semibold tracking-wide transition xl:px-2.5 ${
                scrolled ? "border-navy/5 text-navy/70 hover:bg-cream hover:text-navy" : tone
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-navy/70 lg:hidden"
          onClick={() => setOpen(false)}
          role="presentation"
        >
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="absolute right-0 top-0 h-full w-[min(100%,22rem)] overflow-y-auto bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <Image
                src="/logo.jpg"
                alt="Lakshmi Swathi Solar Power Systems"
                width={180}
                height={60}
                className="h-10 w-auto"
              />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="h-6 w-6 text-navy" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-navy hover:bg-cream"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <p className="mt-5 rounded-xl bg-bronze-50 p-3 font-telugu text-sm font-semibold text-bronze-800">
              {BRAND.teluguTooltip}
            </p>
            <p className="mt-3 text-xs text-navy/55">{BRAND.contactNote}</p>
            <div className="mt-4 grid gap-2">
              <CallLink className="inline-flex items-center justify-center gap-2 rounded-xl bg-sun-500 py-3 text-sm font-bold text-white">
                <Phone className="h-4 w-4" /> Call Chief Engineer
              </CallLink>
              <a
                href={genericWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" /> Instant WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
