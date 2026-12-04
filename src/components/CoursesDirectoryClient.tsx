"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Lock, Search, X } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import FloatingSocialDock from "@/components/FloatingSocialDock";
import Footer from "@/components/Footer";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import MobileStickyBar from "@/components/MobileStickyBar";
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

  const showMandatoryGate = authChecked && !isUnlocked;

  return (
    <>
      <Navbar
        onOpenCounseling={handleOpenCounseling}
        isUnlocked={isUnlocked}
      />

      <main className="bg-[#FAF7F2]">
        {/* Directory Header */}
        <section className="border-b-2 border-[#F5B700]/40 bg-[#0D1F4F] py-10 text-white sm:py-14">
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
                    className="min-h-[48px] w-full rounded-xl border border-[#E7E0D5] bg-white pl-10 pr-10 text-base text-[#0F172A] shadow-xs placeholder:text-slate-400 focus:border-[#0F1E4A] focus:outline-none focus:ring-2 focus:ring-[#D99B00]/30"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#475569] hover:bg-[#FAF7F2] hover:text-[#091332]"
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
                          ? "border-[#0D1F4F] bg-[#0D1F4F] text-white shadow-sm"
                          : "border-[#E7E0D5] bg-white text-[#0F172A] hover:border-[#D99B00]"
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
                <p className="font-editorial text-lg font-bold text-[#0F172A]">
                  No courses matched &ldquo;{searchQuery}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveTab("all");
                  }}
                  className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0D1F4F] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#091332]"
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
      />

      <MobileStickyBar />

      <FloatingSocialDock />

      {/* Mandatory Lead-Gate Overlay when visiting /courses directly without verifying */}
      {showMandatoryGate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wge-courses-gate-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081438]/85 p-4 backdrop-blur-md"
        >
          <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E7E0D5] border-t-4 border-t-[#F5B700] bg-white p-5 shadow-2xl sm:p-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B700]/25 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0D1F4F]">
              <Lock className="h-3.5 w-3.5 text-[#D99B00]" />
              STUDENT VERIFICATION REQUIRED
            </span>

            <h2
              id="wge-courses-gate-title"
              className="mt-3 font-editorial text-xl font-bold leading-snug text-[#0F172A]"
            >
              Login / Verify Details to Access Courses
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              Enter your details once to unlock our complete regular courses
              directory, university options, and scholarship eligibility.
            </p>

            <div className="mt-5 border-t border-[#E7E0D5] pt-4">
              <LeadCaptureForm
                leadType="counseling"
                sourceSection="feature_gate_modal"
                compact
                submitLabel="Verify & Access Courses"
                onSubmitted={() => setIsUnlocked(true)}
              />
            </div>

            <div className="mt-4 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D1F4F] underline underline-offset-4 hover:text-[#D99B00]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>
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
