import type { Metadata } from "next";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import SubpageBanner from "@/components/SubpageBanner";
import SubpageGateShell from "@/components/SubpageGateShell";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {
    absolute: "Refer & Earn | Wisdom Group Of Education",
  },
  description:
    "Refer students for college admissions with Wisdom Group of Education Jaipur and earn attractive referral rewards. Connect with our Jagatpura counseling team.",
  keywords: [
    "Wisdom Group referral program",
    "Wisdom Jaipur refer and earn",
    "Wisdom Education student referral",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/refer-and-earn`,
  },
};

export default function ReferAndEarnPage() {
  const partnerDeskUrl = buildWhatsAppUrl(
    "Hello Wisdom Group of Education, I would like details on your Refer Students & Earn Attractive Incentives program."
  );

  const referPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_CONFIG.domain}/refer-and-earn#webpage`,
    url: `${SITE_CONFIG.domain}/refer-and-earn`,
    name: "Refer & Earn | Wisdom Group Of Education",
    description:
      "Refer students for college admissions with Wisdom Group of Education Jaipur and earn attractive referral rewards. Connect with our Jagatpura counseling team.",
    isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
    about: { "@id": `${SITE_CONFIG.domain}/#organization` },
  };

  return (
    <SubpageGateShell
      gateTitle="Verify Details to Access Referral Desk"
      gateDescription="Verify your details once to submit student referrals and partner with Wisdom Group of Education (Wisdom Jaipur)."
      gateSubmitLabel="Verify & Open Referral Desk"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(referPageSchema) }}
      />
      <SubpageBanner
        title="Refer Students &"
        accentWord="Earn Incentives"
        breadcrumbLabel="Refer & Earn"
        canonicalPath="/refer-and-earn"
        subtitle="Students, teachers, alumni, and coaching mentors can refer candidates seeking regular UG, PG, Diploma, Law, Pharmacy, or Engineering admissions with Wisdom Group Jaipur."
      />

      <section className="py-6 sm:py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <div className="royal-card rounded-[20px] p-6">
              <h2 className="font-editorial text-xl font-extrabold text-[#182845]">
                How the Wisdom Referral Program Works
              </h2>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#526179]">
                <li>
                  <strong className="text-[#182845]">1. Submit Lead:</strong>{" "}
                  Enter your name, WhatsApp number, and the candidate&apos;s
                  course preference in the referral form.
                </li>
                <li>
                  <strong className="text-[#182845]">
                    2. Free Counseling:
                  </strong>{" "}
                  Our Jagatpura counselors guide the student with college
                  comparison, campus visits, and scholarship assessment.
                </li>
                <li>
                  <strong className="text-[#182845]">
                    3. Earn Incentives:
                  </strong>{" "}
                  Receive attractive referral incentives upon confirmed regular
                  university enrollment.
                </li>
              </ol>

              <a
                href={partnerDeskUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#2F3E67] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#26365D]"
              >
                WhatsApp Partner Desk
              </a>
            </div>
          </div>

          <div className="wge-gold-glow rounded-[20px] border-2 border-[#E5E9F0] border-t-4 border-t-[#F4B52D] bg-white p-6 shadow-[0_18px_40px_rgba(20,30,60,0.08)] sm:p-7 lg:col-span-7">
            <h2 className="font-editorial text-xl font-extrabold text-[#182845]">
              Submit a Student Referral
            </h2>
            <p className="mt-1 text-sm text-[#526179]">
              Every referral goes directly to Wisdom Group of Education&apos;s
              Jaipur counselor desk.
            </p>
            <div className="mt-5">
              <LeadCaptureForm
                leadType="referral"
                sourceSection="referral_section"
                submitLabel="Submit Referral"
              />
            </div>
          </div>
        </div>
      </section>
    </SubpageGateShell>
  );
}
