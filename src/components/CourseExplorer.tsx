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
  onExploreAllCourses?: (targetUrl: string) => void;
  isUnlocked?: boolean;
}

const PREVIEW_LIMIT = 4;

export default function CourseExplorer({
  onSelectCourse,
  onExploreAllCourses,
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
      className="scroll-mt-20 bg-[#FAF7F2] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-editorial text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Explore Regular Courses
          </h2>

          <div className="w-full sm:max-w-xs">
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
                placeholder="Search BBA, B.Tech, Law, MBA..."
                className="min-h-[44px] w-full rounded-xl border border-[#E7E0D5] bg-white pl-10 pr-9 text-sm text-[#0F172A] shadow-xs placeholder:text-slate-400 focus:border-[#0F1E4A] focus:outline-none focus:ring-2 focus:ring-[#D99B00]/30"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear course search"
                  className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#475569] hover:bg-[#FAF7F2]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Clean Stream Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter regular courses by stream"
          className="mt-5 flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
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
                className={`inline-flex min-h-[40px] shrink-0 items-center rounded-full border px-4 py-1.5 text-xs font-bold transition sm:text-sm ${
                  isActive
                    ? "border-[#0F1E4A] bg-[#0F1E4A] text-white shadow-xs"
                    : "border-[#E7E0D5] bg-white text-[#0F172A] hover:border-[#D99B00]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 4 Course Cards Preview */}
        {visibleCourses.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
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
          <div className="mt-8 rounded-2xl border border-[#E7E0D5] bg-white p-8 text-center">
            <p className="font-editorial text-lg font-bold text-[#0F172A]">
              No matching courses found for &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveTab("all");
              }}
              className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#0F1E4A] px-5 py-2 text-sm font-bold text-white hover:bg-[#091332]"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Explore All Courses CTA (Lead-gated until unlocked) */}
        <div className="mt-8 flex justify-center">
          <Link
            href={exploreHref}
            onClick={(e) => {
              if (!isUnlocked && onExploreAllCourses) {
                e.preventDefault();
                onExploreAllCourses(exploreHref);
              }
            }}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F5B700] px-6 py-3 text-sm font-bold text-[#091332] shadow-xs transition hover:bg-[#D99B00]"
          >
            <span>Explore All Courses</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
