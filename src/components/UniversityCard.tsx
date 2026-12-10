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
      className="royal-card group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#E7E0D5] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D99B00] hover:shadow-xl"
    >
      {/* 1. Top Full-Width Logo Showcase */}
      <div
        className={`relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[#E7E0D5] p-6 ${
          isDarkSurface ? "bg-[#111111]" : "bg-white"
        }`}
      >
        <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#F5B700] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0A0A0A] shadow-xs">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>{university.accreditation}</span>
        </span>

        <span className="absolute right-3 top-3 z-10 rounded-full border border-[#F5B700]/45 bg-[#111111]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#F5B700] shadow-xs">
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
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#F5B700]/45 bg-[#111111] px-4 py-2.5 text-center shadow-xs">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5B700] text-[#0A0A0A]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="font-editorial text-base font-extrabold tracking-tight text-white">
                {university.shortName}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Middle Jet-Black Info Band */}
      <div className="border-t-2 border-[#F5B700] bg-[#111111] px-5 py-4 text-white">
        <h3 className="line-clamp-2 font-editorial text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#F5B700]">
          {university.name}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F5B700]" />
          <span className="truncate">{university.location}</span>
        </p>
      </div>

      {/* 3. Lower Crisp White Body */}
      <div className="flex flex-1 flex-col justify-between bg-white p-5 text-[#111111]">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#475569]">
            Popular Programs:
          </p>
          <div className="mb-4 flex flex-wrap gap-1.5">
            {university.popularPrograms.map((program) => (
              <span
                key={program}
                className="rounded-md border border-[#E7E0D5] bg-[#FAF7F2] px-2.5 py-1 text-xs font-semibold text-[#111111] transition-colors group-hover:border-[#F5B700]/60"
              >
                {program}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Action Row */}
        <div className="flex items-center justify-between gap-2 border-t border-[#E7E0D5] pt-3.5">
          {isUnlocked && university.brochureUrl ? (
            <a
              href={university.brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] transition hover:text-[#D99B00]"
            >
              <FileText className="h-4 w-4 text-[#D99B00]" />
              <span>Brochure PDF</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectUniversity(university);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#475569] transition hover:text-[#111111]"
            >
              <Scale className="h-4 w-4 text-[#D99B00]" />
              <span>Compare &amp; Fees</span>
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectUniversity(university);
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#111111] px-4 py-2 text-xs font-bold text-white transition group-hover:bg-[#F5B700] group-hover:text-[#0A0A0A]"
          >
            <span>{isUnlocked ? "View Details" : "Explore"}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
