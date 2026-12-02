import type { Metadata } from "next";
import CoursesDirectoryClient from "@/components/CoursesDirectoryClient";
import { SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "All 27 Regular Courses | Wisdom Group of Education (WGE)",
  description:
    "Explore all 27 registered regular degree & diploma courses (BBA, BCA, B.Tech, B.Pharm, BPT, Law, MBA, Ph.D) with WGE in Jagatpura, Jaipur.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/courses`,
  },
};

export default function CoursesPage() {
  return <CoursesDirectoryClient />;
}
