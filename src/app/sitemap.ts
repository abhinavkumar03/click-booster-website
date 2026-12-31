import type { MetadataRoute } from "next";

import { otherServices } from "@/data/other-services";
import { websiteServices } from "@/data/website-services";

const BASE_URL = "https://clickboosteragency.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/services",
    "/services/website-development",
    "/contact",
  ];

  const otherServicePages = otherServices.map(
    (service) => `/services/${service.slug}`,
  );

  const websiteServicePages = websiteServices.map(
    (service) =>
      `/services/website-development/${service.slug}`,
  );

  const allPages = [
    ...staticPages,
    ...otherServicePages,
    ...websiteServicePages,
  ];

  return allPages.map((path) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: "monthly",
    priority:
      path === ""
        ? 1
        : path === "/services" || path === "/contact"
          ? 0.9
          : 0.7,
  }));
}