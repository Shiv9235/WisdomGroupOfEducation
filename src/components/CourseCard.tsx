"use client";

import { ArrowRight } from "lucide-react";
import { CourseLevel, RegularCourse } from "@/data/courses";

const LEVEL_STYLES: Record<CourseLevel, string> = {
  UG: "bg-[#FFF3D3] text-[#B87305]",
  PG: "bg-[#F0EDFF] text-[#7350D9]",
  Diploma: "bg-[#E3F7EA] text-[#1A8C4D]",
  Doctoral: "bg-[#1C2747] text-[#F4B52D]",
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
      className="group flex cursor-pointer flex-col justify-between rounded-[18px] border border-[#E5E9F0] bg-white p-6 shadow-[0_2px_10px_rgba(20,30,60,0.05)] transition hover:-translate-y-0.5 hover:border-[#2F3E67] hover:shadow-[0_10px_24px_rgba(20,30,60,0.08)]"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-editorial text-xl font-extrabold text-[#182845]">
            {course.name}
          </h3>
          <span
            className={`shrink-0 rounded-full px-3 py-0.5 text-[11px] font-bold ${LEVEL_STYLES[course.level]}`}
          >
            {course.level}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm font-medium leading-snug text-[#526179]">
          {course.fullTitle}
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(course.name);
        }}
        className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#2F3E67] px-4 py-2.5 text-sm font-bold text-white transition group-hover:bg-[#F4B52D] group-hover:text-[#182845]"
      >
        <span>
          {isUnlocked ? "View Unlocked Details" : "Check Fees & Scholarship"}
        </span>
        <ArrowRight className="h-4 w-4 shrink-0" />
      </button>
    </article>
  );
}
