import { Plus_Jakarta_Sans, Outfit, Noto_Sans_Telugu } from "next/font/google";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { BRAND } from "@/lib/constants";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const telugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  variable: "--font-telugu",
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lakshmiswathisolar.com"),
  title: {
    default: "Lakshmi Swathi Solar Power Systems | PM Surya Ghar Subsidy AP",
    template: "%s | Lakshmi Swathi Solar",
  },
  description:
    "Zero electricity bills across Andhra Pradesh. Empanelled vendor for APEPDCL, APCPDCL and APSPDCL. APS Channel Partner. Up to ₹78,000 PM Surya Ghar DBT subsidy. Engineered by Er. K. Harikrishna, M.Tech.",
  keywords: [
    "PM Surya Ghar",
    "rooftop solar Andhra Pradesh",
    "APEPDCL solar",
    "APCPDCL solar",
    "APSPDCL solar",
    "Palakol solar installer",
    "Australian Premium Solar",
    "solar subsidy AP",
  ],
  openGraph: {
    title: "Lakshmi Swathi Solar Power Systems",
    description:
      "Turnkey rooftop solar under PM Surya Ghar Muft Bijli Yojana across all 26 districts of Andhra Pradesh.",
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND.name,
    description:
      "Zero electricity bills. 100% government subsidy support across Andhra Pradesh.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B1B3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${outfit.variable} ${telugu.variable}`}
    >
      <body className="font-sans">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
