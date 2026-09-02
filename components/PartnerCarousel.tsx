"use client";

import { useState } from "react";
import { solarBrands, bankPartners, type PartnerLogo } from "./PartnerLogos";

const combinedPartners = [...solarBrands, ...bankPartners];

function PartnerLogoItem({ partner }: { partner: PartnerLogo }) {
  const [failed, setFailed] = useState(false);
  const shortName = partner.name
    .replace("Australian Premium Solar (APS)", "APS")
    .replace(" Energies", "")
    .replace(" Solar", "")
    .replace(" Power", "")
    .replace(" Bank of India", "")
    .replace(" Bank", "")
    .replace(" of India", "");

  return (
    <div className="group relative flex h-[76px] min-w-[170px] items-center justify-center rounded-xl border border-navy/10 bg-white px-6 shadow-sm transition-all duration-300 hover:border-sun-400 hover:shadow-md">
      {partner.highlight ? (
        <span className="absolute -top-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-sun-500 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white shadow-sm">
          Channel Partner
        </span>
      ) : null}
      <div className="relative flex h-full w-full items-center justify-center">
        {failed ? (
          <span className="text-center text-xs font-bold leading-tight text-navy/70">
            {shortName}
          </span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- Wikimedia + local SVG mix
          <img
            src={partner.logo}
            alt={`${partner.name} logo`}
            width={partner.width}
            height={partner.height}
            className="h-auto max-h-10 w-auto max-w-[125px] object-contain opacity-75 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
            loading="lazy"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}

export function PartnerCarousel() {
  const loop = [...combinedPartners, ...combinedPartners];

  return (
    <section id="partners" className="scroll-mt-24 overflow-hidden border-y border-navy/10 bg-cream py-12">
      <div className="mx-auto mb-6 max-w-7xl px-4 text-center lg:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-navy/45">
          Tier-1 Equipment & Banking Partners
        </p>
      </div>

      <div className="relative w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
        <div className="marquee-track flex w-max animate-marquee space-x-6 hover:[animation-play-state:paused]">
          {loop.map((partner, index) => (
            <PartnerLogoItem
              key={`${partner.name}-${index}`}
              partner={partner}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
