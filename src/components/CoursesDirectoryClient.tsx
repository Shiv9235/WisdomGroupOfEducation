"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Search, X } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import FloatingSocialDock from "@/components/FloatingSocialDock";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import LeadGateModal, {
  LeadGateContext,
} from "@/components/modals/LeadGateModal";
import ScholarshipPopup from "@/components/modals/ScholarshipPopup";
import {
  COURSE_FILTER_TABS,
  COURSES,
  CourseFilterTab,
} from "@/data/courses";
import { SITE_CONFIG } from "@/data/siteConfig";
import {
  isLeadSubmittedInSession,
  LEAD_SUBMITTED_EVENT,
} from "@/lib/leadWebhook";

export default function CoursesDirectoryClient() {
  const [activeTab, setActiveTab] = useState<CourseFilterTab>(
    "management-commerce"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [gateContext, setGateContext] = useState<LeadGateContext | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(true);

  useEffect(() => {
    const syncState = () => {
      if (isLeadSubmittedInSession()) {
        setIsUnlocked(true);
      }
      const initialQ = new URLSearchParams(window.location.search)
        .get("q")
        ?.trim();
      if (initialQ) {
        setSearchQuery(initialQ);
      }
    };

    const rafId = window.requestAnimationFrame(syncState);
    const handleSubmitted = () => {
      setIsUnlocked(true);
    };
    window.addEventListener(LEAD_SUBMITTED_EVENT, handleSubmitted);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener(LEAD_SUBMITTED_EVENT, handleSubmitted);
    };
  }, []);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (q) {
        return (
          course.name.toLowerCase().includes(q) ||
          course.fullTitle.toLowerCase().includes(q) ||
          course.category.toLowerCase().includes(q) ||
          course.overview.toLowerCase().includes(q) ||
          course.level.toLowerCase().includes(q)
        );
      }
      return course.streamGroup === activeTab;
    });
  }, [activeTab, searchQuery]);

  const handleSelectCourse = useCallback((courseName: string) => {
    if (isLeadSubmittedInSession()) setIsUnlocked(true);
    setGateContext({ kind: "course", courseName });
  }, []);

  const handleOpenCounseling = useCallback(() => {
    if (isLeadSubmittedInSession()) setIsUnlocked(true);
    setGateContext({ kind: "counseling" });
  }, []);

  return (
    <>
      <Navbar onOpenCounseling={handleOpenCounseling} />

      <main className="bg-[#F7F8FA]">
        {/* Directory Header */}
        <section className="border-b-2 border-[#F4B52D]/45 bg-[#1C2747] py-5 text-white sm:py-7">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-bold text-white transition hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#F4B52D]" />
              Back to Home
            </Link>

            <h1 className="mt-4 font-editorial text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-4xl">
              All Registered Regular Courses{" "}
              <span className="text-[#F4B52D]">(2027–28)</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#E2EAF8] sm:text-base">
              Browse every offline, full-time regular degree and diploma offered
              through {SITE_CONFIG.name}. Tap any course to check university
              options, fee structures, and merit scholarships.
            </p>
          </div>
        </section>

        {/* Search & Filter Directory */}
        <section className="py-6 sm:py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-5">
              <div className="mx-auto max-w-2xl px-1 py-2 sm:py-3">
                <label htmlFor="all-courses-search" className="sr-only">
                  Search all registered courses
                </label>
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#526179]" />
                  <input
                    id="all-courses-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search courses (e.g. BBA, B.Tech, BPT, Law, Ph.D)..."
                    className="wge-gold-glow min-h-[52px] w-full rounded-full border-2 border-[#E5E9F0] bg-white pl-11 pr-10 text-base text-[#182845] shadow-xs placeholder:text-[#526179]/70 transition hover:border-[#F4B52D] focus:border-[#F4B52D] focus:outline-none focus:ring-2 focus:ring-[#F4B52D]/30"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#526179] hover:bg-[#F7F8FA] hover:text-[#182845]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Filter all registered courses"
                className="wge-no-scrollbar flex w-full items-stretch gap-3 overflow-x-auto overscroll-x-contain py-3 lg:overflow-visible"
              >
                {COURSE_FILTER_TABS.map((tab) => {
                  const isTabSelected =
                    activeTab === tab.id && !searchQuery.trim();
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isTabSelected}
                      onClick={() => {
                        setSearchQuery("");
                        setActiveTab(tab.id);
                      }}
                      style={
                        isTabSelected
                          ? {
                              backgroundColor: "#FFFFFF",
                              color: "#B87305",
                              borderColor: "#F4B52D",
                            }
                          : undefined
                      }
                      className={`inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 px-5 py-2.5 text-sm font-bold transition-all duration-300 hover:-translate-y-1 hover:border-[#F4B52D] hover:shadow-[0_18px_40px_rgba(244,181,45,0.24)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B52D] sm:min-h-[52px] sm:text-[15px] lg:flex-auto ${
                        isTabSelected
                          ? "border-[#F4B52D] bg-white text-[#B87305] ring-2 ring-[#F4B52D]/40 shadow-[0_8px_20px_rgba(244,181,45,0.22)]"
                          : "border-[#E5E9F0] bg-white text-[#182845] hover:bg-[#FFF3D3]/80"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredCourses.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.name}
                    course={course}
                    isUnlocked={isUnlocked}
                    onSelect={handleSelectCourse}
                  />
                ))}
              </div>
            ) : (
              <div className="royal-card mt-6 rounded-[20px] p-8 text-center">
                <p className="font-editorial text-lg font-bold text-[#182845]">
                  No courses matched &ldquo;{searchQuery}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveTab("management-commerce");
                  }}
                  className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#2F3E67] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#26365D]"
                >
                  Reset Search
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      <FloatingSocialDock />

      <LeadGateModal
        gateContext={gateContext}
        isUnlocked={isUnlocked}
        onClose={() => setGateContext(null)}
      />

      <ScholarshipPopup hasOtherModalOpen={Boolean(gateContext)} />
    </>
  );
}
