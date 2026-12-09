import type { Metadata } from "next";
import OfficeTrustFaq from "@/components/OfficeTrustFaq";
import SubpageBanner from "@/components/SubpageBanner";
import SubpageGateShell from "@/components/SubpageGateShell";
import { SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Us & Jagatpura Office | WGE Jaipur",
  },
  description:
    "Visit WGE Jaipur at BK 29-30, 3rd Floor, R-Tech Mall, Jagatpura, Jaipur during office hours or call +91 9119141611 for admission support.",
  keywords: [
    "Best Education Consultancy in Jaipur",
    "Admission Consultancy in Jaipur",
    "College Admission Consultant Jaipur",
    "Higher Education Counselling Jaipur",
    "University Admission in Rajasthan",
    "Private University Admission in India",
    "Wisdom Jaipur contact number",
    "Wisdom Group of Education address R-Tech Mall Jagatpura",
    "Wisdom Education Jaipur phone",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
};

export default function ContactPage() {
  const allAreas = [
    ...SITE_CONFIG.catchments.tier1,
    ...SITE_CONFIG.catchments.tier2,
    ...SITE_CONFIG.catchments.tier3,
  ];

  return (
    <SubpageGateShell
      gateTitle="Verify Details to View Office Contact & FAQ"
      gateDescription="Enter your details once to unlock full contact details, walk-in directions for R-Tech Mall Jagatpura, and FAQs."
      gateSubmitLabel="Verify & View Contact"
    >
      <SubpageBanner
        title="Contact"
        accentWord="Wisdom Jaipur"
        breadcrumbLabel="Contact Us"
        canonicalPath="/contact"
        subtitle={`Visit Wisdom Group of Education at ${SITE_CONFIG.addressWithPin} or call ${SITE_CONFIG.phoneDisplay} for 100% free 1-on-1 college admission counseling.`}
      />

      <OfficeTrustFaq />

      <section className="border-t border-[#E7E0D5] bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-xl font-bold text-[#111111]">
            Cities &amp; Neighborhoods We Counsel From
          </h2>
          <p className="mt-1.5 text-sm text-[#475569]">
            Families across Jaipur and Rajasthan visit Wisdom Education at
            R-Tech Mall, Jagatpura or connect via WhatsApp ({SITE_CONFIG.phoneDisplay}
            ):
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {allAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-[#E7E0D5] bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-[#111111]"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>
    </SubpageGateShell>
  );
}
