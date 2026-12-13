import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import SubpageBanner from "@/components/SubpageBanner";
import SubpageGateShell from "@/components/SubpageGateShell";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {
    absolute: "FAQ | Wisdom Group Of Education",
  },
  description:
    "Answers to common questions about free admission guidance, private university shortlisting, merit scholarships, education loans, and WGE Jagatpura.",
  keywords: [
    "Wisdom Group of Education FAQ",
    "Wisdom Jaipur admission questions",
    "college counseling Jaipur FAQ",
    "private university admission scholarship FAQ",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/faq`,
  },
};

export default function FaqPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello WGE Team, I checked the FAQ page and have a question about 2027-28 regular college admissions."
  );

  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_CONFIG.domain}/faq#webpage`,
    url: `${SITE_CONFIG.domain}/faq`,
    name: "FAQ | Wisdom Group Of Education",
    description:
      "Answers to common questions about free admission guidance, private university shortlisting, merit scholarships, education loans, and WGE Jagatpura.",
    isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
    mainEntity: { "@id": `${SITE_CONFIG.domain}/#faq` },
  };

  return (
    <SubpageGateShell requireVerification={false}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
      <SubpageBanner
        title="Frequently Asked"
        accentWord="Questions"
        breadcrumbLabel="FAQ"
        canonicalPath="/faq"
        subtitle="Clear answers about our free 1-on-1 admission guidance, private university shortlisting, merit scholarships, education loans, and internship/placement support."
      />

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion showHeading={false} />

          <div className="royal-card mt-10 flex flex-col justify-between gap-5 rounded-[20px] p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <h2 className="font-editorial text-xl font-extrabold text-[#182845]">
                Still have a question?
              </h2>
              <p className="mt-1 text-sm text-[#526179]">
                Connect with our counselors at {SITE_CONFIG.addressWithPin} or
                reach us directly on WhatsApp and phone.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#25A244] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1f8d3a]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>

              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#F4B52D] px-5 py-2.5 text-sm font-bold text-[#182845] transition hover:bg-[#f7c04a]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </SubpageGateShell>
  );
}
