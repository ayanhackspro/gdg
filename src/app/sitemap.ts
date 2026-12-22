import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllEvents, getAllRoadmaps } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const lastUpdated = new Date("2026-12-22T00:00:00Z");

  const staticRoutes = [
    "",
    "/about",
    "/events",
    "/projects",
    "/resources",
    "/roadmaps",
    "/team",
    "/join",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: lastUpdated,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const eventRoutes = getAllEvents().map((event) => ({
    url: `${baseUrl}/events/${event.slug}`,
    lastModified: lastUpdated,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const roadmapRoutes = getAllRoadmaps().map((roadmap) => ({
    url: `${baseUrl}/roadmaps/${roadmap.slug}`,
    lastModified: lastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...eventRoutes, ...roadmapRoutes];
}
