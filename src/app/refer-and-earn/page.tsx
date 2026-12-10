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

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <div className="royal-card rounded-2xl p-6">
              <h2 className="font-editorial text-xl font-bold text-[#111111]">
                How the Wisdom Referral Program Works
              </h2>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
                <li>
                  <strong className="text-[#111111]">1. Submit Lead:</strong>{" "}
                  Enter your name, WhatsApp number, and the candidate&apos;s
                  course preference in the referral form.
                </li>
                <li>
                  <strong className="text-[#111111]">
                    2. Free Counseling:
                  </strong>{" "}
                  Our Jagatpura counselors guide the student with college
                  comparison, campus visits, and scholarship assessment.
                </li>
                <li>
                  <strong className="text-[#111111]">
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
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#111111] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0A0A0A]"
              >
                WhatsApp Partner Desk
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E7E0D5] border-t-4 border-t-[#F5B700] bg-white p-6 shadow-md sm:p-7 lg:col-span-7">
            <h2 className="font-editorial text-xl font-bold text-[#111111]">
              Submit a Student Referral
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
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
