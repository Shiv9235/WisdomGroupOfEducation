import type { Metadata } from "next";
import Image from "next/image";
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

      <section className="py-5 sm:py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="royal-card rounded-[20px] p-6 sm:p-8 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D3] px-3 py-1 text-xs font-bold text-[#B87305]">
              <Building2 className="h-3.5 w-3.5 text-[#B87305]" />
              Wisdom Jaipur • Since 2021
            </span>
            <h2 className="mt-3 font-editorial text-2xl font-extrabold text-[#182845]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526179] sm:text-base">
              Headquartered at {SITE_CONFIG.addressWithPin},{" "}
              <strong className="text-[#182845]">
                Wisdom Group of Education (WGE)
              </strong>{" "}
              — recognized as a trusted{" "}
              <strong className="text-[#182845]">
                Admission Consultancy in Jaipur
              </strong>{" "}
              and{" "}
              <strong className="text-[#182845]">
                College Admission Consultant Jaipur
              </strong>{" "}
              — guides 12th-pass students, graduates, and families across{" "}
              <strong className="text-[#182845]">
                University Admission in Rajasthan
              </strong>{" "}
              and{" "}
              <strong className="text-[#182845]">
                Private University Admission in India
              </strong>
              , offering Higher Education Counselling in Jaipur for regular
              on-campus as well as UGC-approved online and distance programs
              without hidden counseling fees.
            </p>
            <ul className="mt-5 space-y-2.5">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#182845]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B87305]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="royal-card rounded-[20px] p-6">
              <Award className="h-7 w-7 text-[#B87305]" />
              <h3 className="mt-3 font-editorial text-lg font-extrabold text-[#182845]">
                Unbiased University Shortlisting
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#526179]">
                Compare recognized private campuses in Jaipur, Rajasthan, and
                across India side-by-side on tuition fees, hostel quality, labs,
                and placement records before you enroll.
              </p>
            </div>

            <div className="royal-card rounded-[20px] p-6">
              <ShieldCheck className="h-7 w-7 text-[#2F3E67]" />
              <h3 className="mt-3 font-editorial text-lg font-extrabold text-[#182845]">
                Visit Our R-Tech Mall Counseling Center
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#526179]">
                {SITE_CONFIG.addressWithPin}. Call {SITE_CONFIG.phoneDisplay}{" "}
                or chat directly on WhatsApp.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#2F3E67] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#26365D]"
                >
                  WhatsApp Counselor
                </a>
                <Link
                  href="/courses"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#F4B52D] px-5 py-2 text-xs font-bold text-[#182845] transition hover:bg-[#f7c04a]"
                >
                  Browse All Courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder & CEO Leadership Section */}
      <section className="pb-6 sm:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="royal-card group overflow-hidden rounded-[22px] p-6 transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#F4B52D] hover:shadow-[0_28px_60px_-10px_rgba(244,181,45,0.24),0_18px_40px_rgba(20,30,60,0.16)] sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="relative mx-auto aspect-[3/4] w-full max-w-[320px] overflow-hidden rounded-[18px] border border-[#E5E9F0] bg-[#141C34] shadow-md transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_22px_42px_rgba(20,30,60,0.28)]">
                  <Image
                    src="/images/director-ceo.webp"
                    alt="Mr. Fateh Singh Rajawat — CEO and Founder, Director of Wisdom Group Of Education"
                    width={520}
                    height={693}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_15%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>

              <div className="space-y-4 lg:col-span-8">
                <span className="inline-flex items-center rounded-md bg-[#F4B52D] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#182845]">
                  CEO &amp; Founder &bull; Director&apos;s Desk
                </span>

                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight text-[#182845] sm:text-3xl">
                    Mr. Fateh Singh Rajawat
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#526179]">
                    {SITE_CONFIG.brandTitle} &bull; Jagatpura, Jaipur
                  </p>
                </div>

                <div className="rounded-xl border border-[#E5E9F0] bg-[#F7F8FA] p-4">
                  <p className="text-sm font-bold italic text-[#2F3E67]">
                    &ldquo;{SITE_CONFIG.tagline}&rdquo;
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#526179] sm:text-base">
                  Empowering students and parents with honest university
                  comparisons, transparent fee guidance, and lifelong career
                  mentorship. At our Jagatpura counseling desk, every student
                  receives unbiased clarity on UGC, AICTE, PCI, and BCI-approved
                  programs before taking a single admission step.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#F4B52D] px-5 py-2 text-xs font-bold text-[#182845] transition hover:bg-[#f7c04a]"
                  >
                    Connect With Counseling Desk
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full border-2 border-[#E5E9F0] bg-[#F7F8FA] px-5 py-2 text-xs font-bold text-[#182845] transition hover:border-[#F4B52D] hover:bg-[#FFF3D3]"
                  >
                    Visit Jagatpura Office
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowWeWork />
    </SubpageGateShell>
  );
}
