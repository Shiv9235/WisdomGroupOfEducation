"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG, SITE_LINKS } from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#D99B00]/60 bg-[#111111] pb-24 pt-12 text-slate-200 sm:pt-14 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#FAF7F2] p-0.5 ring-2 ring-[#D99B00]/70">
              <Image
                src="/images/wge-logo-96.webp"
                alt="Wisdom Group Of Education Logo"
                width={48}
                height={48}
                loading="lazy"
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

          {/* NAP */}
          <div className="flex flex-col gap-2.5 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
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
                className="truncate text-xs font-medium text-slate-200 hover:text-[#F5B700] sm:text-sm"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
          </div>
        </div>

        {/* Crawl-friendly Sitelinks Bar matching Google Search Hierarchy */}
        <nav
          aria-label="Wisdom Group of Education Quick Links"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-b border-white/15 py-4 text-sm font-semibold text-slate-200 sm:justify-between"
        >
          <span className="text-sm font-bold uppercase tracking-wider text-[#F5B700]">
            {SITE_CONFIG.brandTitle}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/" className="transition hover:text-[#F5B700]">
              Home
            </Link>
            {SITE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-[#F5B700]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-sm text-slate-300 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandTitle}. All
            rights reserved.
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
