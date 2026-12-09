import type { MetadataRoute } from "next";
import { SITE_CONFIG, SITE_LINKS } from "@/data/siteConfig";

export const dynamic = "force-static";

const LAST_MODIFIED_ISO = "2026-12-09";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_CONFIG.domain}/`,
      lastModified: LAST_MODIFIED_ISO,
    },
    ...SITE_LINKS.map((link) => ({
      url: `${SITE_CONFIG.domain}${link.href}`,
      lastModified: LAST_MODIFIED_ISO,
    })),
  ];
}
