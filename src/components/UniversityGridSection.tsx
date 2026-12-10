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
  isUnlocked = false,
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
      className="scroll-mt-20 border-b border-[#E7E0D5] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-7 max-w-3xl text-center">
          <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#D99B00]/40 bg-[#F5B700]/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#111111]">
            <Sparkles className="h-3.5 w-3.5 text-[#D99B00]" />
            <span>Top Partner Universities</span>
          </span>
          <h2 className="font-editorial text-2xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
            Compare &amp; Apply to India&apos;s Top Private Universities
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
            Explore UGC, AICTE, PCI &amp; BCI-approved regular degree campuses in
            Jaipur and across India with 2027–28 brochures, fee comparison, and
            merit scholarships.
          </p>
        </div>

        {/* Search & Filter Bar (Jet Black + Gold Theme) */}
        <div className="mb-7 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#D99B00]/35 bg-[#111111] p-4 shadow-lg sm:p-5 lg:flex-row">
          <div className="relative w-full lg:w-96">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]" />
            <input
              type="text"
              placeholder="Search universities, cities, or courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl bg-white py-2.5 pl-10 pr-8 text-xs font-medium text-[#111111] placeholder-[#475569] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#F5B700] sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear university search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#475569] hover:text-[#111111]"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex w-full flex-wrap items-center gap-3 lg:w-auto">
            <div className="flex w-full items-center gap-2 sm:w-auto">
              <label
                htmlFor="home-uni-stream"
                className="shrink-0 text-xs font-bold text-[#F5B700]"
              >
                Filter by Stream:
              </label>
              <select
                id="home-uni-stream"
                value={filterStream}
                onChange={(e) => setFilterStream(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#D99B00]/40 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#111111] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#F5B700] sm:w-auto sm:text-sm"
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
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5B700] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A] shadow-sm transition hover:bg-[#D99B00]"
            >
              <span>Explore All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="whitespace-nowrap text-xs font-medium text-slate-300">
            Showing{" "}
            <strong className="font-bold text-white">
              {displayedUniversities.length}
            </strong>{" "}
            of{" "}
            <strong className="font-bold text-[#F5B700]">
              {filteredUniversities.length}
            </strong>{" "}
            Universities
          </div>
        </div>

        {/* 3-Column University Cards Grid */}
        {displayedUniversities.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#E7E0D5] bg-[#FAF7F2] py-14 text-center">
            <h3 className="font-editorial text-lg font-bold text-[#111111]">
              No universities matched your search
            </h3>
            <p className="mt-1 text-sm text-[#475569]">
              Try clearing your search or choosing &ldquo;All Streams&rdquo; to
              browse all partner campuses.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setFilterStream("all");
              }}
              className="mt-4 rounded-xl bg-[#111111] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#F5B700] hover:text-[#0A0A0A]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedUniversities.map((uni) => (
              <UniversityCard
                key={uni.slug}
                university={uni}
                onSelectUniversity={onSelectUniversity}
                isUnlocked={isUnlocked}
              />
            ))}
          </div>
        )}

        {/* Centered CTA Button */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/universities"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F5B700] px-7 py-3 text-sm font-extrabold uppercase tracking-wider text-[#0A0A0A] shadow-md transition hover:bg-[#D99B00]"
          >
            <span>Show All {PARTNER_UNIVERSITIES.length} Universities</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
