import { site, services, faqs, artist, img } from "./content";

// JSON-LD for search engines and answer engines (Google AI Overviews, ChatGPT, Perplexity, Gemini).
// NOTE: no aggregateRating / Review markup on purpose — the review cards are placeholders.
// Add it only once real, verifiable Google reviews are on the page.

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en-IN",
        publisher: { "@id": `${site.url}/#business` },
      },
      {
        "@type": "TattooParlor",
        "@id": `${site.url}/#business`,
        name: site.name,
        alternateName: "Mamba Tattoos Pune",
        description: site.description,
        url: site.url,
        image: img.hero.src,
        telephone: site.phoneRaw,
        slogan: "The Art of Ink. The Beauty of Expression.",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.countryCode,
        },
        areaServed: { "@type": "City", name: "Pune" },
        openingHoursSpecification: [
          { "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: site.opens, closes: site.closes },
        ],
        hasMap: site.maps,
        sameAs: [site.instagram],
        founder: { "@type": "Person", name: artist.name, jobTitle: artist.role },
        knowsAbout: [
          "Black and grey realism tattoos",
          "Fine line tattoos",
          "Custom tattoo design",
          "Cover-up tattoos",
          "Lettering and script tattoos",
          "Colour tattoos",
          "Blackwork",
          "Body piercing",
          "Tattoo aftercare",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: site.phoneRaw,
            availableLanguage: ["English", "Hindi", "Marathi"],
          },
        ],
        potentialAction: {
          "@type": "ReserveAction",
          target: { "@type": "EntryPoint", urlTemplate: `${site.url}/#book`, actionPlatform: "http://schema.org/DesktopWebPlatform" },
          name: "Book an Appointment",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tattoo & Piercing Services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.text, areaServed: "Pune, India" },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
