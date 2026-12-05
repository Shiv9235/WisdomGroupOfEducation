"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Search, X } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import FloatingSocialDock from "@/components/FloatingSocialDock";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import Navbar from "@/components/Navbar";
import { MandatoryGateDialog } from "@/components/SubpageGateShell";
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
  const [activeTab, setActiveTab] = useState<CourseFilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [gateContext, setGateContext] = useState<LeadGateContext | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const syncState = () => {
      if (isLeadSubmittedInSession()) {
        setIsUnlocked(true);
      }
      setAuthChecked(true);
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
      setAuthChecked(true);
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

  const handleSelectCourse = useCallback((courseName: string) => {
    if (isLeadSubmittedInSession()) setIsUnlocked(true);
    setGateContext({ kind: "course", courseName });
  }, []);

  const handleOpenCounseling = useCallback(() => {
    if (isLeadSubmittedInSession()) setIsUnlocked(true);
    setGateContext({ kind: "counseling" });
  }, []);

  const handleNavigatePage = useCallback((targetUrl: string) => {
    if (isLeadSubmittedInSession()) setIsUnlocked(true);
    setGateContext({ kind: "navigate", targetUrl });
  }, []);

  const showMandatoryGate = authChecked && !isUnlocked;

  return (
    <>
      <Navbar
        onOpenCounseling={handleOpenCounseling}
        onNavigateCourses={handleNavigatePage}
        isUnlocked={isUnlocked}
      />

      <main className="bg-[#FAF7F2]">
        {/* Directory Header */}
        <section className="border-b-2 border-[#F5B700]/40 bg-[#111111] py-10 text-white sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold text-white transition hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#F5B700]" />
              Back to Home
            </Link>

            <h1 className="mt-4 font-editorial text-2xl font-extrabold leading-tight sm:text-4xl">
              All Registered Regular Courses{" "}
              <span className="text-[#F5B700]">(2026–27)</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Browse every offline, full-time regular degree and diploma offered
              through {SITE_CONFIG.name}. Tap any course to check university
              options, fee structures, and merit scholarships.
            </p>
          </div>
        </section>

        {/* Search & Filter Directory */}
        <section className="py-8 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-4">
              <div className="mx-auto max-w-2xl">
                <label htmlFor="all-courses-search" className="sr-only">
                  Search all registered courses
                </label>
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#475569]" />
                  <input
                    id="all-courses-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search courses (e.g. BBA, B.Tech, BPT, Law, Ph.D)..."
                    className="min-h-[48px] w-full rounded-xl border border-[#E7E0D5] bg-white pl-10 pr-10 text-base text-[#111111] shadow-xs placeholder:text-slate-400 focus:border-[#141414] focus:outline-none focus:ring-2 focus:ring-[#D99B00]/30"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#475569] hover:bg-[#FAF7F2] hover:text-[#0A0A0A]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Filter all registered courses"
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
                      className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold transition sm:min-h-[44px] sm:text-sm ${
                        isActive
                          ? "border-[#111111] bg-[#111111] text-white shadow-sm"
                          : "border-[#E7E0D5] bg-white text-[#111111] hover:border-[#D99B00]"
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
              <div className="mt-6 rounded-2xl border border-[#E7E0D5] bg-white p-8 text-center">
                <p className="font-editorial text-lg font-bold text-[#111111]">
                  No courses matched &ldquo;{searchQuery}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveTab("all");
                  }}
                  className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#111111] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0A0A0A]"
                >
                  Show All Courses
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer
        onSelectCourse={handleSelectCourse}
        onOpenFooterCounseling={handleOpenCounseling}
        onNavigatePage={handleNavigatePage}
        isUnlocked={isUnlocked}
      />

      <MobileStickyBar />

      <FloatingSocialDock />

      {showMandatoryGate && (
        <MandatoryGateDialog
          title="Login / Verify Details to Access Courses"
          description="Enter your details once to unlock our complete regular courses directory, university options, and scholarship eligibility."
          submitLabel="Verify & Access Courses"
          onUnlocked={() => setIsUnlocked(true)}
        />
      )}

      <LeadGateModal
        gateContext={gateContext}
        isUnlocked={isUnlocked}
        onClose={() => setGateContext(null)}
      />

      <ScholarshipPopup hasOtherModalOpen={Boolean(gateContext) || showMandatoryGate} />
    </>
  );
}
