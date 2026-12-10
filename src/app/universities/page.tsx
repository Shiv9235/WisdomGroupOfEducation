import type { Metadata } from "next";
import UniversitiesDirectoryClient from "@/components/UniversitiesDirectoryClient";
import { SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {
    absolute: "Partner Universities 2027–28 | Wisdom Group of Education",
  },
  description:
    "Compare 30 recognized private universities in Jaipur, Rajasthan, and across India with 2027–28 brochures, fee comparisons, and merit scholarships via WGE Jaipur.",
  keywords: [
    "private universities in Jaipur",
    "JECRC Amity JNU VGU Apex admissions",
    "Wisdom Group of Education partner universities",
    "regular degree college comparison Jaipur",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/universities`,
  },
};

export default function UniversitiesPage() {
  return <UniversitiesDirectoryClient />;
}
