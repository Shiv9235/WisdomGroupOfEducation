"use client";

import { useState } from "react";
import {
  ChevronDown,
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
      className="scroll-mt-20 bg-[#FAF7F2] py-12 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Clean Jagatpura Office Card */}
        <div className="lg:col-span-5">
          <div className="royal-card rounded-2xl p-6">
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

            <div className="mt-6 flex flex-col gap-2.5">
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
          </div>
        </div>

        {/* Right Column: Clean FAQ Accordion */}
        <div id="faq" className="scroll-mt-20 lg:col-span-7">
          <h2 className="font-editorial text-2xl font-bold text-[#111111] sm:text-3xl">
            Frequently Asked Questions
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
                    className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left"
                  >
                    <span className="font-editorial text-sm font-semibold leading-snug text-[#111111] sm:text-base">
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
