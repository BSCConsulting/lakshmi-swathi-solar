import { BRAND } from "./constants";

export function quoteWhatsAppUrl(opts: {
  district: string;
  bill: number;
  kw: number;
  phone?: string;
}): string {
  const bill = Math.round(opts.bill);
  const phone = (opts.phone ?? "").replace(/\D/g, "").slice(0, 15);
  const phonePart = phone ? ` My mobile is ${phone}.` : "";
  const text = `Hello Er. Harikrishna, I am from ${opts.district}. My monthly bill is Rs.${bill}. Please send a quotation for a ${opts.kw}kW solar system.${phonePart}`;
  return `https://wa.me/${BRAND.whatsapp.replace("+", "")}?text=${encodeURIComponent(text)}`;
}

export function genericWhatsAppUrl(): string {
  return `https://wa.me/${BRAND.whatsapp.replace("+", "")}?text=${encodeURIComponent(
    "Hello Er. Harikrishna, I want a Solar Quote",
  )}`;
}

export function telHref(): string {
  return `tel:${BRAND.phone}`;
}
