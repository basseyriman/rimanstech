import type { MetadataRoute } from "next";
import {
  eventPageHref,
  events,
  productPageHref,
  products,
  services,
  site,
} from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/products",
    "/ai-quest",
    "/research",
    "/research/alzdetect",
    "/work",
    "/events",
    "/services",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: now,
    })),
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      lastModified: now,
    })),
    ...products.map((p) => ({
      url: `${site.url}${productPageHref(p)}`,
      lastModified: now,
    })),
    ...events.map((event) => ({
      url: `${site.url}${eventPageHref(event)}`,
      lastModified: now,
    })),
  ];
}
