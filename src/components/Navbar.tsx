"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, MapPin, Menu, Phone, X } from "lucide-react";
import { SITE_CONFIG, SITE_LINKS } from "@/data/siteConfig";

interface NavbarProps {
  onOpenCounseling: () => void;
}

const NAV_LINKS = SITE_LINKS.filter(
  (item) => item.href !== "/services" && item.href !== "/faq"
);

const TICKER_ITEMS = [
  "ADMISSION OPEN 2027–28 • India's Best Private Universities",
  "Admissions in Rajasthan & India • Regular, Online & Distance Degrees",
  "100% Free 1-on-1 Career & Scholarship Counseling at R-Tech Mall, Jagatpura",
  "Refer Students & Earn Attractive Incentives • Call +91 9119141611",
];

export default function Navbar({ onOpenCounseling }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const tickerLoop = [...TICKER_ITEMS, ...TICKER_ITEMS];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-300 ${
        isScrolled ? "shadow-[0_6px_24px_rgba(20,30,60,0.08)]" : "shadow-xs"
      }`}
    >
      {/* Tier 1: Compact G-UniBridge Deep Navy Address & Helpline Strip */}
      <div className="border-b border-[#2F3E67]/30 bg-[#1C2747] px-3 py-1 text-[11px] text-slate-200 sm:px-4 sm:py-1.5 sm:text-xs lg:px-6">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span className="hidden items-center gap-1 rounded-full bg-[#F4B52D] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#182845] md:inline-flex">
              ADMISSIONS 2027–28
            </span>
            <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-medium text-[#E2EAF8]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F4B52D]" />
              <span className="truncate">
                BK 29-30, 3rd Floor, R-Tech Mall, Jagatpura
              </span>
            </span>
          </div>

          <a
            href={SITE_CONFIG.phoneHref}
            className="tabular-nums inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-white transition hover:text-[#F4B52D] sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 text-[#F4B52D]" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Tier 2: Main Frosted White G-UniBridge Header */}
      <div className="border-b border-[#E5E9F0] bg-white/95 px-3 py-2 backdrop-blur-md sm:px-4 sm:py-3 lg:px-6">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 focus:outline-none sm:min-h-[46px] sm:gap-2.5"
          >
            <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-[#F7F8FA] shadow-xs ring-2 ring-[#2F3E67]/20 sm:h-11 sm:w-11">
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
            <span className="whitespace-nowrap font-editorial text-[14px] font-extrabold leading-tight tracking-tight text-[#182845] sm:text-base xl:text-lg">
              {SITE_CONFIG.brandTitle}
            </span>
          </Link>

          {/* Desktop Navigation Pills */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-2 lg:flex xl:gap-4 2xl:gap-6"
          >
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-[10px] px-3 py-2 text-[15px] transition xl:px-3.5 xl:text-base ${
                    isActive
                      ? "bg-[#FFF3D3] font-bold text-[#1C2747]"
                      : "font-semibold text-[#182845] hover:bg-[#FFF3D3]/80 hover:text-[#1C2747]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Call Pill + Gold CTA + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={SITE_CONFIG.phoneHref}
              className="hidden items-center gap-2 rounded-full border border-[#E5E9F0] bg-white py-1 pl-1.5 pr-3.5 transition hover:border-[#F4B52D] xl:inline-flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF3D3] text-[#B87305]">
                <Phone className="h-4 w-4" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[10px] font-medium text-[#526179]">
                  Free Advisory
                </span>
                <strong className="tabular-nums text-xs font-extrabold text-[#182845]">
                  {SITE_CONFIG.phoneDisplay}
                </strong>
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenCounseling}
              className="hidden min-h-[42px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#F4B52D] px-5 py-2 text-sm font-bold text-[#182845] shadow-xs transition hover:bg-[#f7c04a] hover:shadow-[0_8px_20px_rgba(244,181,45,0.3)] sm:inline-flex"
            >
              Free Counselling
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E9F0] bg-white text-[#2F3E67] transition hover:border-[#F4B52D] hover:bg-[#FFF3D3]/60 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Tier 3: Soft Sapphire & Gold Marquee Ticker Strip */}
      <div className="w-full overflow-hidden border-b border-[#2F3E67]/30 bg-[#141C34] py-1.5 text-xs font-semibold text-white select-none sm:py-2 sm:text-sm">
        <div className="animate-marquee hover:[animation-play-state:paused]">
          {tickerLoop.map((item, idx) => (
            <span
              key={idx}
              className="inline-flex shrink-0 items-center gap-6 whitespace-nowrap px-4"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#F4B52D]">
                •
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Left-Slide G-UniBridge Mobile & Tablet Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-50 transition-all duration-300 lg:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto visible bg-[#141C34]/45 backdrop-blur-[2px]"
            : "pointer-events-none invisible bg-transparent"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`flex h-full w-[min(380px,92vw)] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#E5E9F0] px-4 py-3.5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-w-0 items-center gap-2.5"
            >
              <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-[#F7F8FA] ring-1 ring-[#E5E9F0]">
                <Image
                  src="/images/wge-logo-96.webp"
                  alt="Wisdom Group Of Education Logo"
                  width={36}
                  height={36}
                  className="h-full w-full scale-105 object-cover"
                />
              </span>
              <span className="text-sm font-extrabold text-[#182845]">
                {SITE_CONFIG.brandTitle}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E9F0] bg-white text-[#2F3E67] hover:border-[#F4B52D]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            aria-label="Mobile Navigation"
            className="flex-1 overflow-y-auto px-4 py-3"
          >
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between border-b border-[#E5E9F0] py-3.5 text-base ${
                pathname === "/"
                  ? "rounded-xl border-b-0 bg-[#FFF3D3] px-3 font-bold text-[#1C2747]"
                  : "font-semibold text-[#182845]"
              }`}
            >
              <span>Home</span>
              <ArrowRight className="h-4 w-4 text-[#526179]" />
            </Link>

            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between border-b border-[#E5E9F0] py-3.5 text-base last:border-b-0 ${
                    isActive
                      ? "rounded-xl border-b-0 bg-[#FFF3D3] px-3 font-bold text-[#1C2747]"
                      : "font-semibold text-[#182845]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#526179]" />
                </Link>
              );
            })}
          </nav>

          <div className="grid gap-2.5 border-t border-[#E5E9F0] bg-[#F7F8FA] p-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCounseling();
              }}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#F4B52D] px-5 py-2.5 text-sm font-extrabold text-[#182845] shadow-xs transition hover:bg-[#f7c04a]"
            >
              Free Counselling
            </button>

            <a
              href={SITE_CONFIG.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="tabular-nums inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#2F3E67] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#26365D]"
            >
              <Phone className="h-4 w-4 text-[#F4B52D]" />
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
