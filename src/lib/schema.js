import { site } from "@/data/site";
import { services } from "@/data/services";
import { areas } from "@/data/areas";
import { absoluteUrl } from "@/data/seo";

const businessId = `${site.url}/#business`;

export function localBusinessSchema() {
  const sameAs = Object.values(site.social).filter(Boolean);
  if (site.googleMapsUrl) sameAs.push(site.googleMapsUrl);

  return {
    "@context": "https://schema.org",
    "@type": "Electrician",
    "@id": businessId,
    name: site.name,
    alternateName: ["Electrician in Varanasi", "Varanasi Electrician", "बिजली मिस्त्री वाराणसी"],
    description:
      "Varanasi mein ghar ki poori wiring, rewiring, MCB/DB, fan-light fitting, inverter, AC point, earthing aur 24x7 emergency electrician service — online booking ke saath.",
    url: site.url,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/opengraph-image"),
    telephone: site.phone,
    email: site.email,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI",
    foundingDate: site.foundingYear,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHours: site.hours,
    hasMap: `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}`,
    parentOrganization: { "@id": `${site.url}/#hardware-store` },
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
        geoRadius: site.serviceRadiusKm * 1000,
      },
      { "@type": "City", name: "Varanasi" },
      ...areas.map((a) => ({ "@type": "Place", name: `${a.name}, Varanasi` })),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Electrical Services in Varanasi",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: `${s.name} in Varanasi`, url: absoluteUrl(`/services/${s.slug}`) },
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: s.priceFrom,
          priceCurrency: "INR",
          unitText: s.unit,
        },
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function hardwareStoreSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    "@id": `${site.url}/#hardware-store`,
    name: site.parent,
    url: absoluteUrl("/sarnath-pahariya"),
    telephone: site.phone,
    image: absoluteUrl("/opengraph-image"),
    priceRange: "₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}`,
    areaServed: ["Sarnath", "Pahariya", "Benipur", "Ashapur", "Akatha", "Varanasi"].map((n) => ({ "@type": "Place", name: n })),
    department: { "@id": businessId },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "en-IN",
    publisher: { "@id": businessId },
  };
}

export function serviceSchema(service, areaName = "Varanasi") {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} in ${areaName}`,
    serviceType: service.name,
    description: service.short,
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: "Varanasi" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: service.priceFrom,
      description: `₹${service.priceFrom} ${service.unit} se shuru (labour)`,
    },
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.href),
    })),
  };
}
