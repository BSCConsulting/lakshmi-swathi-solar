import { BRAND } from "./constants";

/** E.164 tel: URI for the native mobile dialler. */
export function phoneTelUri(): string {
  const digits = BRAND.phone.replace(/\D/g, "");
  return `tel:+${digits}`;
}

/** Phones/tablets where tel: opens the dialler (not desktop FaceTime). */
export function isMobilePhoneDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  if (/Android|webOS|iPhone|iPod|Opera Mini|IEMobile|Mobile/i.test(ua)) return true;
  // iPadOS 13+ may report as MacIntel
  return navigator.maxTouchPoints > 1 && /MacIntel|Macintosh/i.test(navigator.platform);
}

/** Dial on mobile; copy number on desktop to avoid macOS FaceTime prompt. */
export async function initiatePhoneCall(): Promise<"dialed" | "copied"> {
  if (isMobilePhoneDevice()) {
    window.location.assign(phoneTelUri());
    return "dialed";
  }
  try {
    await navigator.clipboard.writeText(BRAND.phoneDisplay);
  } catch {
    // Clipboard may be blocked; number remains visible in the UI.
  }
  return "copied";
}
