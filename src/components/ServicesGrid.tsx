"use client";

import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Compass,
  FileCheck2,
} from "lucide-react";
import { CORE_SERVICES } from "@/data/siteConfig";

interface ServicesGridProps {
  onSelectService: (serviceId: string, serviceTitle: string) => void;
  isUnlocked?: boolean;
}

const SERVICE_ICONS = {
  "admission-guidance": FileCheck2,
  "college-counseling": Compass,
  "scholarship-guidance": Award,
  "internship-placement": BriefcaseBusiness,
} as const;

export default function ServicesGrid({
  onSelectService,
  isUnlocked = false,
}: ServicesGridProps) {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-y border-[#E7E0D5] bg-white/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#0F1E4A]/20 bg-[#0F1E4A]/5 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F1E4A]">
            4 Core Services
          </span>
          <h2 className="mt-3 font-editorial text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Comprehensive Admission &amp; Career Counseling in Jaipur
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
            Tap any service below to access university comparisons, fee clarity,
            scholarship checks, and placement desk support.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_SERVICES.map((service) => {
            const Icon =
              SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ??
              FileCheck2;
            return (
              <article
                key={service.id}
                onClick={() => onSelectService(service.id, service.title)}
                className="royal-card group flex cursor-pointer flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#D99B00]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D99B00]/40 bg-gradient-to-br from-[#0F1E4A]/10 to-[#F5B700]/20 text-[#0F1E4A]">
                      <Icon className="h-5 w-5 text-[#0F1E4A]" />
                    </span>
                    <span className="rounded-full bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#0F1E4A] ring-1 ring-[#E7E0D5]">
                      {service.highlight}
                    </span>
                  </div>

                  <h3 className="mt-5 font-editorial text-xl font-bold text-[#0F172A]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectService(service.id, service.title);
                  }}
                  className="mt-5 inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] px-3.5 py-2 text-xs font-bold text-[#0F1E4A] transition group-hover:border-[#F5B700] group-hover:bg-[#F5B700] group-hover:text-[#091332]"
                >
                  <span>
                    {isUnlocked ? "View Unlocked Desk" : "Access Free Service"}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
