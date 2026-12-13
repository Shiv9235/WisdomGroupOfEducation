"use client";

import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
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
  isUnlocked = false,
}: CourseExplorerProps) {
  return (
    <section
      id="courses"
      className="scroll-mt-20 border-b border-[#E5E9F0] bg-[#F7F8FA] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#E3F7EA] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1A8C4D]">
              UG, PG, Diploma &amp; Ph.D.
            </span>
            <h2 className="mt-2 font-editorial text-2xl font-extrabold tracking-[-0.02em] text-[#182845] sm:text-3xl">
              Explore Regular Courses
            </h2>
            <p className="mt-1.5 text-sm text-[#526179] sm:text-base">
              Popular full-time degree programs with free university comparison &amp; scholarship checks.
            </p>
          </div>
        </div>

        {/* Clean Featured Courses List (G-UniBridge Program Card Styling) */}
        <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_COURSES.map((course) => (
            <li key={course.name}>
              <button
                type="button"
                onClick={() => onSelectCourse(course.name)}
                className="group flex w-full items-center justify-between gap-3 rounded-[14px] border border-[#E5E9F0] bg-white px-4 py-3.5 text-left shadow-[0_2px_10px_rgba(20,30,60,0.04)] transition hover:-translate-y-0.5 hover:border-[#2F3E67] hover:shadow-[0_10px_24px_rgba(20,30,60,0.08)]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF3D3] text-[#B87305]">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <span className="font-editorial text-base font-extrabold text-[#182845]">
                      {course.name}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-sm text-[#526179]">
                    {course.fullTitle}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#2F3E67] transition group-hover:translate-x-1 group-hover:text-[#B87305]" />
              </button>
            </li>
          ))}
        </ul>

        {/* Explore All Courses CTA (Lead-gated until unlocked) */}
        <div className="mt-8 flex justify-center">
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
