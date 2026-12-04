"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

interface NavbarProps {
  onOpenCounseling: () => void;
  onNavigateCourses?: (targetUrl: string) => void;
  isUnlocked?: boolean;
}

const TICKER_ITEMS = [
  "ADMISSION OPEN 2026–27 • India's Best Private Universities",
  "Admissions in Rajasthan & India • UG, PG, Diploma & Ph.D",
  "100% Free 1-on-1 Career & Scholarship Counseling at R-Tech Mall, Jagatpura",
  "Refer Students & Earn Attractive Incentives • Call +91 9119141611",
];

export default function Navbar({
  onOpenCounseling,
  onNavigateCourses,
  isUnlocked = false,
}: NavbarProps) {
  const tickerLoop = [...TICKER_ITEMS, ...TICKER_ITEMS];

  function handleCoursesClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!isUnlocked && onNavigateCourses) {
      e.preventDefault();
      onNavigateCourses("/courses");
    }
  }

  return (
    <header className="sticky top-0 z-40 shadow-md">
      {/* Tier 1: Top Address & Phone Strip */}
      <div className="border-b border-white/10 bg-[#081438] px-3 py-1 text-xs text-slate-200 sm:px-6 sm:py-1.5 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="hidden items-center gap-1 rounded-md bg-[#F5B700] px-2 py-0.5 text-xs font-extrabold uppercase tracking-wide text-[#091332] sm:inline-flex">
              ADMISSIONS 2026–27
            </span>
            <span className="inline-flex items-center gap-1 truncate text-xs font-medium text-slate-200 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F5B700]" />
              <span className="hidden sm:inline">{SITE_CONFIG.address}</span>
              <span className="truncate sm:hidden">R-Tech Mall, Jagatpura</span>
            </span>
          </div>

          <a
            href={SITE_CONFIG.phoneHref}
            className="tabular-nums inline-flex shrink-0 items-center gap-1 text-xs font-bold text-white transition hover:text-[#F5B700] sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 text-[#F5B700]" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Tier 2: Main Deep Navy Navbar */}
      <div className="bg-[#0D1F4F] px-3 py-2 sm:px-6 sm:py-3.5 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 focus:outline-none sm:min-h-[48px] sm:gap-3"
          >
            <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-[#FAF7F2] shadow-sm ring-2 ring-[#F5B700]/70 sm:h-12 sm:w-12">
              <Image
                src="/images/wge-logo.png"
                alt="Wisdom Group of Education Logo"
                width={48}
                height={48}
                priority
                className="h-full w-full scale-105 object-cover"
              />
            </span>
            <span className="truncate font-editorial text-sm font-extrabold leading-tight tracking-tight text-white sm:text-xl lg:text-2xl">
              {SITE_CONFIG.brandTitle}
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <Link
              href="/"
              className="text-sm font-semibold text-[#F5B700] transition hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/courses"
              onClick={handleCoursesClick}
              className="text-sm font-semibold text-slate-100 transition hover:text-[#F5B700]"
            >
              Courses
            </Link>
            <Link
              href="/#referral"
              className="text-sm font-semibold text-slate-100 transition hover:text-[#F5B700]"
            >
              Refer &amp; Earn
            </Link>
          </nav>

          <button
            type="button"
            onClick={onOpenCounseling}
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#F5B700] px-3 py-1.5 text-xs font-extrabold text-[#091332] shadow-sm transition hover:bg-[#D99B00] sm:min-h-[44px] sm:px-5 sm:text-sm"
          >
            Free Counselling
          </button>
        </div>
      </div>

      {/* Tier 3: Gold Announcement Marquee Strip */}
      <div className="overflow-hidden border-t border-[#D99B00]/40 bg-[#F5B700] py-1 text-xs font-bold text-[#091332] select-none sm:py-2 sm:text-sm">
        <div className="animate-marquee hover:[animation-play-state:paused]">
          {tickerLoop.map((item, idx) => (
            <span
              key={idx}
              className="inline-flex shrink-0 items-center gap-6 whitespace-nowrap px-4"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#091332]/50">
                •
              </span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
