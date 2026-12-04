"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG, SITE_LINKS } from "@/data/siteConfig";

interface FooterProps {
  onSelectCourse: (courseName: string) => void;
  onOpenFooterCounseling: () => void;
  onNavigatePage?: (targetUrl: string) => void;
  isUnlocked?: boolean;
}

const UG_JUMP_LINKS = [
  "BBA",
  "BCA",
  "B.TECH",
  "B.PHARMACY",
  "BPT",
  "BA+LLB",
  "B.DES",
  "B.SC. PARAMEDICAL",
];

const PG_JUMP_LINKS = [
  "MBA",
  "MCA",
  "M.TECH",
  "M.COM",
  "LLM",
  "MPT",
  "PGDCA",
  "PH.D",
];

export default function Footer({
  onSelectCourse,
  onOpenFooterCounseling,
  onNavigatePage,
  isUnlocked = false,
}: FooterProps) {
  const whatsappFooterUrl = buildWhatsAppUrl(
    "Hello WGE Counselor, I am visiting wisdomjaipur.com and need 2026-27 regular admission guidance."
  );

  function handleSitelinkClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (!isUnlocked && onNavigatePage) {
      e.preventDefault();
      onNavigatePage(href);
    }
  }

  return (
    <footer className="border-t-2 border-[#D99B00]/60 bg-[#0D1F4F] pb-20 pt-12 text-slate-200 sm:pt-14 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & NAP */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#FAF7F2] p-0.5 ring-2 ring-[#D99B00]/70">
                <Image
                  src="/images/wge-logo.png"
                  alt="Wisdom Group of Education Logo"
                  width={48}
                  height={48}
                  className="h-full w-full scale-105 rounded-full object-cover"
                />
              </span>
              <div>
                <p className="font-editorial text-base font-bold text-white">
                  {SITE_CONFIG.brandTitle}
                </p>
                <p className="text-xs italic text-[#F5B700]">
                  &ldquo;{SITE_CONFIG.tagline}&rdquo;
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-sm">
              <p className="flex items-start gap-2 text-slate-200">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B700]" />
                <span>{SITE_CONFIG.addressWithPin}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#F5B700]" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="tabular-nums font-semibold text-white hover:text-[#F5B700]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#F5B700]" />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="truncate text-xs font-medium text-slate-200 hover:text-[#F5B700]"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: UG & Professional Jump Links */}
          <div>
            <h3 className="font-editorial text-sm font-bold uppercase tracking-wider text-[#F5B700]">
              UG &amp; Professional Courses
            </h3>
            <ul className="mt-4 grid grid-cols-4 gap-1.5 text-xs sm:grid-cols-2 sm:gap-2 sm:text-sm">
              {UG_JUMP_LINKS.map((course) => (
                <li key={course}>
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="min-h-[36px] text-left font-medium text-slate-200 transition hover:text-[#F5B700]"
                  >
                    {course}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: PG, Diploma & Ph.D Jump Links */}
          <div>
            <h3 className="font-editorial text-sm font-bold uppercase tracking-wider text-[#F5B700]">
              PG, Diploma &amp; Ph.D
            </h3>
            <ul className="mt-4 grid grid-cols-4 gap-1.5 text-xs sm:grid-cols-2 sm:gap-2 sm:text-sm">
              {PG_JUMP_LINKS.map((course) => (
                <li key={course}>
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="min-h-[36px] text-left font-medium text-slate-200 transition hover:text-[#F5B700]"
                  >
                    {course}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Actions */}
          <div className="space-y-3">
            <h3 className="font-editorial text-sm font-bold uppercase tracking-wider text-[#F5B700]">
              Quick Actions
            </h3>
            <button
              type="button"
              onClick={onOpenFooterCounseling}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#F5B700] px-4 py-2.5 text-sm font-bold text-[#091332] transition hover:bg-[#D99B00]"
            >
              Book Free Counseling
            </button>

            <Link
              href="/#referral"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
            >
              Refer &amp; Earn Incentives
            </Link>

            <a
              href={whatsappFooterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Counselor
            </a>
          </div>
        </div>

        {/* Crawl-friendly Sitelinks Bar matching Google Search Hierarchy */}
        <nav
          aria-label="Wisdom Group of Education Quick Links"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-b border-white/15 py-4 text-xs font-semibold text-slate-200 sm:justify-between"
        >
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5B700]">
            Wisdom Jaipur • Wisdom Education
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/" className="transition hover:text-[#F5B700]">
              Home
            </Link>
            {SITE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleSitelinkClick(e, item.href)}
                className="transition hover:text-[#F5B700]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-xs text-slate-300 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#F5B700] hover:underline"
          >
            Instagram: @wisdomgroupofeducation1
          </a>
        </div>
      </div>
    </footer>
  );
}
