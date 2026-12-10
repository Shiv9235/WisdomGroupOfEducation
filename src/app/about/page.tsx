import type { Metadata } from "next";
import Link from "next/link";
import { Award, Building2, CheckCircle2, ShieldCheck } from "lucide-react";
import HowWeWork from "@/components/HowWeWork";
import SubpageBanner from "@/components/SubpageBanner";
import SubpageGateShell from "@/components/SubpageGateShell";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {
    absolute: "About Us | Wisdom Group Of Education",
  },
  description:
    "Learn how Wisdom Group of Education (WGE) at R-Tech Mall, Jagatpura guides students in Jaipur with transparent university comparisons and admission support.",
  keywords: [
    "Best Education Consultancy in Jaipur",
    "Admission Consultancy in Jaipur",
    "College Admission Consultant Jaipur",
    "Higher Education Counselling Jaipur",
    "About Wisdom Jaipur",
    "Wisdom Group of Education",
    "Wisdom Education Jaipur",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/about`,
  },
};

const HIGHLIGHTS = [
  "100% Free 1-on-1 Offline Career & Admission Counseling for Students & Parents",
  "Full-Time Regular University Degrees Recognized by UGC, AICTE, PCI & BCI",
  "Transparent Merit Scholarship & Education Loan Guidance",
  "Dedicated Jaipur Desk Serving Students Across Rajasthan & India",
];

export default function AboutPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Wisdom Group of Education (Wisdom Jaipur), I want free 1-on-1 regular college admission counseling."
  );

  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_CONFIG.domain}/about#webpage`,
    url: `${SITE_CONFIG.domain}/about`,
    name: "About Us | Wisdom Group Of Education",
    description:
      "Learn how Wisdom Group of Education (WGE) at R-Tech Mall, Jagatpura guides students in Jaipur with transparent university comparisons and admission support.",
    isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
    about: { "@id": `${SITE_CONFIG.domain}/#organization` },
  };

  return (
    <SubpageGateShell
      gateTitle="Verify Details to View About Wisdom Group"
      gateDescription="Submit your contact details once to explore Wisdom Group of Education (Wisdom Jaipur), our counseling model, and university network."
      gateSubmitLabel="Verify & View About Us"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      <SubpageBanner
        title="About"
        accentWord="Wisdom Group of Education"
        breadcrumbLabel="About Us"
        canonicalPath="/about"
        subtitle="Wisdom Jaipur (Wisdom Education / WGE) empowers students with transparent 1-on-1 offline career counseling and regular college admissions across India's top private universities."
      />

      <section className="py-10 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="royal-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B700]/20 px-3 py-1 text-xs font-bold text-[#111111]">
              <Building2 className="h-3.5 w-3.5 text-[#D99B00]" />
              Wisdom Jaipur • Since 2021
            </span>
            <h2 className="mt-3 font-editorial text-2xl font-bold text-[#111111]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              Headquartered at {SITE_CONFIG.addressWithPin},{" "}
              <strong>Wisdom Group of Education (WGE)</strong> — recognized as
              a trusted <strong>Admission Consultancy in Jaipur</strong> and{" "}
              <strong>College Admission Consultant Jaipur</strong> — guides
              12th-pass students, graduates, and families across{" "}
              <strong>University Admission in Rajasthan</strong> and{" "}
              <strong>Private University Admission in India</strong>, offering
              Higher Education Counselling in Jaipur for regular on-campus as
              well as UGC-approved online and distance programs without hidden
              counseling fees.
            </p>
            <ul className="mt-5 space-y-2.5">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#111111]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D99B00]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="royal-card rounded-2xl p-6">
              <Award className="h-7 w-7 text-[#D99B00]" />
              <h3 className="mt-3 font-editorial text-lg font-bold text-[#111111]">
                Unbiased University Shortlisting
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                Compare recognized private campuses in Jaipur, Rajasthan, and
                across India side-by-side on tuition fees, hostel quality, labs,
                and placement records before you enroll.
              </p>
            </div>

            <div className="royal-card rounded-2xl p-6">
              <ShieldCheck className="h-7 w-7 text-[#111111]" />
              <h3 className="mt-3 font-editorial text-lg font-bold text-[#111111]">
                Visit Our R-Tech Mall Counseling Center
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {SITE_CONFIG.addressWithPin}. Call {SITE_CONFIG.phoneDisplay}{" "}
                or chat directly on WhatsApp.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#111111] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0A0A0A]"
                >
                  WhatsApp Counselor
                </a>
                <Link
                  href="/courses"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#F5B700] px-4 py-2 text-xs font-bold text-[#0A0A0A] transition hover:bg-[#D99B00]"
                >
                  Browse All Courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowWeWork />
    </SubpageGateShell>
  );
}
