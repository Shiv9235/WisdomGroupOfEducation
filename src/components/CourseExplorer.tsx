"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import {
  COURSE_FILTER_TABS,
  COURSES,
  CourseFilterTab,
} from "@/data/courses";

interface CourseExplorerProps {
  onSelectCourse: (courseName: string) => void;
  isUnlocked?: boolean;
}

const PREVIEW_LIMIT = 4;

export default function CourseExplorer({
  onSelectCourse,
  isUnlocked = false,
}: CourseExplorerProps) {
  const [activeTab, setActiveTab] = useState<CourseFilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesTab =
        activeTab === "all" || course.streamGroup === activeTab;
      if (!matchesTab) return false;
      if (!q) return true;
      return (
        course.name.toLowerCase().includes(q) ||
        course.fullTitle.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.level.toLowerCase().includes(q)
      );
    });
  }, [activeTab, searchQuery]);

  const visibleCourses = filteredCourses.slice(0, PREVIEW_LIMIT);
  const exploreHref = searchQuery.trim()
    ? `/courses?q=${encodeURIComponent(searchQuery.trim())}`
    : "/courses";

  return (
    <section
      id="courses"
      className="scroll-mt-24 bg-[#FAF7F2] py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#C8102E] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
            2026–27 Academic Session
          </span>
          <h2 className="mt-2.5 font-editorial text-2xl font-extrabold tracking-tight text-[#0F172A] sm:mt-3 sm:text-4xl">
            27 Regular &amp; Offline Degree Courses Open for Admission
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
            Search any regular degree below or explore all 27 registered courses
            to check university fees and merit scholarships.
          </p>
        </div>

        {/* Semantic Stream Directory (SEO H3 Hierarchy — compact on mobile) */}
        <div className="mt-5 grid grid-cols-1 gap-2 sm:mt-8 sm:grid-cols-2 sm:gap-3">
          <div className="rounded-xl border border-[#E7E0D5] bg-white px-3.5 py-2 sm:px-4 sm:py-3">
            <h3 className="font-editorial text-xs font-bold text-[#0F172A] sm:text-sm">
              Management, Commerce &amp; IT Programs (BBA, MBA, B.COM, M.COM,
              BCA, MCA, PGDCA)
            </h3>
          </div>
          <div className="rounded-xl border border-[#E7E0D5] bg-white px-3.5 py-2 sm:px-4 sm:py-3">
            <h3 className="font-editorial text-xs font-bold text-[#0F172A] sm:text-sm">
              Engineering, Design &amp; Science Programs (B.TECH, M.TECH, B.DES,
              M.DES, B.SC, M.SC)
            </h3>
          </div>
          <div className="rounded-xl border border-[#E7E0D5] bg-white px-3.5 py-2 sm:px-4 sm:py-3">
            <h3 className="font-editorial text-xs font-bold text-[#0F172A] sm:text-sm">
              Law, Pharmacy, Physiotherapy &amp; Paramedical Programs (LLB,
              BA+LLB, LLM, D.PHARMA, B.PHARMACY, BPT, MPT, B.SC. PARAMEDICAL)
            </h3>
          </div>
          <div className="rounded-xl border border-[#E7E0D5] bg-white px-3.5 py-2 sm:px-4 sm:py-3">
            <h3 className="font-editorial text-xs font-bold text-[#0F172A] sm:text-sm">
              Arts, Journalism, Library Science &amp; Doctoral Programs (B.A.,
              M.A., BJMC, B.LIB, D.LIB., PH.D)
            </h3>
          </div>
        </div>

        {/* Search Bar + Filter Tabs */}
        <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
          <div className="mx-auto max-w-xl">
            <label htmlFor="home-course-search" className="sr-only">
              Search regular courses
            </label>
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#475569]" />
              <input
                id="home-course-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search course (e.g. BBA, B.Tech, Law, Pharmacy, MBA)..."
                className="min-h-[46px] w-full rounded-xl border border-[#E7E0D5] bg-white pl-10 pr-10 text-base text-[#0F172A] shadow-xs placeholder:text-slate-400 focus:border-[#0F1E4A] focus:outline-none focus:ring-2 focus:ring-[#D99B00]/30"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear course search"
                  className="absolute right-2 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#475569] hover:bg-[#FAF7F2] hover:text-[#091332]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter regular courses by stream"
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
          >
            {COURSE_FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`tabular-nums inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition sm:min-h-[44px] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm ${
                    isActive
                      ? "border-[#0F1E4A] bg-[#0F1E4A] text-white shadow-sm"
                      : "border-[#E7E0D5] bg-white text-[#0F172A] hover:border-[#D99B00]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold sm:text-xs ${
                      isActive
                        ? "bg-[#F5B700] text-[#091332]"
                        : "bg-[#FAF7F2] text-[#0F1E4A] ring-1 ring-[#E7E0D5]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Course Cards Preview */}
        {visibleCourses.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {visibleCourses.map((course) => (
              <CourseCard
                key={course.name}
                course={course}
                isUnlocked={isUnlocked}
                onSelect={onSelectCourse}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-[#E7E0D5] bg-white p-6 text-center">
            <p className="font-editorial text-lg font-bold text-[#0F172A]">
              No matching courses found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[#475569]">
              Reset your search or browse all 27 registered regular courses.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveTab("all");
              }}
              className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#0F1E4A] px-4 py-2 text-sm font-bold text-white hover:bg-[#091332]"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Explore All 27 Courses CTA */}
        <div className="mt-6 flex flex-col items-center justify-center gap-2 text-center sm:mt-8">
          <p className="tabular-nums text-xs font-semibold text-[#475569]">
            Showing {visibleCourses.length} of {filteredCourses.length}{" "}
            {activeTab === "all" && !searchQuery
              ? "registered courses"
              : "matching courses"}
          </p>
          <Link
            href={exploreHref}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5B700] px-6 py-3 text-sm font-extrabold text-[#091332] shadow-sm transition hover:bg-[#D99B00] sm:w-auto sm:text-base"
          >
            <span>Explore All 27 Registered Courses</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
