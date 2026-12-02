"use client";

import { Gift, MessageCircle, UserPlus } from "lucide-react";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";

interface ReferralSectionProps {
  onOpenReferralModal: () => void;
}

const REFERRAL_STEPS = [
  {
    num: "01",
    title: "Share Student & Course Details",
    desc: "Submit the referral form with your contact and the student's preferred regular course.",
  },
  {
    num: "02",
    title: "Counseling & Campus Shortlisting",
    desc: "Our Jagatpura counselors guide the student and family through fees and scholarships.",
  },
  {
    num: "03",
    title: "Earn Attractive Incentives",
    desc: "Once the student's regular admission is confirmed, receive your referral incentive.",
  },
];

export default function ReferralSection({
  onOpenReferralModal,
}: ReferralSectionProps) {
  const partnerTermsUrl = buildWhatsAppUrl(
    "Hello WGE Team, I would like to know more about 'Refer Students & Earn Attractive Incentives'."
  );

  return (
    <section
      id="referral"
      className="scroll-mt-24 royal-navy-surface py-10 text-white sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Double Gold Accent Border Frame */}
        <div className="rounded-3xl border-2 border-[#F5B700]/75 p-1 sm:p-1.5 shadow-2xl">
          <div className="grid grid-cols-1 items-center gap-6 rounded-[20px] border border-[#F5B700]/40 bg-[#091332]/65 p-4 backdrop-blur-xs sm:gap-10 sm:p-8 lg:grid-cols-12 lg:p-10">
            {/* Left Column: Pitch & 3-Step Explanation */}
            <div className="space-y-4 sm:space-y-6 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F5B700] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#091332] sm:px-4 sm:py-1.5 sm:text-xs">
                <Gift className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                STUDENT &amp; PEER REFERRAL PROGRAM
              </span>

              <h2 className="font-editorial text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                {SITE_CONFIG.referralHook}
              </h2>

              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Students, college peers, school teachers, and coaching mentors
                across Jaipur and Rajasthan can refer aspiring candidates for
                any of our 27 regular courses.
              </p>

              {/* 3-Step Explanation */}
              <div className="space-y-2 sm:space-y-3">
                {REFERRAL_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-2.5 sm:gap-3 sm:p-3.5"
                  >
                    <span className="tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F5B700] text-[11px] font-extrabold text-[#091332] sm:h-8 sm:w-8 sm:text-xs">
                      {step.num}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-white sm:text-sm">
                        {step.title}
                      </p>
                      <p className="mt-0.5 hidden text-xs leading-relaxed text-slate-300 sm:block">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={onOpenReferralModal}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F5B700] px-5 py-3 text-sm font-bold text-[#091332] transition hover:bg-[#D99B00]"
                >
                  <UserPlus className="h-4 w-4" />
                  Open Referral Modal
                </button>

                <a
                  href={partnerTermsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#4ADE80]" />
                  WhatsApp for Partner Terms
                </a>
              </div>
            </div>

            {/* Right Column: Inline 5-Field Referral Form */}
            <div className="rounded-2xl border border-[#E7E0D5] border-t-4 border-t-[#F5B700] bg-white p-5 text-[#0F172A] shadow-xl sm:p-6 lg:col-span-6">
              <div className="mb-4 border-b border-[#E7E0D5] pb-3.5">
                <h3 className="font-editorial text-xl font-bold text-[#0F172A]">
                  Submit a Student Referral
                </h3>
                <p className="mt-1 text-xs text-[#475569]">
                  Enter your details and the student&apos;s preferred regular
                  course below.
                </p>
              </div>

              <LeadCaptureForm
                leadType="referral"
                sourceSection="referral_section"
                showCityField={false}
                submitLabel="Submit Referral & Lock Incentive"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
