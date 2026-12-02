"use client";

import { ArrowRight, GraduationCap } from "lucide-react";
import { CourseLevel, RegularCourse } from "@/data/courses";

const LEVEL_STYLES: Record<CourseLevel, string> = {
  UG: "bg-[#0F1E4A]/10 text-[#0F1E4A] ring-[#0F1E4A]/20",
  PG: "bg-[#F5B700]/20 text-[#091332] ring-[#D99B00]/35",
  Diploma: "bg-emerald-50 text-emerald-900 ring-emerald-200",
  Doctoral: "bg-[#C8102E]/10 text-[#C8102E] ring-[#C8102E]/25",
};

interface CourseCardProps {
  course: RegularCourse;
  isUnlocked?: boolean;
  onSelect: (courseName: string) => void;
}

export default function CourseCard({
  course,
  isUnlocked = false,
  onSelect,
}: CourseCardProps) {
  return (
    <article className="royal-card group flex flex-col justify-between rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-[#D99B00] sm:p-5">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="rounded-md bg-[#FAF7F2] px-2 py-0.5 text-[11px] font-bold text-[#0F1E4A] ring-1 ring-[#E7E0D5]">
            {course.category}
          </span>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ring-1 ${LEVEL_STYLES[course.level]}`}
          >
            {course.level}
          </span>
        </div>

        <h4 className="mt-3 font-editorial text-lg font-extrabold text-[#0F172A] sm:text-xl">
          {course.name}
        </h4>
        <p className="mt-0.5 text-xs font-semibold text-[#475569] sm:text-sm">
          {course.fullTitle}
        </p>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#475569]">
          <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#D99B00]" />
          <span>{course.duration}</span>
        </p>
      </div>

      <button
        type="button"
        onClick={() => onSelect(course.name)}
        className="mt-4 inline-flex min-h-[42px] w-full items-center justify-between rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] px-3.5 py-2 text-xs font-bold text-[#0F1E4A] transition group-hover:border-[#F5B700] group-hover:bg-[#F5B700] group-hover:text-[#091332] sm:mt-5 sm:min-h-[44px] sm:text-sm"
      >
        <span>
          {isUnlocked
            ? "View Unlocked Details"
            : "Check Fees & Scholarship"}
        </span>
        <ArrowRight className="h-4 w-4 shrink-0" />
      </button>
    </article>
  );
}
