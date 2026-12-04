import type { Metadata } from "next";
import CoursesDirectoryClient from "@/components/CoursesDirectoryClient";
import { SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Regular Courses & Universities",
  description:
    "Explore regular degree & diploma courses (BBA, BCA, B.Tech, B.Pharm, BPT, Law, MBA, Ph.D) with Wisdom Jaipur / Wisdom Group of Education in Jagatpura.",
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
