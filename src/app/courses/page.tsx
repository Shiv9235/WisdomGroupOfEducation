import type { Metadata } from "next";
import CoursesDirectoryClient from "@/components/CoursesDirectoryClient";
import { SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {
    absolute: "27 Regular Courses | Wisdom Group of Education",
  },
  description:
    "Explore 27 regular offline courses including BBA, MBA, BCA, MCA, B.Tech, B.Pharm, LLB, B.Sc, BA, and Ph.D via Wisdom Group of Education.",
  keywords: [
    "Wisdom Jaipur courses",
    "Wisdom Education courses",
    "Wisdom Group of Education Jaipur courses",
    "BBA BCA B.Tech B.Pharm Law MBA Jaipur",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/courses`,
  },
};

export default function CoursesPage() {
  return <CoursesDirectoryClient />;
}
