"use client";

import { Gift, MessageCircle } from "lucide-react";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";

interface ReferralSectionProps {
  onOpenReferralModal: () => void;
}

export default function ReferralSection({
  onOpenReferralModal,
}: ReferralSectionProps) {
  const partnerTermsUrl = buildWhatsAppUrl(
    "Hello WGE Team, I would like to know more about 'Refer Students & Earn Attractive Incentives'."
  );

  return (
    <section
      id="referral"
      className="scroll-mt-20 border-y border-[#2F3E67]/30 bg-[#1C2747] py-7 text-white sm:py-10"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Pitch */}
        <div className="space-y-5 lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F4B52D]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F9C765] ring-1 ring-[#F4B52D]/45">
            <Gift className="h-3.5 w-3.5" />
            Referral Program
          </span>

          <h2 className="font-editorial text-2xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-4xl">
            {SITE_CONFIG.referralHook}
          </h2>

          <p className="max-w-lg text-sm leading-relaxed text-[#E2EAF8] sm:text-base">
            Students, teachers, and coaching mentors can refer candidates
            seeking regular UG, PG, Law, Pharmacy, or Engineering admissions and
            earn attractive incentives on confirmed enrollment.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenReferralModal}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#F4B52D] px-6 py-2.5 text-sm font-bold text-[#182845] shadow-xs transition hover:bg-[#f7c04a]"
            >
              Refer via Popup
            </button>

            <a
              href={partnerTermsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/40 bg-[#141C34]/60 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#182845]"
            >
              <MessageCircle className="h-4 w-4 text-[#F4B52D]" />
              WhatsApp Partner Desk
            </a>
          </div>
        </div>

        {/* Right Referral Form Card */}
        <div className="wge-gold-glow rounded-[20px] border-2 border-[#E5E9F0] border-t-4 border-t-[#F4B52D] bg-white p-5 text-[#182845] shadow-[0_18px_40px_rgba(20,30,60,0.22)] sm:p-6 lg:col-span-6">
          <h3 className="mb-4 font-editorial text-xl font-extrabold text-[#182845]">
            Submit a Student Referral
          </h3>

          <LeadCaptureForm
            leadType="referral"
            sourceSection="referral_section"
            showCityField={false}
            submitLabel="Submit Referral"
          />
        </div>
      </div>
    </section>
  );
}
