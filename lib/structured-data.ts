import { faqs, services } from "@/lib/content";
import { SITE_URL, site, waLink } from "@/lib/site";

const businessId = `${SITE_URL}/#business`;
const websiteId = `${SITE_URL}/#website`;

/**
 * Datos estructurados schema.org para SEO local.
 * Ajusta dirección exacta, redes sociales y coordenadas cuando el cliente las confirme.
 */
export function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: site.name,
        inLanguage: "es-MX",
        description: site.description,
        publisher: { "@id": businessId },
      },
      {
        "@type": ["LocalBusiness", "AutoRepair"],
        "@id": businessId,
        name: site.legalName,
        alternateName: site.name,
        description: site.description,
        url: `${SITE_URL}/`,
        telephone: site.phoneE164,
        image: `${SITE_URL}${site.ogImage}`,
        logo: `${SITE_URL}/icon.svg`,
        priceRange: "$$",
        currenciesAccepted: "MXN",
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressRegion: site.state,
          addressCountry: "MX",
        },
        areaServed: [
          { "@type": "City", name: "Monterrey" },
          { "@type": "State", name: "Nuevo León" },
          { "@type": "Country", name: "México" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "18:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "09:00",
            closes: "14:00",
          },
        ],
        hasMap: site.mapsUrl,
        sameAs: [],
        knowsAbout: [
          "Renta de equipo ligero para construcción",
          "Venta de equipo usado para construcción",
          "Reparación de allanadoras",
          "Reparación de generadores",
          "Mecánica automotriz",
        ],
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            areaServed: "Monterrey, Nuevo León, México",
          },
        })),
        potentialAction: {
          "@type": "ContactAction",
          target: waLink(),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        inLanguage: "es-MX",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
