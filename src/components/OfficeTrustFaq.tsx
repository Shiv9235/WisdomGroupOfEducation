"use client";

import { useState } from "react";
import {
  ChevronDown,
  Globe,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { FAQS } from "@/data/faqs";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";

export default function OfficeTrustFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const officeWhatsAppUrl = buildWhatsAppUrl(
    "Hello WGE, I would like to book a counseling visit at your R-Tech Mall, Jagatpura office."
  );

  return (
    <section
      id="office"
      className="scroll-mt-24 bg-[#FAF7F2] py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Visit Our Jagatpura Office */}
        <div className="lg:col-span-5">
          <div className="royal-card rounded-2xl border-t-4 border-t-[#D99B00] p-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8102E] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <MapPin className="h-3.5 w-3.5" />
              Visit Our Jagatpura Office
            </span>

            <h2 className="mt-3 font-editorial text-2xl font-extrabold leading-snug text-[#0F172A]">
              {SITE_CONFIG.brandTitle}
            </h2>

            {/* Exact NAP Details */}
            <div className="mt-4 space-y-3 rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] p-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                  Office Address
                </p>
                <p className="mt-1 text-sm font-bold leading-relaxed text-[#0F172A]">
                  {SITE_CONFIG.address}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="tabular-nums mt-0.5 inline-block text-sm font-extrabold text-[#0F1E4A] hover:text-[#C28800]"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                    Website
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-bold text-[#0F172A]">
                    <Globe className="h-3.5 w-3.5 text-[#D99B00]" />
                    <span>{SITE_CONFIG.displayDomain}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Clear Action Buttons */}
            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F1E4A] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#091332]"
              >
                <Navigation className="h-4 w-4 text-[#F5B700]" />
                Get Directions (Google Maps)
              </a>

              <a
                href={officeWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>

              <a
                href={SITE_CONFIG.phoneHref}
                className="tabular-nums inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5B700] px-4 py-3 text-sm font-bold text-[#091332] transition hover:bg-[#D99B00]"
              >
                <Phone className="h-4 w-4" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>

            {/* Local Catchment Note */}
            <div className="mt-5 space-y-2 rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] p-4 text-xs leading-relaxed text-[#475569]">
              <p className="font-bold uppercase tracking-wider text-[#0F172A]">
                Serving Jaipur &amp; Rajasthan Catchments
              </p>
              <p>
                <strong>Jaipur Corridor:</strong>{" "}
                {SITE_CONFIG.catchments.tier1.join(", ")}.
              </p>
              <p>
                <strong>Greater Jaipur:</strong>{" "}
                {SITE_CONFIG.catchments.tier2.join(", ")}.
              </p>
              <p>
                <strong>Rajasthan Coaching &amp; Feeder Hubs:</strong>{" "}
                {SITE_CONFIG.catchments.tier3.join(", ")}.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: 6-Question SEO FAQ Accordion */}
        <div id="faq" className="scroll-mt-24 lg:col-span-7">
          <span className="inline-block rounded-full border border-[#D99B00]/40 bg-[#F5B700]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F1E4A]">
            Student &amp; Parent FAQs
          </span>
          <h2 className="mt-3 font-editorial text-3xl font-extrabold leading-snug text-[#0F172A]">
            Frequently Asked Questions — Regular Admissions (2026–27)
          </h2>

          <div className="mt-6 space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              return (
                <div
                  key={faq.question}
                  className="royal-card overflow-hidden rounded-2xl transition"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-editorial text-sm font-bold leading-snug text-[#0F172A] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#D99B00] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={panelId}
                    className={
                      isOpen
                        ? "border-t border-[#E7E0D5] bg-[#FAF7F2]/50 px-5 py-4"
                        : "hidden"
                    }
                  >
                    <p className="text-sm leading-relaxed text-[#475569]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
