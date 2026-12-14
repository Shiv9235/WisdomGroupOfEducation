"use client";

import { PARTNER_UNIVERSITIES, PartnerUniversity } from "@/data/universities";

interface UniversityLogoMarqueeProps {
  onSelectUniversity?: (university: PartnerUniversity) => void;
}

/**
 * Deduplicate logo entries cleanly while preserving campus diversity
 * so the running partner bar displays crisp, varied university emblems.
 */
const UNIQUE_LOGO_UNIVERSITIES = PARTNER_UNIVERSITIES.filter(
  (uni, index, arr) =>
    Boolean(uni.logoPath) &&
    arr.findIndex((other) => other.logoPath === uni.logoPath) === index
);

/**
 * Continuous running university logo marquee bar directly below the Hero section.
 */
export default function UniversityLogoMarquee({
  onSelectUniversity,
}: UniversityLogoMarqueeProps) {
  const loopItems = [...UNIQUE_LOGO_UNIVERSITIES, ...UNIQUE_LOGO_UNIVERSITIES];

  return (
    <section
      aria-label="University Logos Running Bar"
      className="relative w-full overflow-hidden border-y border-[#E5E9F0] bg-[#F7F8FA] py-3.5 sm:py-7"
    >
      {/* Smooth Infinite Running Track */}
      <div className="relative w-full overflow-hidden">
        <div className="animate-marquee-logos flex w-max items-center gap-3.5 hover:[animation-play-state:paused] sm:gap-6">
          {loopItems.map((uni, idx) => (
            <button
              key={`${uni.slug}-${idx}`}
              type="button"
              onClick={() => onSelectUniversity?.(uni)}
              title={uni.name}
              className="group flex h-16 shrink-0 items-center gap-3 rounded-[14px] border-2 border-[#E5E9F0] bg-white px-3.5 py-2 shadow-[0_2px_12px_rgba(20,30,60,0.05)] transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:border-[#F4B52D] hover:shadow-[0_12px_28px_rgba(244,181,45,0.2)] sm:h-24 sm:gap-4 sm:rounded-[16px] sm:px-7 sm:py-3.5 lg:h-28"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={uni.logoPath}
                alt={`${uni.name} Logo`}
                loading="lazy"
                decoding="async"
                className="h-10 w-auto max-w-[95px] shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-16 sm:max-w-[165px]"
              />
              <span className="whitespace-nowrap text-xs font-bold text-[#182845] group-hover:text-[#2F3E67] sm:text-base">
                {uni.shortName}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
