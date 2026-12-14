import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  Compass,
  Landmark,
  MessageCircle,
} from "lucide-react";
import SubpageBanner from "@/components/SubpageBanner";
import SubpageGateShell from "@/components/SubpageGateShell";
import { buildWhatsAppUrl, CORE_SERVICES, SITE_CONFIG } from "@/data/siteConfig";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {
    absolute: "Services | Wisdom Group Of Education",
  },
  description:
    "Free 1-on-1 career counseling, university shortlisting, fee comparison, and scholarship assistance by Wisdom Group of Education in Jagatpura, Jaipur.",
  keywords: [
    "Best Education Consultancy in Jaipur",
    "Admission Consultancy in Jaipur",
    "Higher Education Counselling Jaipur",
    "Scholarship Assistance",
    "Education Loan Assistance",
    "Career Guidance",
    "University Selection Assistance",
    "Campus Visit Assistance",
    "Training & Placement Assistance",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/services`,
  },
};

const SERVICE_ICONS: Record<string, typeof Landmark> = {
  "easy-loan-process": Landmark,
  "college-counseling": Compass,
  "free-campus-tour": Building2,
  "internship-placement": Briefcase,
};

export default function ServicesPage() {
  const servicesPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_CONFIG.domain}/services#webpage`,
    url: `${SITE_CONFIG.domain}/services`,
    name: "Services | Wisdom Group Of Education",
    description:
      "Free 1-on-1 career counseling, university shortlisting, fee comparison, and scholarship assistance by Wisdom Group of Education in Jagatpura, Jaipur.",
    isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
    mainEntity: { "@id": `${SITE_CONFIG.domain}/#service-catalog` },
  };

  return (
    <SubpageGateShell
      gateTitle="Verify Details to Access Admission Services"
      gateDescription="Verify your contact details once to unlock full details on University Counselling, Easy Loan Process, Free Campus Tours & Placement Support."
      gateSubmitLabel="Verify & View Services"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesPageSchema) }}
      />
      <SubpageBanner
        title="Student Admission"
        accentWord="Services"
        breadcrumbLabel="Admission Services"
        canonicalPath="/services"
        subtitle="End-to-end Career Guidance, University Selection Assistance, Scholarship Assistance, Education Loan Assistance, Campus Visit Assistance, and Training & Placement Assistance from WGE Jaipur."
      />

      <section className="py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? Compass;
              const waUrl = buildWhatsAppUrl(
                `Hello Wisdom Group of Education, I need assistance with ${service.title}.`
              );
              return (
                <article
                  key={service.id}
                  className="royal-card flex flex-col justify-between rounded-[20px] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-[13px] bg-[#1C2747] text-[#F4B52D]">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full bg-[#FFF3D3] px-3 py-1 text-xs font-bold text-[#B87305]">
                        {service.highlight}
                      </span>
                    </div>
                    <h2 className="mt-4 font-editorial text-xl font-extrabold text-[#182845]">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#526179]">
                      {service.description} Supported directly by Wisdom
                      Education counselors at {SITE_CONFIG.addressWithPin}.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#25A244] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#1f8d3a]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Discuss on WhatsApp
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex min-h-[42px] items-center justify-center rounded-full border-2 border-[#E5E9F0] bg-white px-5 py-2 text-xs font-bold text-[#182845] transition hover:border-[#F4B52D] hover:bg-[#FFF3D3]"
                    >
                      Book Office Visit
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </SubpageGateShell>
  );
}
