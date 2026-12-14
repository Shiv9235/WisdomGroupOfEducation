"use client";

import { useEffect, useState } from "react";
import {
  Award,
  BriefcaseBusiness,
  Building2,
  Compass,
  MessageSquareText,
} from "lucide-react";
import { PROCESS_STEPS } from "@/data/siteConfig";

const STEP_ICONS = [
  MessageSquareText,
  Building2,
  Award,
  BriefcaseBusiness,
] as const;

// Path progress percentages (pathLength={100}) lining up with Stop 01..04 vertices
const STOP_PATH_PROGRESS = [12, 38, 64, 92];

const CHEVRON_CLIP_STYLE: React.CSSProperties = {
  clipPath:
    "polygon(0% 0%, 88% 0%, 100% 50%, 88% 100%, 0% 100%, 10% 50%)",
};

export default function HowWeWork() {
  const [autoStopIndex, setAutoStopIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const displayedIndex = hoveredIndex !== null ? hoveredIndex : autoStopIndex;

  useEffect(() => {
    if (hoveredIndex !== null) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setAutoStopIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 1800);

    return () => window.clearInterval(timer);
  }, [hoveredIndex]);

  const activeProgress = STOP_PATH_PROGRESS[displayedIndex] ?? 12;

  return (
    <section
      id="how-we-work"
      className="relative scroll-mt-20 overflow-hidden border-b border-[#E5E9F0] bg-[#F7F8FA] py-8 sm:py-12"
    >
      {/* Subtle Topographic Dot Grid Matching Site Theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:22px_22px] opacity-40"
      />

      {/* Full-Width Section Wrapper Covering Screen Width */}
      <div className="relative mx-auto w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D3] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#B87305] sm:text-sm">
              <Compass className="h-4 w-4 text-[#B87305]" />
              Simple 4-Step Admission Map
            </span>
            <h2 className="mt-2 font-editorial text-2xl font-extrabold tracking-[-0.02em] text-[#182845] sm:text-4xl">
              How It Works
            </h2>
          </div>

          <p className="hidden items-center gap-2 rounded-full border border-[#E5E9F0] bg-white/95 px-4 py-2 text-xs font-semibold text-[#526179] shadow-2xs sm:inline-flex sm:text-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F4B52D]" />
            <span>Hover or follow the route from Stop 01 to Stop 04</span>
          </p>
        </div>

        {/* Full-Width Desktop 4-Stage Zigzag Timeline Map */}
        <div className="relative mt-8 hidden lg:block">
          {/* Continuous Zigzag Track Positioned Behind Center Medallions */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[256px] z-0 h-[126px] -translate-y-1/2 xl:top-[272px]"
          >
            <svg
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              {/* Base Royal Navy Zigzag Spine */}
              <path
                d="M 28 94 L 125 44 L 250 94 L 375 44 L 500 94 L 625 44 L 750 94 L 875 44 L 972 94"
                fill="none"
                stroke="#1C2747"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Animated Golden Progress Route From Stop 01 to Active Stop */}
              <path
                d="M 28 94 L 125 44 L 250 94 L 375 44 L 500 94 L 625 44 L 750 94 L 875 44 L 972 94"
                fill="none"
                stroke="#F4B52D"
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={100}
                strokeDasharray="100"
                strokeDashoffset={100 - activeProgress}
                style={{
                  transition: "stroke-dashoffset 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
                  filter: "drop-shadow(0 0 6px rgba(244, 181, 45, 0.75))",
                }}
              />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-4 gap-0">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx] ?? Compass;
              const isActive = displayedIndex === idx;
              const isPastOrCurrent = idx <= displayedIndex;
              const isTopCard = idx % 2 === 1;

              const stopTag = (
                <div className="flex flex-col items-center">
                  {isTopCard && (
                    <div className="mb-2.5 flex flex-col items-center gap-2">
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors ${
                          isPastOrCurrent ? "bg-[#F4B52D]" : "bg-[#CBD5E1]"
                        }`}
                      />
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors ${
                          isPastOrCurrent ? "bg-[#F4B52D]" : "bg-[#CBD5E1]"
                        }`}
                      />
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors ${
                          isPastOrCurrent ? "bg-[#F4B52D]" : "bg-[#CBD5E1]"
                        }`}
                      />
                    </div>
                  )}

                  <div
                    style={CHEVRON_CLIP_STYLE}
                    className={`inline-flex min-w-[154px] items-center justify-center px-7 py-2.5 text-[13px] font-extrabold uppercase tracking-[0.14em] transition-all duration-300 ${
                      isActive
                        ? "scale-105 bg-[#F4B52D] text-[#182845] shadow-[0_12px_26px_rgba(244,181,45,0.42)]"
                        : isPastOrCurrent
                          ? "bg-[#1C2747] text-[#F4B52D]"
                          : "bg-[#2F3E67] text-white"
                    }`}
                  >
                    STOP {step.stepNumber}
                  </div>

                  {!isTopCard && (
                    <div className="mt-2.5 flex flex-col items-center gap-2">
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors ${
                          isPastOrCurrent ? "bg-[#F4B52D]" : "bg-[#CBD5E1]"
                        }`}
                      />
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors ${
                          isPastOrCurrent ? "bg-[#F4B52D]" : "bg-[#CBD5E1]"
                        }`}
                      />
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors ${
                          isPastOrCurrent ? "bg-[#F4B52D]" : "bg-[#CBD5E1]"
                        }`}
                      />
                    </div>
                  )}
                </div>
              );

              const stepCard = (
                <div className="flex w-full flex-col items-center">
                  {!isTopCard && (
                    <span
                      aria-hidden="true"
                      className={`h-6 w-[2px] transition-colors duration-300 ${
                        isActive ? "bg-[#F4B52D]" : "bg-[#CBD5E1]"
                      }`}
                    />
                  )}

                  <article
                    className={`w-full rounded-[18px] border-2 bg-white p-5 text-center transition-all duration-300 ease-out xl:p-6 ${
                      isActive
                        ? "-translate-y-2 border-[#F4B52D] shadow-[0_24px_48px_rgba(244,181,45,0.28),0_10px_24px_rgba(20,30,60,0.12)]"
                        : "border-[#E5E9F0] shadow-[0_6px_16px_rgba(20,30,60,0.06)] opacity-95"
                    }`}
                  >
                    <h3
                      className={`font-editorial text-lg font-extrabold leading-snug transition-colors xl:text-xl ${
                        isActive ? "text-[#B87305]" : "text-[#182845]"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#526179] xl:text-[15px]">
                      {step.description}
                    </p>
                  </article>

                  {isTopCard && (
                    <span
                      aria-hidden="true"
                      className={`h-6 w-[2px] transition-colors duration-300 ${
                        isActive ? "bg-[#F4B52D]" : "bg-[#CBD5E1]"
                      }`}
                    />
                  )}
                </div>
              );

              return (
                <div
                  key={step.stepNumber}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(idx)}
                  onBlur={() => setHoveredIndex(null)}
                  tabIndex={0}
                  className="group flex cursor-pointer flex-col items-center px-3 focus:outline-none xl:px-5"
                >
                  {/* Top Zone Above Zigzag Node (196px / xl 212px fixed height so medallions stay centered) */}
                  <div className="flex h-[196px] w-full flex-col items-center justify-end xl:h-[212px]">
                    {isTopCard ? stepCard : stopTag}
                  </div>

                  {/* Center Concentric Circular Medallion Node */}
                  <div className="relative my-3 flex h-[96px] w-[96px] items-center justify-center">
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="wge-map-beacon pointer-events-none absolute -inset-1.5 rounded-full border-2 border-[#F4B52D]"
                      />
                    )}
                    <div
                      className={`relative flex h-[88px] w-[88px] items-center justify-center rounded-full border-4 bg-white transition-all duration-300 ${
                        isActive
                          ? "scale-110 border-[#F4B52D] shadow-[0_18px_36px_rgba(244,181,45,0.42)]"
                          : isPastOrCurrent
                            ? "border-[#2F3E67] shadow-md"
                            : "border-[#CBD5E1] shadow-sm"
                      }`}
                    >
                      <div
                        className={`flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 border-white transition-colors duration-300 ${
                          isActive
                            ? "bg-[#F4B52D] text-[#182845]"
                            : idx % 2 === 0
                              ? "bg-[#1C2747] text-[#F4B52D]"
                              : "bg-[#2F3E67] text-white"
                        }`}
                      >
                        <Icon className="h-7 w-7" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Zone Below Zigzag Node */}
                  <div className="flex h-[196px] w-full flex-col items-center justify-start xl:h-[212px]">
                    {isTopCard ? stopTag : stepCard}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Responsive Mobile / Tablet Vertical Route Timeline */}
        <div className="relative mt-6 space-y-4 pl-6 md:grid md:grid-cols-2 md:gap-5 md:space-y-0 md:pl-0 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[18px] top-6 w-[3px] rounded-full bg-[#1C2747]/20 md:hidden"
          />

          {PROCESS_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx] ?? Compass;
            const isActive = displayedIndex === idx;
            return (
              <div
                key={`mobile-${step.stepNumber}`}
                onClick={() => setHoveredIndex(idx)}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 top-6 flex h-7 w-7 items-center justify-center rounded-full border-2 md:hidden ${
                    isActive
                      ? "border-[#F4B52D] bg-[#F4B52D] text-[#182845] shadow-md"
                      : "border-[#F4B52D] bg-[#1C2747] text-[#F4B52D]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>

                <article
                  className={`rounded-[18px] border-2 bg-white p-5 transition-all duration-300 sm:p-6 ${
                    isActive
                      ? "-translate-y-1 border-[#F4B52D] shadow-[0_18px_36px_rgba(244,181,45,0.22)]"
                      : "border-[#E5E9F0] shadow-[0_4px_12px_rgba(20,30,60,0.05)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={CHEVRON_CLIP_STYLE}
                      className={`inline-flex items-center px-5 py-1.5 text-xs font-extrabold uppercase tracking-wider ${
                        isActive
                          ? "bg-[#F4B52D] text-[#182845]"
                          : "bg-[#1C2747] text-[#F4B52D]"
                      }`}
                    >
                      Stop {step.stepNumber}
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF3D3] text-[#B87305]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-3 font-editorial text-lg font-extrabold text-[#182845] sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#526179] sm:text-[15px]">
                    {step.description}
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
