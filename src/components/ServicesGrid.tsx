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

export default function ServicesGrid({
  onSelectService,
  isUnlocked = false,
}: ServicesGridProps) {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-y border-[#E7E0D5] bg-white py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            Our Services
          </h2>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D99B00] sm:hidden">
            Swipe →
          </span>
        </div>

        <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
          {CORE_SERVICES.map((service) => {
            const Icon =
              SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ??
              Compass;
            return (
              <article
                key={service.id}
                onClick={() => onSelectService(service.id, service.title)}
                className="royal-card group flex w-[76vw] max-w-[280px] shrink-0 cursor-pointer snap-start flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#D99B00] sm:w-auto sm:max-w-none"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF7F2] text-[#0D1F4F] ring-1 ring-[#E7E0D5]">
                    <Icon className="h-5 w-5" />
                  </span>

                  <h3 className="mt-4 font-editorial text-lg font-bold text-[#0F172A]">
                    {service.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-[#475569]">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectService(service.id, service.title);
                  }}
                  className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0D1F4F] px-4 py-2.5 text-sm font-bold text-white transition group-hover:bg-[#F5B700] group-hover:text-[#091332]"
                >
                  <span>
                    {isUnlocked ? "View Unlocked Desk" : "Get Free Support"}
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
