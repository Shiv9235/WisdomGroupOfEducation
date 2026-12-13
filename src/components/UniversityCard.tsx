"use client";

import { useState } from "react";
import {
  ArrowRight,
  FileText,
  GraduationCap,
  MapPin,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { PartnerUniversity } from "@/data/universities";

interface UniversityCardProps {
  university: PartnerUniversity;
  onSelectUniversity: (university: PartnerUniversity) => void;
  isUnlocked?: boolean;
}

/**
 * Three-band partner university card modeled on the ODL Wallah layout
 * and styled in Wisdom Group of Education's black-and-gold theme.
 */
export default function UniversityCard({
  university,
  onSelectUniversity,
  isUnlocked = false,
}: UniversityCardProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const isDarkSurface = university.logoSurface === "dark";
  const showLogo = Boolean(university.logoPath) && !logoFailed;

  return (
    <article
      onClick={() => onSelectUniversity(university)}
      className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] border border-[#E5E9F0] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2F3E67]/50 hover:shadow-[0_18px_40px_rgba(20,30,60,0.12)]"
    >
      {/* 1. Top Full-Width Logo Showcase */}
      <div
        className={`relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[#E5E9F0] p-6 ${
          isDarkSurface ? "bg-[#1C2747]" : "bg-[#F7F8FA]"
        }`}
      >
        <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#FFF3D3] px-2.5 py-0.5 text-[11px] font-bold text-[#B87305] shadow-xs">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>{university.accreditation}</span>
        </span>

        <span className="absolute right-3 top-3 z-10 rounded-full bg-[#1C2747] px-2.5 py-0.5 text-[10px] font-bold text-[#F4B52D] shadow-xs">
          {university.brochureUrl ? "2027–28 Brochure" : "2027–28 Open"}
        </span>

        <div className="relative flex h-full w-full items-center justify-center pt-5">
          {showLogo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={university.logoPath}
              alt={`${university.name} Logo`}
              loading="lazy"
              onError={() => setLogoFailed(true)}
              className="max-h-24 w-auto max-w-[210px] object-contain transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#2F3E67]/25 bg-[#1C2747] px-4 py-2.5 text-center shadow-xs">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F4B52D] text-[#182845]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="font-editorial text-base font-extrabold tracking-tight text-white">
                {university.shortName}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Middle Sapphire Info Band */}
      <div className="border-t-2 border-[#F4B52D] bg-[#1C2747] px-5 py-4 text-white">
        <h3 className="line-clamp-2 font-editorial text-lg font-extrabold leading-snug text-white transition-colors group-hover:text-[#F4B52D]">
          {university.name}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#E2EAF8]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F4B52D]" />
          <span className="truncate">{university.location}</span>
        </p>
      </div>

      {/* 3. Lower Crisp White Body */}
      <div className="flex flex-1 flex-col justify-between bg-white p-5 text-[#182845]">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#526179]">
            Popular Programs:
          </p>
          <div className="mb-4 flex flex-wrap gap-1.5">
            {university.popularPrograms.map((program) => (
              <span
                key={program}
                className="rounded-full border border-[#E5E9F0] bg-[#F7F8FA] px-2.5 py-1 text-xs font-semibold text-[#182845] transition-colors group-hover:border-[#2F3E67]/30 group-hover:bg-[#FFF3D3]/60"
              >
                {program}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Action Row */}
        <div className="flex items-center justify-between gap-2 border-t border-[#E5E9F0] pt-3.5">
          {isUnlocked && university.brochureUrl ? (
            <a
              href={university.brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2F3E67] transition hover:text-[#B87305]"
            >
              <FileText className="h-4 w-4 text-[#B87305]" />
              <span>Brochure PDF</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectUniversity(university);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#526179] transition hover:text-[#1C2747]"
            >
              <Scale className="h-4 w-4 text-[#B87305]" />
              <span>Compare &amp; Fees</span>
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectUniversity(university);
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#2F3E67] px-4 py-2 text-xs font-bold text-white transition group-hover:bg-[#F4B52D] group-hover:text-[#182845]"
          >
            <span>{isUnlocked ? "View Details" : "Explore"}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
