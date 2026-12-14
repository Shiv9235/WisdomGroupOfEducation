"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import { COURSES } from "@/data/courses";

interface CourseExplorerProps {
  onSelectCourse: (courseName: string) => void;
  onExploreAllCourses?: (targetUrl: string) => void;
  isUnlocked?: boolean;
}

const FEATURED_COURSE_NAMES = [
  "BBA",
  "MBA",
  "B.PHARMACY",
  "BPT",
  "BCA",
  "MCA",
  "B.TECH",
  "BA+LLB",
];

const FEATURED_COURSES = FEATURED_COURSE_NAMES.map((name) =>
  COURSES.find((c) => c.name === name)
).filter((c): c is (typeof COURSES)[number] => Boolean(c));

export default function CourseExplorer({
  onSelectCourse,
  onExploreAllCourses,
  isUnlocked = true,
}: CourseExplorerProps) {
  return (
    <section
      id="courses"
      className="scroll-mt-20 border-b border-[#E5E9F0] bg-[#F7F8FA] py-6 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#E3F7EA] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1A8C4D]">
              UG, PG, Diploma &amp; Ph.D.
            </span>
            <h2 className="mt-2 font-editorial text-2xl font-extrabold tracking-[-0.02em] text-[#182845] sm:text-3xl">
              Explore Regular Courses
            </h2>
            <p className="mt-1 text-sm text-[#526179] sm:text-base">
              Popular full-time degree programs with duration, eligibility, and
              partner university options.
            </p>
          </div>
        </div>

        {/* Mobile Swipeable App Card Deck / Desktop Grid */}
        <p className="mt-4 flex items-center justify-between text-xs font-bold text-[#526179] sm:hidden">
          <span>Popular Programs</span>
          <span className="text-[#B87305]">Swipe cards →</span>
        </p>
        <div className="wge-no-scrollbar -mx-4 mt-2.5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-3 sm:mx-0 sm:mt-5 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {FEATURED_COURSES.map((course) => (
            <div
              key={course.name}
              className="w-[82vw] max-w-[310px] shrink-0 snap-center sm:w-auto sm:max-w-none"
            >
              <CourseCard
                course={course}
                isUnlocked={isUnlocked}
                onSelect={onSelectCourse}
              />
            </div>
          ))}
        </div>

        {/* Explore All Courses CTA (Lead-gated until unlocked) */}
        <div className="mt-6 flex justify-center">
          <Link
            href="/courses"
            onClick={(e) => {
              if (!isUnlocked && onExploreAllCourses) {
                e.preventDefault();
                onExploreAllCourses("/courses");
              }
            }}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#F4B52D] px-8 py-3 text-sm font-extrabold text-[#182845] shadow-xs transition hover:bg-[#f7c04a] hover:shadow-[0_8px_20px_rgba(244,181,45,0.35)] sm:text-base"
          >
            <span>Explore Courses</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
