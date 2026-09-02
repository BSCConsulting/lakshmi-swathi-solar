import { Plus_Jakarta_Sans, Outfit, Noto_Sans_Telugu } from "next/font/google";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { BRAND, SITE_ORIGIN } from "@/lib/constants";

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
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "Lakshmi Swathi Solar Power Systems | PM Surya Ghar Subsidy AP",
    template: "%s | Lakshmi Swathi Solar",
  },
  description:
    "Empanelled PM Surya Ghar vendor across Andhra Pradesh. APEPDCL, APCPDCL, APSPDCL. APS Channel Partner. Up to ₹78,000 DBT subsidy. Engineered by Er. K. Harikrishna, M.Tech.",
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
  alternates: {
    canonical: SITE_ORIGIN,
  },
  openGraph: {
    title: "Lakshmi Swathi Solar Power Systems",
    description:
      "Turnkey rooftop solar under PM Surya Ghar Muft Bijli Yojana across all 26 districts of Andhra Pradesh. Up to ₹78,000 DBT subsidy.",
    type: "website",
    locale: "en_IN",
    url: SITE_ORIGIN,
    siteName: BRAND.name,
    images: [
      {
        url: "/logo.jpg",
        width: 1200,
        height: 630,
        alt: BRAND.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND.name,
    description:
      "Near-zero electricity bills with up to ₹78,000 PM Surya Ghar DBT subsidy across Andhra Pradesh.",
    images: ["/logo.jpg"],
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-sun-500 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
