import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      {
        userAgent: ["Googlebot", "Googlebot-Image"],
        allow: ["/", "/favicon.ico", "/favicon-*.png", "/images/"],
        disallow: "/api/",
      },
    ],
    sitemap: `${SITE_CONFIG.domain}/sitemap.xml`,
  };
}
