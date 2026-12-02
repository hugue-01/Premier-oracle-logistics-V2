import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/quote", 0.9, "weekly"),
    page("/rates", 0.9, "weekly"),
    page("/services", 0.8),
    ...SERVICES.map((s) => page(`/services/${s.slug}`, 0.8)),
    page("/corridors", 0.7),
    page("/track", 0.6),
    page("/book", 0.6),
    page("/about", 0.5),
    page("/contact", 0.6),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
    page("/cookies", 0.2, "yearly"),
    page("/shipping-policy", 0.2, "yearly"),
  ];
}
