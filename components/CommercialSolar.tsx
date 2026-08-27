"use client";

import { Factory, Warehouse, Hospital, GraduationCap, Tractor, FileBarChart } from "lucide-react";
import { genericWhatsAppUrl } from "@/lib/whatsapp";

const SEGMENTS = [
  {
    icon: Factory,
    title: "Rice Mills & Process Industry",
    copy: "Daytime process loads mapped to rooftop + shed arrays with high export credits.",
  },
  {
    icon: Warehouse,
    title: "Cold Storage",
    copy: "Compressor-heavy loads offset with net-metered C&I plants and TOD-aware design.",
  },
  {
    icon: Hospital,
    title: "Hospitals & Clinics",
    copy: "Critical load segregation, backup-ready inverters and compliant earthing.",
  },
  {
    icon: GraduationCap,
    title: "Schools & Campuses",
    copy: "Large roofs, predictable daytime demand — fastest commercial paybacks.",
  },
  {
    icon: Tractor,
    title: "Agri-Solar Pump Systems",
    copy: "Off-grid and grid-interactive pump sets for West Godavari, Krishna and Rayalaseema farms.",
  },
];

export function CommercialSolar() {
  const url = `${genericWhatsAppUrl().split("?text=")[0]}?text=${encodeURIComponent(
    "Hello Er. Harikrishna, I want a dedicated C&I Energy Audit and ROI Feasibility Report for my commercial / industrial / agri load.",
  )}`;

  return (
    <section id="ci-solar" className="scroll-mt-24 bg-navy py-16 text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun-400">
          Beyond Residential
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
          Commercial, Industrial & Agri-Solar Net Metering
        </h2>
        <p className="mt-3 max-w-2xl text-white/70">
          Dedicated C&I engineering for rice mills, cold storage, hospitals, schools and
          agri pump systems — with DISCOM net-metering across APEPDCL, APCPDCL and APSPDCL.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SEGMENTS.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
            >
              <item.icon className="h-6 w-6 text-sun-400" />
              <h3 className="mt-3 font-display text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{item.copy}</p>
            </article>
          ))}
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-sun-500 px-5 py-3.5 text-sm font-bold text-white shadow-glow hover:bg-sun-600"
        >
          <FileBarChart className="h-4 w-4" />
          Request Dedicated C&I Energy Audit & ROI Feasibility Report
        </a>
      </div>
    </section>
  );
}
