import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  // Sem domínio confirmado, não publicar URLs inventados no sitemap.
  if (!siteUrl) return [];

  return [
    { url: siteUrl + "/", changeFrequency: "monthly", priority: 1 },
    { url: siteUrl + "/privacidade", changeFrequency: "yearly", priority: 0.2 },
    { url: siteUrl + "/cookies", changeFrequency: "yearly", priority: 0.2 },
  ];
}
