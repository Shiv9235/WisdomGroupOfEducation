import type { Metadata } from "next";
import LandingPageClient from "@/components/LandingPageClient";
import StudentGalleryArc from "@/components/StudentGalleryArc";
import { SITE_CONFIG, SITE_LINKS } from "@/data/siteConfig";

export const dynamic = "force-static";

const HOME_DESCRIPTION =
  "Get into top UGC-approved universities with Wisdom Group of Education, Jaipur. Book free 1-on-1 admission & scholarship counseling at R-Tech Mall, Jagatpura.";

export const metadata: Metadata = {
  title: {
    absolute: "Wisdom group of Education",
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/`,
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.domain}/#website`,
      name: "Wisdom Group Of Education",
      alternateName: [
        "Wisdom group of Education",
        "Wisdom Group of Education",
        "Wisdom Jaipur",
        "WGE",
      ],
      url: `${SITE_CONFIG.domain}/`,
      description: HOME_DESCRIPTION,
      inLanguage: "en-IN",
      publisher: {
        "@id": `${SITE_CONFIG.domain}/#organization`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_CONFIG.domain}/courses?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.domain}/#webpage`,
      url: `${SITE_CONFIG.domain}/`,
      name: "Wisdom group of Education",
      description: HOME_DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: {
        "@id": `${SITE_CONFIG.domain}/#website`,
      },
      about: {
        "@id": `${SITE_CONFIG.domain}/#organization`,
      },
      mainEntity: {
        "@id": `${SITE_CONFIG.domain}/#organization`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}/og-wge-jaipur.png`,
        width: 1200,
        height: 630,
      },
      significantLink: SITE_LINKS.map(
        (link) => `${SITE_CONFIG.domain}${link.href}`
      ),
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_CONFIG.domain}/`,
          },
        ],
      },
    },
  ],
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
