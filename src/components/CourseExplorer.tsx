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
  "BCA",
  "B.TECH",
  "MBA",
  "B.PHARMACY",
  "BPT",
  "BA+LLB",
  "MCA",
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
      className="scroll-mt-20 bg-[#FAF7F2] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-editorial text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              Explore Regular Courses
            </h2>
            <p className="mt-1.5 text-sm text-[#475569] sm:text-base">
              Popular full-time degree programs with free university comparison &amp; scholarship checks.
            </p>
          </div>
        </div>

        {/* Clean Featured Courses List (Instead of Search Bar & Course Cards) */}
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_COURSES.map((course) => (
            <li key={course.name}>
              <button
                type="button"
                onClick={() => onSelectCourse(course.name)}
                className="royal-card group flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left transition hover:-translate-y-0.5 hover:border-[#D99B00]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 shrink-0 text-[#D99B00]" />
                    <span className="font-editorial text-base font-bold text-[#0D1F4F]">
                      {course.name}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-sm text-[#475569]">
                    {course.fullTitle}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#0D1F4F] transition group-hover:translate-x-0.5 group-hover:text-[#D99B00]" />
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
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F5B700] px-7 py-3 text-sm font-extrabold text-[#091332] shadow-xs transition hover:bg-[#D99B00] sm:text-base"
          >
            <span>Explore Courses</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
