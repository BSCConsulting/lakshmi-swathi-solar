"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  MessageCircle,
  X,
  ChevronRight,
  ChevronLeft,
  Search,
  Calculator,
  FileUp,
  HelpCircle,
} from "lucide-react";
import { BRAND } from "@/lib/constants";
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FAQ_POPULAR_IDS,
  FAQ_BY_ID,
  defaultActionsForFaq,
  matchesFaqSearch,
  type FaqAction,
  type FaqCategory,
  type FaqItem,
} from "@/lib/faq";
import { initiatePhoneCall } from "@/lib/phone";
import { whatsAppUrl } from "@/lib/whatsapp";

function openWhatsApp(message: string) {
  window.open(whatsAppUrl(message), "_blank", "noopener,noreferrer");
}

function runAction(action: FaqAction, onClose: () => void) {
  if (action.type === "scroll") {
    onClose();
    document.querySelector(action.target)?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (action.type === "whatsapp") {
    openWhatsApp(action.message);
    return;
  }
  if (action.type === "call") {
    void initiatePhoneCall();
  }
}

export function FaqChatbot() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"list" | "answer">("list");
  const [activeItem, setActiveItem] = useState<FaqItem | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategory | "all">("all");
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(
    () =>
      FAQ_ITEMS.filter(
        (item) =>
          (category === "all" || item.category === category) &&
          matchesFaqSearch(item, query),
      ),
    [category, query],
  );

  const showPopular = !query.trim() && category === "all" && view === "list";

  const close = useCallback(() => {
    setOpen(false);
    setView("list");
    setActiveItem(null);
    setQuery("");
    setCategory("all");
    launcherRef.current?.focus();
  }, []);

  const openPanel = () => {
    setOpen(true);
  };

  const openAnswer = (item: FaqItem) => {
    setActiveItem(item);
    setView("answer");
  };

  const backToList = () => {
    setView("list");
    setActiveItem(null);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    if (open && view === "list") {
      setTimeout(() => searchRef.current?.focus(), 80);
    }
  }, [open, view]);

  useEffect(() => {
    if (!open || !panelRef.current) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), a[href]',
      );
      if (!focusables?.length) return;
      const items = Array.from(focusables);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, view]);

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        onClick={openPanel}
        aria-expanded={open}
        aria-controls="faq-chatbot-panel"
        aria-label="Open solar FAQ chatbot"
        className={`fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-50 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-3 text-sm font-bold text-white shadow-[0_8px_30px_rgba(11,27,58,0.35)] transition hover:bg-navy-800 md:bottom-6 ${
          open ? "sr-only" : ""
        }`}
      >
        <HelpCircle className="h-5 w-5" aria-hidden />
        <span>Solar FAQ</span>
      </button>

      {open && (
        <div
          id="faq-chatbot-panel"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="faq-chatbot-title"
          className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-50 flex h-[min(32rem,calc(100dvh-6rem))] w-[min(100vw-2rem,24rem)] flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-2xl md:bottom-6"
        >
          <header className="shrink-0 border-b border-navy/10 bg-gradient-to-r from-navy to-navy-800 px-4 py-3.5 text-white">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                {view === "answer" && activeItem ? (
                  <button
                    type="button"
                    onClick={backToList}
                    className="mb-1 inline-flex items-center gap-1 text-[11px] font-semibold text-white/70 hover:text-white"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
                    All questions
                  </button>
                ) : null}
                <h2
                  id="faq-chatbot-title"
                  className="font-display text-base font-semibold leading-tight"
                >
                  {view === "answer" && activeItem
                    ? "Answer"
                    : "PM Surya Ghar FAQ"}
                </h2>
                <p className="mt-0.5 text-[11px] text-white/65">
                  {view === "answer"
                    ? BRAND.shortName
                    : `${FAQ_ITEMS.length} common customer questions`}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close FAQ panel"
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </header>

          {view === "list" ? (
            <>
              <div className="shrink-0 space-y-2.5 border-b border-navy/5 px-3 py-3">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35"
                    aria-hidden
                  />
                  <input
                    ref={searchRef}
                    id="faq-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search subsidy, documents, cost…"
                    aria-label="Search FAQ questions"
                    className="w-full rounded-xl border border-navy/10 bg-cream py-2.5 pl-9 pr-3 text-sm text-navy outline-none ring-sun-400 focus:ring-2"
                  />
                </div>
                <div
                  className="flex gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  role="group"
                  aria-label="FAQ categories"
                >
                  {FAQ_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      aria-pressed={category === cat.id}
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide transition ${
                        category === cat.id
                          ? "bg-sun-500 text-white"
                          : "bg-navy/5 text-navy/60 hover:bg-navy/10"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
                {showPopular && (
                  <div className="mb-4">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-navy/45">
                      Most asked
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {FAQ_POPULAR_IDS.map((id) => {
                        const item = FAQ_BY_ID[id];
                        if (!item) return null;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => openAnswer(item)}
                            title={item.q}
                            className="rounded-full border border-sun-200 bg-sun-50 px-2.5 py-1 text-left text-[11px] font-semibold text-sun-800 transition hover:bg-sun-100"
                          >
                            {item.q.length > 48
                              ? `${item.q.slice(0, 46).trim()}…`
                              : item.q}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {filtered.length === 0 ? (
                  <p className="rounded-xl bg-cream px-3 py-4 text-center text-sm text-navy/60">
                    No matching questions. WhatsApp {BRAND.engineer} — we reply
                    quickly.
                  </p>
                ) : (
                  <ul className="space-y-1">
                    {filtered.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => openAnswer(item)}
                          className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-navy transition hover:bg-cream"
                        >
                          <span>{item.q}</span>
                          <ChevronRight
                            className="h-4 w-4 shrink-0 text-navy/30"
                            aria-hidden
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          ) : activeItem ? (
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
              <h3 className="font-display text-base font-semibold leading-snug text-navy">
                {activeItem.q}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/75">
                {activeItem.a}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {defaultActionsForFaq(activeItem).map((action) => (
                  <button
                    key={`${activeItem.id}-${action.label}`}
                    type="button"
                    onClick={() => runAction(action, close)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                      action.type === "whatsapp"
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "border border-navy/10 bg-cream text-navy hover:bg-cream-200"
                    }`}
                  >
                    {action.type === "whatsapp" && (
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                    )}
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <footer className="shrink-0 grid grid-cols-3 gap-1 border-t border-navy/10 bg-cream/80 p-2">
            <button
              type="button"
              aria-label="Go to savings calculator"
              onClick={() => {
                close();
                document
                  .querySelector("#calculator")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold text-navy/70 hover:bg-white"
            >
              <Calculator className="h-4 w-4" aria-hidden />
              Calculator
            </button>
            <button
              type="button"
              aria-label="Go to document upload"
              onClick={() => {
                close();
                document
                  .querySelector("#documents")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold text-navy/70 hover:bg-white"
            >
              <FileUp className="h-4 w-4" aria-hidden />
              Upload
            </button>
            <button
              type="button"
              aria-label="Ask on WhatsApp"
              onClick={() =>
                openWhatsApp(
                  "Hello Mr Harikrishna, I have a question about PM Surya Ghar / rooftop solar. Please help.",
                )
              }
              className="inline-flex flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold text-emerald-700 hover:bg-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp
            </button>
          </footer>
        </div>
      )}
    </>
  );
}
