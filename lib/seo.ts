import { business } from "@/lib/business";

export function getLocalBusinessSchema() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: business.fullName,
    description: business.description,
    telephone: "+351915007542",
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
    sameAs: [business.socials.instagram.url, business.socials.denise.url],
    ...(siteUrl ? { url: siteUrl } : {}),
  };
}
