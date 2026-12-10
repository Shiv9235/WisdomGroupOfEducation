import type { Metadata } from "next";
import CoursesDirectoryClient from "@/components/CoursesDirectoryClient";
import { SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {
    absolute: "Courses | Wisdom Group Of Education",
  },
  description:
    "Explore UG, PG, Diploma & Ph.D. programs with Wisdom Group of Education—B.Tech, MBA, B.Pharma, BPT, Agriculture & Law admissions in Jaipur and across India.",
  keywords: [
    "Best Education Consultancy in Jaipur",
    "Admission Consultancy in Jaipur",
    "University Admission in Rajasthan",
    "College Admission Consultant Jaipur",
    "Online Education Admission",
    "Distance Education Admission",
    "Private University Admission in India",
    "Higher Education Counselling Jaipur",
    "Wisdom Jaipur courses",
    "Wisdom Education courses",
    "Wisdom Group of Education Jaipur courses",
    "BBA BCA B.Tech B.Pharm Law MBA Jaipur",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/courses`,
  },
};

const coursesPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_CONFIG.domain}/courses#webpage`,
      url: `${SITE_CONFIG.domain}/courses`,
      name: "Courses | Wisdom Group Of Education",
      description:
        "Explore UG, PG, Diploma & Ph.D. programs with Wisdom Group of Education—B.Tech, MBA, B.Pharma, BPT, Agriculture & Law admissions in Jaipur and across India.",
      isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
      about: { "@id": `${SITE_CONFIG.domain}/#courses` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_CONFIG.domain}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Courses",
          item: `${SITE_CONFIG.domain}/courses`,
        },
      ],
    },
  ],
};

export default function CoursesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesPageSchema) }}
      />
      <CoursesDirectoryClient />
    </>
  );
}
