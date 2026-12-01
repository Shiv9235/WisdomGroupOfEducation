"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

interface NavbarProps {
  onOpenCounseling: () => void;
}

const NAV_LINKS = [
  { href: "#how-we-work", label: "How We Work" },
  { href: "#services", label: "Services" },
  { href: "#courses", label: "27 Courses" },
  { href: "#referral", label: "Refer & Earn" },
  { href: "#office", label: "Jagatpura Office" },
];

export default function Navbar({ onOpenCounseling }: NavbarProps) {
  return (
    <div className="sticky top-0 z-40">
      {/* Top Announcement Strip */}
      <div className="border-b border-[#D99B00]/50 bg-[#091332] px-4 py-2 text-center text-[11px] font-semibold tracking-wide text-slate-100 sm:text-xs">
        <span className="text-[#F5B700]">●</span> {SITE_CONFIG.topAnnouncement}
      </div>

      {/* Sticky White/Ivory Frosted Navbar */}
      <header className="border-b border-[#E7E0D5] bg-[#FAF7F2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <a
            href="#"
            className="flex min-h-[44px] items-center gap-3 focus:outline-none"
          >
            <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#FAF7F2] shadow-sm ring-1 ring-[#D99B00]/50 sm:h-12 sm:w-12">
              <Image
                src="/images/wge-logo.png"
                alt="Wisdom Group of Education Logo"
                width={48}
                height={48}
                priority
                className="h-full w-full scale-105 object-cover"
              />
            </span>
            <span className="flex flex-col">
              <span className="font-editorial text-sm font-extrabold tracking-tight text-[#0F172A] sm:text-base">
                {SITE_CONFIG.brandTitle}
              </span>
              <span className="hidden text-[11px] font-medium text-[#475569] sm:block">
                &ldquo;{SITE_CONFIG.tagline}&rdquo;
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-[#0F172A]/85 transition hover:text-[#0F1E4A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={SITE_CONFIG.phoneHref}
              className="tabular-nums hidden min-h-[44px] items-center gap-1.5 rounded-full border border-[#0F1E4A]/25 bg-white px-3.5 py-2 text-sm font-bold text-[#0F1E4A] transition hover:border-[#0F1E4A] hover:bg-white sm:inline-flex"
            >
              <Phone className="h-4 w-4 text-[#D99B00]" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={onOpenCounseling}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#F5B700] px-4 py-2 text-sm font-bold text-[#091332] shadow-xs transition hover:bg-[#D99B00]"
            >
              Free Counseling
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
