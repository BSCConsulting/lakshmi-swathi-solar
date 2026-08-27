import { HARDWARE_PARTNERS, BANK_PARTNERS } from "@/lib/constants";

export function PartnerCarousel() {
  const logos = [...HARDWARE_PARTNERS, ...BANK_PARTNERS];
  const loop = [...logos, ...logos];

  return (
    <section className="overflow-hidden border-y border-navy/10 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-navy/45">
          Tier-1 Equipment & Banking Partners
        </p>
      </div>
      <div className="mt-6 mask-fade overflow-hidden">
        <div className="marquee-track flex w-max animate-marquee gap-4">
          {loop.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex h-16 min-w-[11rem] items-center justify-center rounded-2xl border border-navy/10 bg-cream px-5 text-center text-sm font-bold text-navy"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
