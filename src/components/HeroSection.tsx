import {
  Award,
  BookOpen,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";

const TRUST_STATS = [
  {
    icon: BookOpen,
    title: "27+ Regular Courses",
    subtitle: "UG, PG, Diploma & Ph.D",
  },
  {
    icon: ShieldCheck,
    title: "100% Free Counseling",
    subtitle: "Zero Hidden Charges",
  },
  {
    icon: Award,
    title: "Scholarship Guidance",
    subtitle: "Merit & Category Waivers",
  },
  {
    icon: MapPin,
    title: "Jagatpura Office",
    subtitle: "R-Tech Mall, 3rd Floor",
  },
];

export default function HeroSection() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    "Hello WGE Counselor, I want 2026-27 regular college admission & scholarship details."
  );

  return (
    <section className="relative bg-[#FAF7F2]">
      {/* Deep Royal Navy Hero Surface */}
      <div className="royal-navy-surface pb-16 pt-6 text-white sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column */}
          <div className="space-y-4 sm:space-y-6 lg:col-span-7 lg:pt-2">
            {/* Crimson Badge with Live Pulsing Dot */}
            <div className="inline-flex items-center gap-2 rounded-full bg-[#C8102E] px-3.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm sm:gap-2.5 sm:px-4 sm:py-1.5 sm:text-sm">
              <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white sm:h-2.5 sm:w-2.5" />
              </span>
              <span>{SITE_CONFIG.admissionBadge}</span>
            </div>

            {/* Fraunces Editorial H1 */}
            <h1 className="font-editorial text-[26px] font-extrabold leading-snug tracking-tight text-white sm:text-4xl sm:leading-tight lg:text-[46px] lg:leading-[1.12]">
              Direct Admission &amp; Merit Scholarships in{" "}
              <span className="text-[#F5B700]">
                India&apos;s Best Private Universities
              </span>
            </h1>

            {/* Highlighted Tagline Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#F5B700]/45 bg-white/10 px-3.5 py-1.5 backdrop-blur-xs sm:px-4 sm:py-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5B700] sm:text-xs">
                WGE Motto:
              </span>
              <span className="font-editorial text-xs font-semibold italic text-white sm:text-base">
                &ldquo;{SITE_CONFIG.tagline}&rdquo;
              </span>
            </div>

            {/* Subcopy */}
            <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-lg">
              Free, transparent, face-to-face regular degree counseling at our{" "}
              <strong className="text-white">
                R-Tech Mall, Jagatpura office in Jaipur
              </strong>
              —guiding 12th pass-outs, graduates, and parents across Jaipur,
              Kota, Sikar, and Rajasthan into full-time campus programs.
            </p>

            {/* Trust Checkmarks */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5 text-xs font-semibold text-slate-100 sm:gap-x-5 sm:gap-y-2.5 sm:pt-1 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5B700]" />
                100% Free 1-on-1 Counseling
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5B700]" />
                UGC / AICTE / PCI / BCI Approved
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5B700]" />
                Merit Scholarship Assistance
              </span>
            </div>
          </div>

          {/* Right Column: Embedded Lead Capture Card */}
          <div
            id="hero-form"
            className="scroll-mt-28 rounded-2xl border border-[#E7E0D5] border-t-4 border-t-[#F5B700] bg-white p-5 text-[#0F172A] shadow-2xl sm:p-6 lg:col-span-5"
          >
            <div className="mb-4 border-b border-[#E7E0D5] pb-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#D99B00]">
                {SITE_CONFIG.statusBanner}
              </p>
              <h2 className="mt-1 font-editorial text-xl font-bold text-[#0F172A] sm:text-2xl">
                Book Your Free Counseling Session
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                Get university options, fee structure &amp; scholarship
                eligibility
              </p>
            </div>

            <LeadCaptureForm
              leadType="counseling"
              sourceSection="hero_form"
              compact
              submitLabel="Get Free Fee & Scholarship Details"
            />

            <div className="mt-3.5 text-center">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-nums inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#0F1E4A] underline decoration-[#D99B00] underline-offset-4 hover:text-[#C28800]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" />
                Or chat directly on WhatsApp ({SITE_CONFIG.phoneDisplay})
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 4-Stat Trust Strip (2x2 compact grid on mobile) */}
      <div className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 sm:-mt-14 sm:px-6 lg:px-8">
        <div className="royal-card grid grid-cols-2 divide-x divide-y divide-[#E7E0D5] rounded-2xl lg:grid-cols-4 lg:divide-y-0">
          {TRUST_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="flex items-center gap-2.5 p-3 sm:gap-3.5 sm:p-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F1E4A] text-[#F5B700] sm:h-11 sm:w-11">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <div className="min-w-0">
                  <p className="tabular-nums font-editorial text-xs font-bold leading-snug text-[#0F172A] sm:text-base">
                    {stat.title}
                  </p>
                  <p className="text-[11px] font-medium text-[#475569] sm:text-xs">
                    {stat.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
