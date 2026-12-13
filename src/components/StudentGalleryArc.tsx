"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Quote,
  Sparkles,
} from "lucide-react";
import { studentScholars } from "@/data/studentGallery";

const TOTAL = studentScholars.length;
// Triple-clone array so the viewport is always filled on both left & right and loops seamlessly
const LOOP_SCHOLARS = [
  ...studentScholars,
  ...studentScholars,
  ...studentScholars,
];
const INITIAL_VIRTUAL_INDEX = TOTAL + Math.floor(TOTAL / 2); // Centered on middle scholar in clone #2

export default function StudentGalleryArc() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollbarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeVirtualIndex, setActiveVirtualIndex] = useState(
    INITIAL_VIRTUAL_INDEX
  );
  const [hoveredVirtualIndex, setHoveredVirtualIndex] = useState<number | null>(
    null
  );
  const [tappedVirtualIndex, setTappedVirtualIndex] = useState<number | null>(
    null
  );
  const [isDraggingTrack, setIsDraggingTrack] = useState(false);
  const [isDraggingBar, setIsDraggingBar] = useState(false);

  const dragStartX = useRef(0);
  const dragStartScrollLeft = useRef(0);
  const isWrappingRef = useRef(false);
  const trackClientWidthRef = useRef(0);
  const singleSetWidthRef = useRef(0);
  const cardMetricsRef = useRef<Array<{ offsetLeft: number; width: number }>>(
    []
  );

  const activeRealIndex = ((activeVirtualIndex % TOTAL) + TOTAL) % TOTAL;

  const measureLayout = useCallback(() => {
    const container = trackRef.current;
    if (!container) return;

    // Single batched read pass so scroll frames never trigger forced reflows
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

  const updateArcTransforms = useCallback(() => {
    const container = trackRef.current;
    if (!container) return;

    if (cardMetricsRef.current.length === 0) {
      measureLayout();
    }

    // Read only container.scrollLeft once (zero per-card layout reads)
    let scrollLeft = container.scrollLeft;
    const singleSetWidth = singleSetWidthRef.current;

    // Seamless infinite wrap when scrolling into outer clones
    if (singleSetWidth > 0 && !isWrappingRef.current) {
      if (scrollLeft < singleSetWidth * 0.45) {
        isWrappingRef.current = true;
        scrollLeft += singleSetWidth;
        container.scrollLeft = scrollLeft;
        requestAnimationFrame(() => {
          isWrappingRef.current = false;
        });
      } else if (scrollLeft > singleSetWidth * 1.55) {
        isWrappingRef.current = true;
        scrollLeft -= singleSetWidth;
        container.scrollLeft = scrollLeft;
        requestAnimationFrame(() => {
          isWrappingRef.current = false;
        });
      }
    }

    const viewportCenter = scrollLeft + trackClientWidthRef.current / 2;

    let closestIdx = INITIAL_VIRTUAL_INDEX;
    let closestDist = Infinity;
    const writes: Array<{
      card: HTMLDivElement;
      rotateDeg: string;
      translateY: string;
      scale: string;
    }> = [];

    cardRefs.current.forEach((card, idx) => {
      const metric = cardMetricsRef.current[idx];
      if (!card || !metric || metric.width === 0) return;

      const cardCenter = metric.offsetLeft + metric.width / 2;
      const rawOffset = (cardCenter - viewportCenter) / (metric.width + 28);
      const clampedOffset = Math.max(-2.6, Math.min(2.6, rawOffset));
      const absOffset = Math.abs(clampedOffset);

      if (absOffset < closestDist) {
        closestDist = absOffset;
        closestIdx = idx;
      }

      writes.push({
        card,
        rotateDeg: `${(clampedOffset * 2.5).toFixed(2)}deg`,
        translateY: `${Math.min(absOffset * absOffset * 10, 42).toFixed(1)}px`,
        scale: (1.04 - Math.min(absOffset * 0.042, 0.11)).toFixed(3),
      });
    });

    // Pure batched write pass
    for (let i = 0; i < writes.length; i += 1) {
      const { card, rotateDeg, translateY, scale } = writes[i];
      card.style.setProperty("--arc-rotate", rotateDeg);
      card.style.setProperty("--arc-y", translateY);
      card.style.setProperty("--arc-scale", scale);
    }

    setActiveVirtualIndex(closestIdx);
  }, [measureLayout]);

  // Center the middle scholar immediately on initial render without interleaved reads/writes
  useEffect(() => {
    const container = trackRef.current;
    measureLayout();
    const initialMetric = cardMetricsRef.current[INITIAL_VIRTUAL_INDEX];
    if (container && initialMetric && initialMetric.width > 0) {
      const targetLeft =
        initialMetric.offsetLeft -
        (trackClientWidthRef.current - initialMetric.width) / 2;
      container.scrollLeft = targetLeft;
    }
    updateArcTransforms();
  }, [measureLayout, updateArcTransforms]);

  useEffect(() => {
    const container = trackRef.current;
    if (!container) return;

    let scrollRafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(scrollRafId);
      scrollRafId = requestAnimationFrame(updateArcTransforms);
    };

    const onResize = () => {
      measureLayout();
      updateArcTransforms();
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
  }, [measureLayout, updateArcTransforms]);

  useEffect(() => {
    if (tappedVirtualIndex === null) return;
    const handleOutsideTap = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || !target.closest("[data-scholar-card]")) {
        setTappedVirtualIndex(null);
      }
    };
    document.addEventListener("pointerdown", handleOutsideTap);
    return () => document.removeEventListener("pointerdown", handleOutsideTap);
  }, [tappedVirtualIndex]);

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
        container.scrollLeft =
          centerMetric.offsetLeft -
          (trackClientWidthRef.current - centerMetric.width) / 2;
        isWrappingRef.current = false;
      }
      scrollToVirtualCard(currentNormalizedIdx + direction, "smooth");
      return;
    }

    scrollToVirtualCard(nextIdx, "smooth");
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    setIsDraggingTrack(true);
    dragStartX.current = e.clientX;
    dragStartScrollLeft.current = trackRef.current.scrollLeft;
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingTrack || !trackRef.current) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 8) {
      setTappedVirtualIndex(null);
    }
    trackRef.current.scrollLeft = dragStartScrollLeft.current - dx * 1.25;
  };

  const handleTrackPointerUp = () => {
    setIsDraggingTrack(false);
  };

  // Scrub full-width bottom scrollbar across the scholars in the center set
  const scrubFromClientX = useCallback((clientX: number) => {
    setTappedVirtualIndex(null);
    const bar = scrollbarRef.current;
    const container = trackRef.current;
    if (!bar || !container) return;

    const rect = bar.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const targetRealIdx = Math.min(TOTAL - 1, Math.floor(ratio * TOTAL));
    const targetVirtualIdx = TOTAL + targetRealIdx;
    const targetMetric = cardMetricsRef.current[targetVirtualIdx];

    if (targetMetric && targetMetric.width > 0) {
      const targetLeft =
        targetMetric.offsetLeft -
        (trackClientWidthRef.current - targetMetric.width) / 2;
      container.scrollTo({ left: targetLeft, behavior: "auto" });
    }
  }, []);

  useEffect(() => {
    if (!isDraggingBar) return;
    const onMove = (e: PointerEvent) => scrubFromClientX(e.clientX);
    const onUp = () => setIsDraggingBar(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [isDraggingBar, scrubFromClientX]);

  const thumbWidthPercent = 100 / TOTAL;
  const thumbLeftPercent = activeRealIndex * thumbWidthPercent;

  return (
    <section
      id="student-gallery"
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-x-clip border-b border-[#E5E9F0] bg-[#F7F8FA] py-20 md:py-28 select-none"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-5xl px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#1C2747] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F4B52D]">
          <Sparkles className="h-3.5 w-3.5" />
          WGE Hall of Scholars
        </span>

        <h2 className="mt-5 text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#182845] sm:text-5xl">
          Real Students.{" "}
          <span className="text-[#B87305]">Real Campuses.</span>
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-base text-[#526179] sm:text-lg">
          From 1-on-1 counseling at R-Tech Mall, Jagatpura to top universities
          and careers—hover over any scholar to read their WGE story.
        </p>
      </div>

      {/* Edge-to-Edge Kinetic Fanning Arc Track */}
      <div
        id="student-gallery-track"
        ref={trackRef}
        onPointerDown={handleTrackPointerDown}
        onPointerMove={handleTrackPointerMove}
        onPointerUp={handleTrackPointerUp}
        onPointerCancel={handleTrackPointerUp}
        className="mt-10 flex w-full snap-x snap-mandatory items-start gap-6 overflow-x-auto px-6 pb-16 pt-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing md:gap-7"
      >
        {LOOP_SCHOLARS.map((student, virtualIdx) => {
          const isCenter = virtualIdx === activeVirtualIndex;
          const isRevealed =
            hoveredVirtualIndex === virtualIdx ||
            tappedVirtualIndex === virtualIdx;

          return (
            <div
              key={`${student.id}-${virtualIdx}`}
              data-scholar-card="true"
              ref={(el) => {
                cardRefs.current[virtualIdx] = el;
              }}
              onMouseEnter={() => setHoveredVirtualIndex(virtualIdx)}
              onMouseLeave={() => setHoveredVirtualIndex(null)}
              onClick={() => {
                scrollToVirtualCard(virtualIdx, "smooth");
                setTappedVirtualIndex((prev) =>
                  prev === virtualIdx ? null : virtualIdx
                );
              }}
              style={{
                transform: isRevealed
                  ? "rotate(0deg) translateY(-10px) scale(1.05)"
                  : "rotate(var(--arc-rotate, 0deg)) translateY(var(--arc-y, 0px)) scale(var(--arc-scale, 1))",
              }}
              className={`group relative w-[82vw] max-w-[325px] shrink-0 snap-center rounded-[24px] border bg-white p-3.5 transition-all duration-500 ease-out sm:w-[325px] ${
                isRevealed
                  ? "z-30 border-[#F4B52D] ring-2 ring-[#F4B52D]/60 shadow-[0_24px_56px_rgba(20,30,60,0.2)]"
                  : isCenter
                    ? "z-20 border-[#2F3E67]/20 ring-1 ring-[#F4B52D]/45 shadow-[0_18px_40px_rgba(20,30,60,0.14)]"
                    : "z-10 border-[#E5E9F0] shadow-[0_10px_28px_rgba(20,30,60,0.07)]"
              }`}
            >
              {/* Scholar Portrait + Blur-on-Hover WGE Testimonial Reveal */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px] bg-[#182845]">
                <Image
                  src={student.image}
                  alt={`${student.name} — ${student.courseBadge} at ${student.college}`}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 640px) 290px, 325px"
                  draggable={false}
                  className={`object-cover object-top transition-all duration-500 ease-out ${
                    isRevealed
                      ? "scale-110 blur-md brightness-[0.35]"
                      : "group-hover:scale-110 group-hover:blur-md group-hover:brightness-[0.35]"
                  }`}
                />

                {/* Top Verified Pill + Subtle Hover Prompt when resting */}
                <div
                  className={`pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2 transition-opacity duration-300 ${
                    isRevealed
                      ? "opacity-0"
                      : "opacity-100 group-hover:opacity-0"
                  }`}
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#1C2747]/90 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                    <BadgeCheck className="h-3.5 w-3.5 text-[#F4B52D]" />
                    Verified Scholar
                  </span>
                  <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#182845] shadow-xs">
                    <span className="md:hidden">Tap for story →</span>
                    <span className="hidden md:inline">Hover for story →</span>
                  </span>
                </div>

                {/* Humanized WGE Testimonial Overlay on Blur */}
                <div
                  className={`absolute inset-0 flex flex-col justify-between bg-[#141C34]/45 p-5 text-white backdrop-blur-[2px] transition-all duration-400 ease-out ${
                    isRevealed
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4B52D] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#182845]">
                      <Quote className="h-3 w-3 fill-current" />
                      WGE Story
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      <BadgeCheck className="h-3 w-3 text-[#F4B52D]" />
                      Verified
                    </span>
                  </div>

                  <p className="my-auto text-[13.5px] font-medium leading-relaxed text-white/95 drop-shadow-sm">
                    &ldquo;{student.hoverMessage}&rdquo;
                  </p>

                  <div className="border-t border-white/15 pt-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#F9C765]">
                    Guided by WGE • Jagatpura
                  </div>
                </div>
              </div>

              {/* Crisp White Card Footer Details */}
              <div className="relative px-1.5 pb-1.5 pt-4">
                <div className="-mt-8 mb-2.5 flex items-center justify-between gap-2">
                  <span
                    className={`inline-block max-w-full truncate rounded-full px-3.5 py-1 text-xs font-bold shadow-sm transition-colors duration-300 ${
                      isCenter || isRevealed
                        ? "bg-[#F4B52D] text-[#182845]"
                        : "bg-[#1C2747] text-white"
                    }`}
                  >
                    {student.courseBadge}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-lg font-extrabold tracking-tight text-[#182845]">
                    {student.name}
                  </h3>
                  <BadgeCheck className="h-4 w-4 shrink-0 text-[#F4B52D]" />
                </div>

                {/* Structured College + Currently Working / Pursuing Rows */}
                <div className="mt-2.5 space-y-2 border-t border-[#E5E9F0] pt-2.5">
                  <div className="flex items-start gap-2">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#2F3E67]" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#526179]">
                        College
                      </p>
                      <p className="truncate text-xs font-semibold text-[#182845]">
                        {student.college}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[#B87305]" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#526179]">
                        {student.workLabel}
                      </p>
                      <p className="truncate text-xs font-semibold text-[#182845]">
                        {student.currentlyWorking}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full-Width Interactive Scrollbar + Infinite Prev/Next Buttons */}
      <div className="mx-auto mt-2 flex w-full max-w-[92vw] items-center gap-5 px-2 sm:px-6">
        <div
          ref={scrollbarRef}
          onPointerDown={(e) => {
            setIsDraggingBar(true);
            scrubFromClientX(e.clientX);
          }}
          role="scrollbar"
          aria-controls="student-gallery-track"
          aria-valuenow={Math.round(
            ((activeRealIndex + 1) / TOTAL) * 100
          )}
          aria-valuemin={0}
          aria-valuemax={100}
          className="relative h-2.5 flex-1 touch-none cursor-pointer rounded-full bg-[#E5E9F0] transition-colors hover:bg-[#CBD5E1]"
        >
          <div
            style={{
              width: `${thumbWidthPercent}%`,
              left: `${thumbLeftPercent}%`,
            }}
            className="absolute top-0 h-full rounded-full bg-[#2F3E67] transition-all duration-300 hover:bg-[#F4B52D]"
          />
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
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
      </div>
    </section>
  );
}
