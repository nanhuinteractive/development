import type { MetadataRoute } from "next";
import { agencyUrl } from "@/lib/agency";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/portal",
        "/portal/",
        "/login",
        "/testing-portal",
        "/apps-site",
        "/apps-site/",
        "/apps",
        "/apps/",
        "/acquisitions",
        "/acquisitions/",
        "/acquire",
        "/apps-studio",
      ],
    },
    sitemap: agencyUrl("/sitemap.xml"),
  };
}
