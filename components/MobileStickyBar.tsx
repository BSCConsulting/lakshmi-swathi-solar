import { Phone, MessageCircle } from "lucide-react";
import { CallLink } from "@/components/CallLink";
import { genericWhatsAppUrl } from "@/lib/whatsapp";

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(11,27,58,0.12)] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <CallLink className="inline-flex items-center justify-center gap-2 rounded-xl bg-sun-500 py-3 text-sm font-bold text-white">
          <Phone className="h-4 w-4" />
          Call Engineer
        </CallLink>
        <a
          href={genericWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Quote
        </a>
      </div>
    </div>
  );
}
