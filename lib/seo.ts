import { business } from "@/lib/business";

export function getLocalBusinessSchema() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  const logoUrl = siteUrl ? siteUrl + business.brand.logoSrc : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": siteUrl ? siteUrl + "/#business" : undefined,
    name: business.fullName,
    description: business.description,
    telephone: "+351915007542",
    url: siteUrl,
    logo: logoUrl,
    image: logoUrl ? [logoUrl] : undefined,
    hasMap: business.mapUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      postalCode: business.address.postalCode,
      addressLocality: business.address.locality,
      addressRegion: business.address.municipality,
      addressCountry: business.address.countryCode,
    },
    areaServed: [
      { "@type": "City", name: business.address.locality },
      { "@type": "AdministrativeArea", name: business.address.municipality },
    ],
    sameAs: [business.socials.instagram.url],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+351915007542",
      contactType: "reservations",
      availableLanguage: ["Portuguese"],
    },
    knowsAbout: [
      "Cabeleireiro",
      "Corte e styling de cabelo",
      "Coloração capilar",
      "Brushing e penteados",
      "Cuidados de unhas",
      "Cuidados de pestanas",
    ],
  };
}
