import type { Metadata } from "next";
import OfficeTrustFaq from "@/components/OfficeTrustFaq";
import SubpageBanner from "@/components/SubpageBanner";
import SubpageGateShell from "@/components/SubpageGateShell";
import { SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Us | Wisdom Group Of Education",
  },
  description:
    "Visit Wisdom Group of Education at BK 29-30, 3rd Floor, R-Tech Mall, Jagatpura, Jaipur or call +91 9119141611 for free 1-on-1 admission counseling.",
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

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_CONFIG.domain}/contact#webpage`,
    url: `${SITE_CONFIG.domain}/contact`,
    name: "Contact Us | Wisdom Group Of Education",
    description:
      "Visit Wisdom Group of Education at BK 29-30, 3rd Floor, R-Tech Mall, Jagatpura, Jaipur or call +91 9119141611 for free 1-on-1 admission counseling.",
    isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
    mainEntity: { "@id": `${SITE_CONFIG.domain}/#organization` },
  };

  return (
    <SubpageGateShell
      gateTitle="Verify Details to View Office Contact & FAQ"
      gateDescription="Enter your details once to unlock full contact details, walk-in directions for R-Tech Mall Jagatpura, and FAQs."
      gateSubmitLabel="Verify & View Contact"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <SubpageBanner
        title="Contact"
        accentWord="Wisdom Jaipur"
        breadcrumbLabel="Contact Us"
        canonicalPath="/contact"
        subtitle={`Visit Wisdom Group of Education at ${SITE_CONFIG.addressWithPin} or call ${SITE_CONFIG.phoneDisplay} for 100% free 1-on-1 college admission counseling.`}
      />

      <OfficeTrustFaq />

      <section className="border-t border-[#E5E9F0] bg-white py-5 sm:py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-xl font-extrabold text-[#182845]">
            Cities &amp; Neighborhoods We Counsel From
          </h2>
          <p className="mt-1.5 text-sm text-[#526179]">
            Families across Jaipur and Rajasthan visit Wisdom Education at
            R-Tech Mall, Jagatpura or connect via WhatsApp ({SITE_CONFIG.phoneDisplay}
            ):
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {allAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-[#E5E9F0] bg-[#F7F8FA] px-3.5 py-1 text-xs font-semibold text-[#182845] transition hover:border-[#F4B52D] hover:bg-[#FFF3D3]/60"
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
