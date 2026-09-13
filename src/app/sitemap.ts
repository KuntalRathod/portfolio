import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/Meta";
import { projects } from "@/config/Projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = siteConfig;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${url}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${url}/projects`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${url}/work-experience`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${url}/resume`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects
    .filter((p) => p.slug)
    .map((p) => ({
      url: `${url}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [...staticRoutes, ...projectRoutes];
}
