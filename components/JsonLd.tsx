import { BRAND, HUBS } from "@/lib/constants";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ElectricalContractor"],
        "@id": "https://lakshmiswathisolar.com/#business",
        name: BRAND.name,
        legalName: BRAND.legalEntity,
        description:
          "Authorized solar engineering firm and Australian Premium Solar Channel Partner offering turnkey rooftop solar under PM Surya Ghar Muft Bijli Yojana across Andhra Pradesh.",
        url: "https://lakshmiswathisolar.com",
        telephone: BRAND.phone,
        email: BRAND.email,
        vatID: BRAND.gstin,
        image: "https://lakshmiswathisolar.com/logo.jpg",
        priceRange: "₹₹",
        areaServed: {
          "@type": "State",
          name: "Andhra Pradesh",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jinnuru",
          addressLocality: "Palakol",
          addressRegion: "Andhra Pradesh",
          postalCode: "534260",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 16.5167,
          longitude: 81.7333,
        },
        employee: {
          "@type": "Person",
          name: "K. Harikrishna",
          jobTitle: "Chief Engineer / Proprietor",
          honorificPrefix: "Er.",
          hasCredential: "M.Tech Solar Electrical Engineering",
        },
        brand: {
          "@type": "Brand",
          name: "Australian Premium Solar",
        },
        knowsAbout: [
          "Rooftop Solar",
          "PM Surya Ghar Muft Bijli Yojana",
          "Net Metering",
          "Commercial & Industrial Solar",
          "Agri Solar Pumps",
        ],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:00",
          closes: "19:00",
        },
        sameAs: [`https://wa.me/${BRAND.whatsapp.replace("+", "")}`],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Solar Installation Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Residential Rooftop Solar under PM Surya Ghar",
                serviceType: "EnergyService",
                areaServed: "Andhra Pradesh",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Commercial & Industrial Net Metering Solar",
                serviceType: "EnergyService",
              },
            },
          ],
        },
        department: HUBS.map((hub) => ({
          "@type": "LocalBusiness",
          name: `${BRAND.shortName} — ${hub.city} Hub`,
          address: {
            "@type": "PostalAddress",
            addressLocality: hub.city,
            addressRegion: "Andhra Pradesh",
            addressCountry: "IN",
          },
        })),
      },
      {
        "@type": "EnergyService",
        name: "PM Surya Ghar Rooftop Solar Installation",
        provider: { "@id": "https://lakshmiswathisolar.com/#business" },
        areaServed: {
          "@type": "AdministrativeArea",
          name: "Andhra Pradesh",
        },
        serviceType: "Rooftop photovoltaic installation and net metering",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
