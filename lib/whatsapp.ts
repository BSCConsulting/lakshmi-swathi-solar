import { BRAND } from "./constants";
import { phoneTelUri } from "./phone";

export function quoteWhatsAppUrl(opts: {
  district: string;
  bill: number;
  kw: number;
  phone?: string;
}): string {
  const bill = Math.round(opts.bill);
  const phone = (opts.phone ?? "").replace(/\D/g, "").slice(0, 15);
  const phonePart = phone ? ` My mobile is ${phone}.` : "";
  const text = `Hello Mr Harikrishna, I am from ${opts.district}. My monthly bill is Rs.${bill}. Please send a quotation for a ${opts.kw}kW solar system.${phonePart}`;
  return `https://wa.me/${BRAND.whatsapp.replace("+", "")}?text=${encodeURIComponent(text)}`;
}

export function whatsAppUrl(
  message = "Hello Mr Harikrishna, I want a Solar Quote",
): string {
  return `https://wa.me/${BRAND.whatsapp.replace("+", "")}?text=${encodeURIComponent(message)}`;
}

export function genericWhatsAppUrl(): string {
  return whatsAppUrl();
}

export function telHref(): string {
  return phoneTelUri();
}
