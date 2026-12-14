"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Clock, GraduationCap } from "lucide-react";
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
  isUnlocked = true,
  onSelect,
}: CourseCardProps) {
  return (
    <article
      onClick={() => onSelect(course.name)}
      className="group flex cursor-pointer flex-col justify-between rounded-[18px] border-2 border-[#E5E9F0] bg-white p-6 shadow-[0_2px_10px_rgba(20,30,60,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F4B52D] hover:shadow-[0_18px_40px_rgba(244,181,45,0.2)]"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-editorial text-xl font-extrabold text-[#182845] transition-colors group-hover:text-[#B87305]">
            {course.name}
          </h3>
          <span
            className={`shrink-0 rounded-full px-3 py-0.5 text-[11px] font-bold ${LEVEL_STYLES[course.level]}`}
          >
            {course.level}
          </span>
        </div>

        <p className="mt-1.5 text-sm font-bold leading-snug text-[#1C2747]">
          {course.fullTitle}
        </p>

        {/* Course Key Details: Duration, Category & Eligibility */}
        <div className="mt-3.5 space-y-2.5 border-t border-[#E5E9F0] pt-3.5 text-xs text-[#526179]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-semibold text-[#182845]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#B87305]" />
              <span>{course.duration}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#2F3E67]" />
              <span>{course.category}</span>
            </span>
          </div>

          <p className="inline-flex items-start gap-1.5 text-xs font-medium text-[#182845]">
            <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B87305]" />
            <span>
              <strong className="font-bold">Eligibility:</strong>{" "}
              {course.eligibility}
            </span>
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(course.name);
          }}
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-[#2F3E67] px-4 py-2 text-xs font-bold text-white transition group-hover:bg-[#F4B52D] group-hover:text-[#182845]"
        >
          <span>{isUnlocked ? "Know More" : "Check Fees & Scholarship"}</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
        </button>

        <Link
          href="/universities"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border-2 border-[#E5E9F0] bg-[#F7F8FA] px-4 py-2 text-xs font-bold text-[#182845] transition hover:border-[#F4B52D] hover:bg-[#FFF3D3] hover:text-[#182845]"
        >
          <span>Explore Universities</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#B87305]" />
        </Link>
      </div>
    </article>
  );
}
