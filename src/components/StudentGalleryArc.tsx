"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Award,
  BadgeCheck,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { studentScholars } from "@/data/studentGallery";

const TOTAL = studentScholars.length;
// Triple-clone array so the full-width track stays filled on both left & right and loops seamlessly
const LOOP_SCHOLARS = [
  ...studentScholars,
  ...studentScholars,
  ...studentScholars,
];
const INITIAL_VIRTUAL_INDEX = TOTAL + Math.floor(TOTAL / 2);

export default function StudentGalleryArc() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isInViewRef = useRef(true);

  const [activeVirtualIndex, setActiveVirtualIndex] = useState(
    INITIAL_VIRTUAL_INDEX
  );
  const [isDraggingTrack, setIsDraggingTrack] = useState(false);

  const dragStartX = useRef(0);
  const dragStartScrollLeft = useRef(0);
  const isWrappingRef = useRef(false);
  const isPausedRef = useRef(false);
  const floatScrollLeftRef = useRef(0);
  const trackClientWidthRef = useRef(0);
  const singleSetWidthRef = useRef(0);
  const cardMetricsRef = useRef<Array<{ offsetLeft: number; width: number }>>(
    []
  );

  const activeRealIndex = ((activeVirtualIndex % TOTAL) + TOTAL) % TOTAL;

  const measureLayout = useCallback(() => {
    const container = trackRef.current;
    if (!container) return;

    const trackClientWidth = container.clientWidth;
    const metrics = cardRefs.current.map((card) =>
      card
        ? { offsetLeft: card.offsetLeft, width: card.offsetWidth }
        : { offsetLeft: 0, width: 0 }
    );

    trackClientWidthRef.current = trackClientWidth;
    cardMetricsRef.current = metrics;
    singleSetWidthRef.current =
      metrics[TOTAL] && metrics[0]
        ? metrics[TOTAL].offsetLeft - metrics[0].offsetLeft
        : 0;
  }, []);

  const syncTrackLoop = useCallback(() => {
    const container = trackRef.current;
    if (!container) return;

    if (cardMetricsRef.current.length === 0) {
      measureLayout();
    }

    let scrollLeft = container.scrollLeft;
    const singleSetWidth = singleSetWidthRef.current;

    // Seamless infinite wrap when scrolling into outer clones
    if (singleSetWidth > 0 && !isWrappingRef.current) {
      if (scrollLeft < singleSetWidth * 0.45) {
        isWrappingRef.current = true;
        scrollLeft += singleSetWidth;
        container.scrollLeft = scrollLeft;
        floatScrollLeftRef.current = scrollLeft;
        requestAnimationFrame(() => {
          isWrappingRef.current = false;
        });
      } else if (scrollLeft > singleSetWidth * 1.55) {
        isWrappingRef.current = true;
        scrollLeft -= singleSetWidth;
        container.scrollLeft = scrollLeft;
        floatScrollLeftRef.current = scrollLeft;
        requestAnimationFrame(() => {
          isWrappingRef.current = false;
        });
      }
    }

    const viewportCenter = scrollLeft + trackClientWidthRef.current / 2;
    let closestIdx = INITIAL_VIRTUAL_INDEX;
    let closestDist = Infinity;

    cardMetricsRef.current.forEach((metric, idx) => {
      if (!metric || metric.width === 0) return;
      const cardCenter = metric.offsetLeft + metric.width / 2;
      const dist = Math.abs(cardCenter - viewportCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveVirtualIndex(closestIdx);
  }, [measureLayout]);

  useEffect(() => {
    const container = trackRef.current;
    measureLayout();
    const initialMetric = cardMetricsRef.current[INITIAL_VIRTUAL_INDEX];
    if (container && initialMetric && initialMetric.width > 0) {
      const targetLeft =
        initialMetric.offsetLeft -
        (trackClientWidthRef.current - initialMetric.width) / 2;
      container.scrollLeft = targetLeft;
      floatScrollLeftRef.current = targetLeft;
    }
    syncTrackLoop();
  }, [measureLayout, syncTrackLoop]);

  useEffect(() => {
    const container = trackRef.current;
    if (!container) return;

    let scrollRafId = 0;
    const onScroll = () => {
      floatScrollLeftRef.current = container.scrollLeft;
      cancelAnimationFrame(scrollRafId);
      scrollRafId = requestAnimationFrame(syncTrackLoop);
    };

    const onResize = () => {
      measureLayout();
      syncTrackLoop();
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(onResize)
        : null;
    resizeObserver?.observe(container);

    container.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(scrollRafId);
      resizeObserver?.disconnect();
      container.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [measureLayout, syncTrackLoop]);

  // Continuous automatic straight scrolling (pauses off-screen, on hover, drag, or reduced motion)
  useEffect(() => {
    const container = trackRef.current;
    const section = sectionRef.current;
    if (!container) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const intersectionObserver =
      section && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isInViewRef.current = entry?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
          )
        : null;
    if (section && intersectionObserver) {
      intersectionObserver.observe(section);
    }

    floatScrollLeftRef.current = container.scrollLeft;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isInViewRef.current && !isPausedRef.current && !isDraggingTrack) {
        const nextPos = floatScrollLeftRef.current + 48 * dt;
        floatScrollLeftRef.current = nextPos;
        container.scrollLeft = nextPos;
      } else {
        floatScrollLeftRef.current = container.scrollLeft;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      intersectionObserver?.disconnect();
    };
  }, [isDraggingTrack]);

  const scrollToVirtualCard = (
    virtualIdx: number,
    behavior: ScrollBehavior = "smooth"
  ) => {
    const container = trackRef.current;
    const metric = cardMetricsRef.current[virtualIdx];
    if (!container || !metric || metric.width === 0) return;

    const targetScrollLeft =
      metric.offsetLeft - (trackClientWidthRef.current - metric.width) / 2;
    container.scrollTo({ left: targetScrollLeft, behavior });
  };

  const handleStep = (direction: -1 | 1) => {
    const container = trackRef.current;
    const currentNormalizedIdx = TOTAL + activeRealIndex;
    const nextIdx = activeVirtualIndex + direction;

    if (container && (nextIdx < 1 || nextIdx >= LOOP_SCHOLARS.length - 1)) {
      const centerMetric = cardMetricsRef.current[currentNormalizedIdx];
      if (centerMetric && centerMetric.width > 0) {
        isWrappingRef.current = true;
        const resetLeft =
          centerMetric.offsetLeft -
          (trackClientWidthRef.current - centerMetric.width) / 2;
        container.scrollLeft = resetLeft;
        floatScrollLeftRef.current = resetLeft;
        isWrappingRef.current = false;
      }
      scrollToVirtualCard(currentNormalizedIdx + direction, "smooth");
      return;
    }

    scrollToVirtualCard(nextIdx, "smooth");
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !trackRef.current) return;
    setIsDraggingTrack(true);
    dragStartX.current = e.clientX;
    dragStartScrollLeft.current = trackRef.current.scrollLeft;
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !isDraggingTrack || !trackRef.current) {
      return;
    }
    const dx = e.clientX - dragStartX.current;
    const nextLeft = dragStartScrollLeft.current - dx * 1.25;
    trackRef.current.scrollLeft = nextLeft;
    floatScrollLeftRef.current = nextLeft;
  };

  const handleTrackPointerUp = () => {
    setIsDraggingTrack(false);
  };

  return (
    <section
      ref={sectionRef}
      id="student-gallery"
      className="relative w-full overflow-x-clip border-b border-[#E5E9F0] bg-[#F7F8FA] py-8 md:py-12"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C2747] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4B52D]">
          <Sparkles className="h-3 w-3" />
          WGE Hall of Scholars
        </span>

        <h2 className="mt-3 text-xl font-extrabold uppercase tracking-[-0.02em] text-[#182845] sm:text-3xl">
          Real Students.{" "}
          <span className="text-[#B87305]">Real Campuses.</span>
        </h2>

        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#526179] sm:text-base">
          From 1-on-1 counseling at R-Tech Mall, Jagatpura to top universities
          and careers across India.
        </p>
      </div>

      {/* Full-Width Auto-Scrolling Straight Student Cards */}
      <div
        id="student-gallery-track"
        ref={trackRef}
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
        onTouchStart={() => {
          isPausedRef.current = true;
        }}
        onTouchEnd={() => {
          isPausedRef.current = false;
        }}
        onTouchCancel={() => {
          isPausedRef.current = false;
        }}
        onPointerDown={handleTrackPointerDown}
        onPointerMove={handleTrackPointerMove}
        onPointerUp={handleTrackPointerUp}
        onPointerCancel={handleTrackPointerUp}
        className="wge-no-scrollbar mt-5 flex w-full touch-auto items-stretch gap-4 overflow-x-auto px-4 pb-6 pt-3 cursor-grab active:cursor-grabbing sm:gap-5 sm:px-6 md:gap-6"
      >
        {LOOP_SCHOLARS.map((student, virtualIdx) => {
          const isCenter = virtualIdx === activeVirtualIndex;

          return (
            <div
              key={`${student.id}-${virtualIdx}`}
              data-scholar-card="true"
              ref={(el) => {
                cardRefs.current[virtualIdx] = el;
              }}
              onClick={() => scrollToVirtualCard(virtualIdx, "smooth")}
              className={`flex w-[80vw] max-w-[295px] shrink-0 flex-col rounded-[22px] border-2 bg-white p-3.5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#F4B52D] hover:shadow-[0_18px_40px_rgba(244,181,45,0.24)] sm:w-[295px] ${
                isCenter
                  ? "z-20 border-[#2F3E67]/25 shadow-[0_14px_32px_rgba(20,30,60,0.12)]"
                  : "z-10 border-[#E5E9F0] shadow-[0_10px_28px_rgba(20,30,60,0.07)]"
              }`}
            >
              {/* Crisp Student Portrait */}
              <div className="relative h-[180px] w-full shrink-0 overflow-hidden rounded-[16px] bg-[#182845] sm:h-[195px]">
                <Image
                  src={student.image}
                  alt={`${student.name} — ${student.courseBadge} at ${student.college}`}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="270px"
                  draggable={false}
                  className="object-cover object-[50%_15%]"
                />

                <div className="pointer-events-none absolute left-2.5 top-2.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#1C2747]/90 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                    <BadgeCheck className="h-3.5 w-3.5 text-[#F4B52D]" />
                    Verified Scholar
                  </span>
                </div>
              </div>

              {/* Card Body With Large Typography & Annual Package */}
              <div className="relative flex flex-1 flex-col justify-between px-1 pb-1 pt-4">
                <div>
                  <div className="-mt-7 mb-2.5 flex items-center justify-between gap-2">
                    <span
                      className={`inline-block max-w-full truncate rounded-full px-3.5 py-1 text-xs font-bold shadow-sm ${
                        isCenter
                          ? "bg-[#F4B52D] text-[#182845]"
                          : "bg-[#1C2747] text-white"
                      }`}
                    >
                      {student.courseBadge}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <h3 className="truncate text-lg font-extrabold tracking-tight text-[#182845] sm:text-xl">
                      {student.name}
                    </h3>
                    <BadgeCheck className="h-4 w-4 shrink-0 text-[#F4B52D]" />
                  </div>

                  <div className="mt-3 space-y-2.5 border-t border-[#E5E9F0] pt-3">
                    <div className="flex items-start gap-2">
                      <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#2F3E67]" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#526179]">
                          College
                        </p>
                        <p className="text-sm font-semibold leading-snug text-[#182845]">
                          {student.college}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[#B87305]" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#526179]">
                          {student.workLabel}
                        </p>
                        <p className="text-sm font-semibold leading-snug text-[#182845]">
                          {student.currentlyWorking}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Annual Package Highlight */}
                <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-[#F4B52D]/45 bg-[#FFF3D3]/60 px-3.5 py-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#B87305]">
                    <Award className="h-4 w-4 shrink-0 text-[#B87305]" />
                    <span>Package</span>
                  </span>
                  <span className="tabular-nums text-base font-extrabold text-[#182845]">
                    {student.packageLpa}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Centered Prev / Next Controls */}
      <div className="mt-2 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label="Previous student"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2F3E67] text-white shadow-md transition hover:scale-105 hover:bg-[#26365D]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label="Next student"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4B52D] text-[#182845] shadow-md transition hover:scale-105 hover:bg-[#f7c04a]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
