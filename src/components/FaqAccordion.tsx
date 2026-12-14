"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/faqs";

interface FaqAccordionProps {
  showHeading?: boolean;
}

/**
 * Interactive FAQ accordion rendered from the shared FAQS dataset.
 */
export default function FaqAccordion({
  showHeading = true,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div id="faq" className="scroll-mt-20">
      {showHeading && (
        <h2 className="font-editorial text-2xl font-extrabold text-[#182845] sm:text-3xl">
          Frequently Asked Questions
        </h2>
      )}

      <div className={`${showHeading ? "mt-6 " : ""}space-y-3`}>
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          return (
            <div
              key={faq.question}
              className="royal-card overflow-hidden rounded-[18px] transition"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition hover:bg-[#FFF3D3]/35"
              >
                <span className="font-editorial text-sm font-bold leading-snug text-[#182845] sm:text-base">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#B87305] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                id={panelId}
                className={
                  isOpen
                    ? "border-t border-[#E5E9F0] bg-[#F7F8FA] px-5 py-4"
                    : "hidden"
                }
              >
                <p className="text-sm leading-relaxed text-[#526179]">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
