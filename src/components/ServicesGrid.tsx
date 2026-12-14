"use client";

import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Compass,
  IndianRupee,
} from "lucide-react";
import { CORE_SERVICES } from "@/data/siteConfig";

interface ServicesGridProps {
  onSelectService: (serviceId: string, serviceTitle: string) => void;
  isUnlocked?: boolean;
}

const SERVICE_ICONS = {
  "easy-loan-process": IndianRupee,
  "college-counseling": Compass,
  "free-campus-tour": Building2,
  "internship-placement": BriefcaseBusiness,
} as const;

const SERVICE_TONES: Record<string, string> = {
  "easy-loan-process": "bg-[#FFF3D3] text-[#B87305]",
  "college-counseling": "bg-[#F0EDFF] text-[#7350D9]",
  "free-campus-tour": "bg-[#E3F7EA] text-[#1A8C4D]",
  "internship-placement": "bg-[#FFF2D4] text-[#B87305]",
};

export default function ServicesGrid({
  onSelectService,
  isUnlocked = true,
}: ServicesGridProps) {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-[#E5E9F0] bg-white py-6 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#F0EDFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#7350D9]">
            Free End-to-End Student Support
          </span>
          <h2 className="mt-2 font-editorial text-2xl font-extrabold tracking-[-0.02em] text-[#182845] sm:text-3xl">
            Our Services
          </h2>
        </div>

        <div className="wge-no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-2 sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {CORE_SERVICES.map((service) => {
            const Icon =
              SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ??
              Compass;
            const toneClass =
              SERVICE_TONES[service.id] ?? "bg-[#FFF3D3] text-[#B87305]";
            return (
              <article
                key={service.id}
                onClick={() => onSelectService(service.id, service.title)}
                className="group flex w-[78vw] max-w-[290px] shrink-0 cursor-pointer snap-center flex-col justify-between rounded-[18px] border-2 border-[#E5E9F0] bg-white p-5 shadow-[0_2px_10px_rgba(20,30,60,0.05)] transition-all duration-300 active:scale-[0.98] hover:-translate-y-1 hover:border-[#F4B52D] hover:shadow-[0_18px_40px_rgba(244,181,45,0.2)] sm:w-auto sm:max-w-none sm:p-6"
              >
                <div>
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-[13px] ${toneClass}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>

                  <h3 className="mt-4 font-editorial text-lg font-extrabold text-[#182845]">
                    {service.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-[#526179]">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectService(service.id, service.title);
                  }}
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#2F3E67] px-4 py-2.5 text-sm font-bold text-white transition group-hover:bg-[#F4B52D] group-hover:text-[#182845]"
                >
                  <span>
                    {isUnlocked ? "Get Free Support" : "Verify for Free Support"}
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
