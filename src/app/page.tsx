import type { Metadata } from "next";
import LandingPageClient from "@/components/LandingPageClient";
import StudentGalleryArc from "@/components/StudentGalleryArc";
import { SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {
    absolute:
      "Wisdom Group of Education — College Admission Consultancy in Jaipur",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Wisdom Group of Education",
  alternateName: ["Wisdom Jaipur", "WGE"],
  url: `${SITE_CONFIG.domain}/`,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <LandingPageClient studentGallery={<StudentGalleryArc />} />
    </>
  );
}
