import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const PROJECT_IMAGES = ["proj-2", "proj-7", "proj-5", "proj-6", "proj-8", "proj-3", "proj-4"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${site.url}${site.founder.image}`,
        `${site.url}/assets/img/coo.webp`,
        ...PROJECT_IMAGES.map((p) => `${site.url}/assets/img/${p}.webp`),
      ],
    },
  ];
}
