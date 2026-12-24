import type { MetadataRoute } from "next";
import { DESTINATIONS } from "@/data/destinations";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://amartours.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services/flight-booking",
    "/services/visa-assistance",
    "/services/holiday-packages",
    "/services/umrah-packages",
    "/services/passport-services",
    "/destinations",
    "/packages",
    "/packages/umrah",
  ];

  const destinationRoutes = DESTINATIONS.map((d) => `/destinations/${d.slug}`);

  return [...staticRoutes, ...destinationRoutes].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/destinations/") ? 0.8 : 0.85,
  }));
}
