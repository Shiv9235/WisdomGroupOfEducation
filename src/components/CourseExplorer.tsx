"use client";

import { useState } from "react";
import { ArrowRight, GraduationCap } from "lucide-react";
import {
  COURSE_FILTER_TABS,
  COURSES,
  CourseFilterTab,
  CourseLevel,
  RegularCourse,
} from "@/data/courses";

interface CourseExplorerProps {
  onSelectCourse: (courseName: string) => void;
  isUnlocked?: boolean;
}

const LEVEL_STYLES: Record<CourseLevel, string> = {
  UG: "bg-[#0F1E4A]/10 text-[#0F1E4A] ring-[#0F1E4A]/20",
  PG: "bg-[#F5B700]/20 text-[#091332] ring-[#D99B00]/35",
  Diploma: "bg-emerald-50 text-emerald-900 ring-emerald-200",
  Doctoral: "bg-[#C8102E]/10 text-[#C8102E] ring-[#C8102E]/25",
};

export default function CourseExplorer({
  onSelectCourse,
  isUnlocked = false,
}: CourseExplorerProps) {
  const [activeTab, setActiveTab] = useState<CourseFilterTab>("all");

  const filteredCourses: RegularCourse[] =
    activeTab === "all"
      ? COURSES
      : COURSES.filter((course) => course.streamGroup === activeTab);

  return (
    <section
      id="courses"
      className="scroll-mt-24 bg-[#FAF7F2] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#C8102E] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
            2026–27 Academic Session
          </span>
          <h2 className="mt-3 font-editorial text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            27 Regular &amp; Offline Degree Courses Open for Admission
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
            Filter by discipline across Management, IT, Engineering, Pharmacy,
            Physiotherapy, Paramedical, Law, Science, Arts &amp; Ph.D. Tap any
            course to check university fees and merit scholarships.
          </p>
        </div>

        {/* Semantic Stream Directory (SEO H3 Hierarchy) */}
        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-[#E7E0D5] bg-white px-4 py-3">
            <h3 className="font-editorial text-sm font-bold text-[#0F172A]">
              Management, Commerce &amp; IT Programs (BBA, MBA, B.COM, M.COM,
              BCA, MCA, PGDCA)
            </h3>
          </div>
          <div className="rounded-xl border border-[#E7E0D5] bg-white px-4 py-3">
            <h3 className="font-editorial text-sm font-bold text-[#0F172A]">
              Engineering, Design &amp; Science Programs (B.TECH, M.TECH, B.DES,
              M.DES, B.SC, M.SC)
            </h3>
          </div>
          <div className="rounded-xl border border-[#E7E0D5] bg-white px-4 py-3">
            <h3 className="font-editorial text-sm font-bold text-[#0F172A]">
              Law, Pharmacy, Physiotherapy &amp; Paramedical Programs (LLB,
              BA+LLB, LLM, D.PHARMA, B.PHARMACY, BPT, MPT, B.SC. PARAMEDICAL)
            </h3>
          </div>
          <div className="rounded-xl border border-[#E7E0D5] bg-white px-4 py-3">
            <h3 className="font-editorial text-sm font-bold text-[#0F172A]">
              Arts, Journalism, Library Science &amp; Doctoral Programs (B.A.,
              M.A., BJMC, B.LIB, D.LIB., PH.D)
            </h3>
          </div>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter 27 regular courses by stream"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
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
                className={`tabular-nums inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  isActive
                    ? "border-[#0F1E4A] bg-[#0F1E4A] text-white shadow-sm"
                    : "border-[#E7E0D5] bg-white text-[#0F172A] hover:border-[#D99B00]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-extrabold ${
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

        {/* Course Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <article
              key={course.name}
              className="royal-card group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#D99B00]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-md bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#0F1E4A] ring-1 ring-[#E7E0D5]">
                    {course.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ring-1 ${LEVEL_STYLES[course.level]}`}
                  >
                    {course.level}
                  </span>
                </div>

                <h4 className="mt-3.5 font-editorial text-xl font-extrabold text-[#0F172A]">
                  {course.name}
                </h4>
                <p className="mt-0.5 text-sm font-semibold text-[#475569]">
                  {course.fullTitle}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#D99B00]" />
                  <span>{course.duration}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCourse(course.name)}
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] px-4 py-2.5 text-sm font-bold text-[#0F1E4A] transition group-hover:border-[#F5B700] group-hover:bg-[#F5B700] group-hover:text-[#091332]"
              >
                <span>
                  {isUnlocked
                    ? "View Unlocked Eligibility & Fees"
                    : "Check Fees & Scholarship"}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
