"use client";

import {
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";

interface OfficeTrustFaqProps {
  showFaq?: boolean;
}

export default function OfficeTrustFaq({
  showFaq = true,
}: OfficeTrustFaqProps) {
  const officeWhatsAppUrl = buildWhatsAppUrl(
    "Hello WGE, I would like to book a counseling visit at your R-Tech Mall, Jagatpura office."
  );

  const officeInfo = (
    <div>
      <h2 className="font-editorial text-2xl font-bold text-[#111111]">
        Visit Our Jagatpura Office
      </h2>

      <div className="mt-4 space-y-2.5 text-sm text-[#475569]">
        <p className="flex items-start gap-2.5 font-semibold text-[#111111]">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D99B00]" />
          <span>{SITE_CONFIG.addressWithPin}</span>
        </p>
        <p className="flex items-center gap-2.5">
          <Phone className="h-4 w-4 shrink-0 text-[#D99B00]" />
          <a
            href={SITE_CONFIG.phoneHref}
            className="tabular-nums font-bold text-[#111111] hover:text-[#D99B00]"
          >
            {SITE_CONFIG.phoneDisplay}
          </a>
        </p>
      </div>
    </div>
  );

  const officeActions = (
    <div className="flex flex-col gap-2.5">
      <a
        href={SITE_CONFIG.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#111111] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0A0A0A]"
      >
        <Navigation className="h-4 w-4 text-[#F5B700]" />
        Get Directions
      </a>

      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={officeWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3 py-2.5 text-sm font-bold text-white transition hover:bg-[#15803D]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>

        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#F5B700] px-3 py-2.5 text-sm font-bold text-[#0A0A0A] transition hover:bg-[#D99B00]"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
      </div>
    </div>
  );

  return (
    <section
      id="office"
      className="scroll-mt-20 bg-[#FAF7F2] py-12 sm:py-20"
    >
      {showFaq ? (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column: Clean Jagatpura Office Card */}
          <div className="lg:col-span-5">
            <div className="royal-card rounded-2xl p-6">
              {officeInfo}
              <div className="mt-6">{officeActions}</div>
            </div>
          </div>

          {/* Right Column: Clean FAQ Accordion */}
          <div className="lg:col-span-7">
            <FaqAccordion />
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="royal-card mx-auto flex max-w-4xl flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 md:flex-row md:items-center">
            {officeInfo}
            <div className="w-full shrink-0 md:w-72">{officeActions}</div>
          </div>
        </div>
      )}
    </section>
  );
}
