import type { MetadataRoute } from "next";
import { clinica, especialidades } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();

  return [
    {
      url: clinica.site,
      lastModified: agora,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${clinica.site}/emergencia-24h`,
      lastModified: agora,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${clinica.site}/duvidas`,
      lastModified: agora,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...especialidades.map((especialidade) => ({
      url: `${clinica.site}/especialidades/${especialidade.slug}`,
      lastModified: agora,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
