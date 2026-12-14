"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import UniversityCard from "@/components/UniversityCard";
import {
  filterPartnerUniversities,
  PARTNER_UNIVERSITIES,
  PartnerUniversity,
  UNIVERSITY_STREAMS,
} from "@/data/universities";

interface UniversityGridSectionProps {
  onSelectUniversity: (university: PartnerUniversity) => void;
  isUnlocked?: boolean;
}

/**
 * Homepage partner universities showcase with search, stream filter,
 * and ODL Wallah-style cards adapted to WGE's black-and-gold theme.
 */
export default function UniversityGridSection({
  onSelectUniversity,
  isUnlocked = true,
}: UniversityGridSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStream, setFilterStream] = useState("all");

  const filteredUniversities = useMemo(
    () =>
      filterPartnerUniversities(PARTNER_UNIVERSITIES, {
        searchQuery,
        stream: filterStream,
      }),
    [searchQuery, filterStream]
  );

  const displayedUniversities = useMemo(() => {
    if (!searchQuery.trim() && filterStream === "all") {
      const featured = filteredUniversities.filter((u) => u.featured);
      if (featured.length >= 6) return featured.slice(0, 6);
    }
    return filteredUniversities.slice(0, 6);
  }, [filteredUniversities, searchQuery, filterStream]);

  return (
    <section
      id="universities"
      className="scroll-mt-20 border-b border-[#E5E9F0] bg-white py-10 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header (Single-line heading on desktop) */}
        <div className="mx-auto mb-6 max-w-6xl text-center sm:mb-10">
          <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D3] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#B87305] sm:mb-3 sm:px-4 sm:py-1.5 sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#B87305] sm:h-4 sm:w-4" />
            <span>Top Partner Universities</span>
          </span>
          <h2 className="font-editorial text-2xl font-extrabold tracking-[-0.02em] text-[#182845] sm:text-3xl lg:whitespace-nowrap lg:text-[36px] xl:text-[42px]">
            Compare &amp; Apply to India&apos;s Top Private Universities
          </h2>
        </div>

        {/* G-UniBridge Deep Sapphire Search & Filter Heading Bar */}
        <div className="wge-gold-glow mb-6 flex flex-col items-center justify-between gap-3.5 rounded-[20px] border-2 border-[#2F3E67]/30 bg-[#1C2747] p-4 shadow-[0_18px_40px_rgba(20,30,60,0.12)] sm:mb-10 sm:gap-4 sm:rounded-[24px] sm:p-6 lg:flex-row lg:gap-6 lg:px-8 lg:py-5">
          <div className="relative w-full lg:w-[340px] xl:w-[400px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526179]" />
            <input
              type="text"
              placeholder="Search universities, cities, or courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="min-h-[48px] w-full rounded-full bg-white py-2.5 pl-11 pr-9 text-sm font-medium text-[#182845] placeholder-[#526179] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#F4B52D]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear university search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#526179] hover:text-[#182845]"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex w-full flex-wrap items-center justify-center gap-3 lg:w-auto lg:flex-nowrap">
            <div className="flex w-full items-center gap-2.5 sm:w-auto">
              <label
                htmlFor="home-uni-stream"
                className="shrink-0 whitespace-nowrap text-xs font-bold text-[#F9C765] sm:text-sm"
              >
                Filter by Stream:
              </label>
              <select
                id="home-uni-stream"
                value={filterStream}
                onChange={(e) => setFilterStream(e.target.value)}
                className="min-h-[48px] w-full cursor-pointer rounded-full border border-white/20 bg-white px-4 py-2 text-sm font-semibold text-[#182845] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#F4B52D] sm:w-auto"
              >
                <option value="all">All Streams</option>
                {UNIVERSITY_STREAMS.map((stream) => (
                  <option key={stream} value={stream}>
                    {stream}
                  </option>
                ))}
              </select>
            </div>

            <Link
              href="/universities"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F4B52D] px-6 py-2.5 text-sm font-extrabold uppercase tracking-wider text-[#182845] shadow-xs transition hover:bg-[#f7c04a]"
            >
              <span>Explore All</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="shrink-0 whitespace-nowrap text-sm font-medium text-[#E2EAF8]">
            Showing{" "}
            <strong className="font-bold text-white">
              {displayedUniversities.length}
            </strong>{" "}
            of{" "}
            <strong className="font-bold text-[#F4B52D]">
              {filteredUniversities.length}
            </strong>{" "}
            Universities
          </div>
        </div>

        {/* 3-Column University Cards Grid */}
        {displayedUniversities.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-[#E5E9F0] bg-[#F7F8FA] py-14 text-center">
            <h3 className="font-editorial text-lg font-bold text-[#182845]">
              No universities matched your search
            </h3>
            <p className="mt-1 text-sm text-[#526179]">
              Try clearing your search or choosing &ldquo;All Streams&rdquo; to
              browse all partner campuses.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setFilterStream("all");
              }}
              className="mt-4 rounded-full bg-[#2F3E67] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#26365D]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <p className="mb-2.5 flex items-center justify-between text-xs font-bold text-[#526179] md:hidden">
              <span>Featured Campuses</span>
              <span className="text-[#B87305]">Swipe cards →</span>
            </p>
            <div className="wge-no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-3 md:mx-0 md:grid md:grid-cols-2 md:gap-9 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 xl:gap-10">
              {displayedUniversities.map((uni) => (
                <div
                  key={uni.slug}
                  className="w-[84vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none"
                >
                  <UniversityCard
                    university={uni}
                    onSelectUniversity={onSelectUniversity}
                    isUnlocked={isUnlocked}
                  />
                </div>
              ))}
            </div>
          </>
        )}

        {/* Centered CTA Button */}
        <div className="mt-9 flex justify-center">
          <Link
            href="/universities"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#F4B52D] px-8 py-3 text-sm font-extrabold uppercase tracking-wider text-[#182845] shadow-sm transition hover:bg-[#f7c04a] hover:shadow-[0_8px_20px_rgba(244,181,45,0.35)]"
          >
            <span>Show All {PARTNER_UNIVERSITIES.length} Universities</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
