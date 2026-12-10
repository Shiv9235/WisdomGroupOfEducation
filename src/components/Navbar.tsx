"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { SITE_CONFIG, SITE_LINKS } from "@/data/siteConfig";

interface NavbarProps {
  onOpenCounseling: () => void;
}

const TICKER_ITEMS = [
  "ADMISSION OPEN 2027–28 • India's Best Private Universities",
  "Admissions in Rajasthan & India • UG, PG, Diploma & Ph.D",
  "100% Free 1-on-1 Career & Scholarship Counseling at R-Tech Mall, Jagatpura",
  "Refer Students & Earn Attractive Incentives • Call +91 9119141611",
];

export default function Navbar({ onOpenCounseling }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const tickerLoop = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <header className="sticky top-0 z-40 w-full shadow-md">
      {/* Tier 1: Top Address & Phone Strip */}
      <div className="border-b border-white/10 bg-[#09090B] px-3 py-2 text-xs text-slate-200 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span className="hidden items-center gap-1 rounded-md bg-[#F5B700] px-2 py-0.5 text-xs font-extrabold uppercase tracking-wide text-[#0A0A0A] md:inline-flex">
              ADMISSIONS 2027–28
            </span>
            <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-medium text-slate-200">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F5B700]" />
              <span className="truncate">
                BK 29-30, 3rd Floor, R-Tech Mall, Jagatpura
              </span>
            </span>
          </div>

          <a
            href={SITE_CONFIG.phoneHref}
            className="tabular-nums inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-white transition hover:text-[#F5B700] sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 text-[#F5B700]" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Tier 2: Main Jet-Black Navbar */}
      <div className="bg-[#111111] px-4 py-2.5 sm:px-6 sm:py-3.5 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 focus:outline-none sm:min-h-[48px] sm:gap-3"
          >
            <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#FAF7F2] shadow-sm ring-2 ring-[#F5B700]/70 sm:h-12 sm:w-12">
              <Image
                src="/images/wge-logo-96.webp"
                alt="Wisdom Group Of Education Logo"
                width={48}
                height={48}
                loading="eager"
                decoding="async"
                className="h-full w-full scale-105 object-cover"
              />
            </span>
            <span className="truncate font-editorial text-base font-extrabold leading-tight tracking-tight text-white sm:text-xl lg:text-2xl">
              {SITE_CONFIG.brandTitle}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {SITE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm font-semibold text-slate-100 transition hover:text-[#F5B700]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenCounseling}
              className="hidden min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#F5B700] px-4 py-2 text-sm font-extrabold text-[#0A0A0A] shadow-sm transition hover:bg-[#D99B00] sm:inline-flex"
            >
              Free Counselling
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-[#F5B700] hover:text-[#F5B700] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Slide-Down Mobile & Tablet Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`overflow-hidden border-t border-white/10 bg-[#111111] text-white transition-all duration-300 ease-out lg:hidden ${
          mobileMenuOpen ? "max-h-[540px] opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6"
        >
          {SITE_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-white/10 py-3.5 text-base font-semibold text-slate-100 transition hover:text-[#F5B700] last:border-b-0"
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCounseling();
              }}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#F5B800] px-4 py-2.5 text-base font-extrabold text-[#111111] shadow-sm transition hover:bg-[#D99B00]"
            >
              Free Counselling
            </button>

            <a
              href={SITE_CONFIG.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="tabular-nums inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-base font-bold text-white transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-[#F5B700]" />
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>

      {/* Tier 3: Gold Announcement Marquee Strip */}
      <div className="w-full overflow-hidden border-t border-[#D99B00]/40 bg-[#F5B700] py-1.5 text-xs font-bold text-[#0A0A0A] select-none sm:py-2 sm:text-sm">
        <div className="animate-marquee hover:[animation-play-state:paused]">
          {tickerLoop.map((item, idx) => (
            <span
              key={idx}
              className="inline-flex shrink-0 items-center gap-6 whitespace-nowrap px-4"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#0A0A0A]/50">
                •
              </span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
