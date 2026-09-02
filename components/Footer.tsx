import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { BRAND, HARDWARE_PARTNERS } from "@/lib/constants";
import { CallLink } from "@/components/CallLink";
import { genericWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-navy-950 pb-24 pt-14 text-white md:pb-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div className="sm:col-span-2">
          <p className="font-display text-2xl font-semibold">{BRAND.shortName}</p>
          <p className="text-sm text-bronze-400">{BRAND.tagline}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
            Authorized solar engineering firm and APS Channel Partner. Empanelled across
            APEPDCL, APCPDCL and APSPDCL for PM Surya Ghar: Muft Bijli Yojana.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white/45">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-sun-400" />
              <CallLink>{BRAND.phoneDisplay}</CallLink>
              <span className="text-white/40">· calls</span>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <a href={genericWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                {BRAND.whatsappDisplay}
              </a>
              <span className="text-white/40">· quotes</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-sun-400" />
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-sun-400" />
              {BRAND.location}
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white/45">Legal</p>
          <p className="mt-3 text-sm text-white/80">{BRAND.legalEntity}</p>
          <p className="text-sm text-white/60">GSTIN {BRAND.gstin}</p>
          <p className="mt-3 text-xs text-white/45">
            Hardware: {HARDWARE_PARTNERS.slice(0, 4).join(" · ")}
          </p>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-xs text-white/40 lg:px-6">
        © {new Date().getFullYear()} {BRAND.name}. Subsidy amounts follow MNRE / PM Surya Ghar
        CFA notifications and may be revised by the Government of India.
      </p>
    </footer>
  );
}
