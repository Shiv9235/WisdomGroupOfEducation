"use client";

import { ArrowRight } from "lucide-react";
import { CourseLevel, RegularCourse } from "@/data/courses";

const LEVEL_STYLES: Record<CourseLevel, string> = {
  UG: "bg-[#0D1F4F]/10 text-[#0D1F4F]",
  PG: "bg-[#F5B700]/20 text-[#091332]",
  Diploma: "bg-emerald-50 text-emerald-900",
  Doctoral: "bg-[#C8102E]/10 text-[#C8102E]",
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
    <article
      onClick={() => onSelect(course.name)}
      className="royal-card group flex cursor-pointer flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#D99B00]"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-editorial text-xl font-bold text-[#0F172A]">
            {course.name}
          </h3>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${LEVEL_STYLES[course.level]}`}
          >
            {course.level}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm font-medium leading-snug text-[#475569]">
          {course.fullTitle}
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(course.name);
        }}
        className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0D1F4F] px-4 py-2.5 text-sm font-bold text-white transition group-hover:bg-[#F5B700] group-hover:text-[#091332]"
      >
        <span>
          {isUnlocked ? "View Unlocked Details" : "Check Fees & Scholarship"}
        </span>
        <ArrowRight className="h-4 w-4 shrink-0" />
      </button>
    </article>
  );
}
