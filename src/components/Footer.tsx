"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG, SITE_LINKS } from "@/data/siteConfig";

const STUDENT_TOOLKIT_ITEMS = [
  {
    label: "Scholarship & Education Loan Check",
    href: "/services",
  },
  {
    label: "Admission Documents Checklist",
    href: "/faq",
  },
  {
    label: "Book Guided Jaipur Campus Visit",
    href: "/contact",
  },
  {
    label: "Student Referral Rewards Desk",
    href: "/refer-and-earn",
  },
];

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Wisdom Group Of Education, I need admission guidance and fee details."
  );

  return (
    <footer className="relative overflow-hidden bg-[#141C34] text-white">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#2F3E67] via-[#F4B52D] to-[#2F3E67]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-6 sm:px-6 md:pb-4 lg:px-8">
        {/* Brand Header Strip */}
        <div className="flex flex-col gap-4 border-b border-white/15 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <Link href="/" className="group inline-flex items-center gap-3.5">
              <Image
                src="/images/wge-logo-96.webp"
                alt="Wisdom Group Of Education Logo"
                width={52}
                height={52}
                loading="lazy"
                decoding="async"
                className="h-[52px] w-[52px] rounded-full border-2 border-[#F4B52D]/60 bg-white object-cover p-0.5 shadow-md"
              />
              <div>
                <p className="text-xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#F4B52D] sm:text-2xl">
                  {SITE_CONFIG.brandTitle}
                </p>
                <p className="text-xs font-semibold italic text-[#F4B52D]">
                  &ldquo;{SITE_CONFIG.tagline}&rdquo;
                </p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
              Trusted admission consultancy in Jagatpura, Jaipur guiding students
              toward UGC, AICTE, PCI &amp; BCI-approved regular, online, and
              distance degree programs across Rajasthan and India with 100%
              transparency.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold text-white">
              <ShieldCheck className="h-4 w-4 text-[#F4B52D]" />
              UGC / AICTE / PCI / BCI Approved
            </span>
          </div>
        </div>

        {/* Main Symmetric Layout: Quick Links + Full-Width Toolkit (Left) | Full-Height Contact & Address (Right) */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/15 py-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Quick Links + Student Toolkit (clean plain links without boxes) */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            {/* Quick Links */}
            <div>
              <h2 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F4B52D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F4B52D]" />
                Quick Links
              </h2>

              <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
                <li>
                  <Link
                    href="/"
                    className="group inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-white transition-colors hover:text-[#F4B52D]"
                  >
                    <span>Home</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1] transition-colors group-hover:text-[#F4B52D]" />
                  </Link>
                </li>
                {SITE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-white transition-colors hover:text-[#F4B52D]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1] transition-colors group-hover:text-[#F4B52D]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Free Student Toolkit covering full left-column width symmetrically without boxes */}
            <div className="border-t border-white/15 pt-4">
              <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F4B52D]">
                <Compass className="h-3.5 w-3.5 text-[#F4B52D]" />
                Free Student Toolkit
              </p>
              <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                {STUDENT_TOOLKIT_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group inline-flex items-center gap-2 py-1 text-sm font-semibold text-[#E2E8F0] transition-colors hover:text-[#F4B52D]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4B52D]" />
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1] transition-colors group-hover:text-[#F4B52D]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Address spanning full height of Quick Links + Toolkit */}
          <div className="flex flex-col lg:col-span-5">
            <h2 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F4B52D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F4B52D]" />
              Contact &amp; Jagatpura Address
            </h2>

            <div className="wge-gold-glow flex flex-1 flex-col justify-between gap-5 rounded-xl border-2 border-white/15 bg-white/[0.05] p-6">
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#CBD5E1]">
                    Admissions Helpline
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="inline-flex items-center gap-2 text-base font-extrabold text-white transition-colors hover:text-[#F4B52D]"
                    >
                      <Phone className="h-4 w-4 text-[#F4B52D]" />
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/20 px-3 py-1.5 text-xs font-bold text-emerald-300 transition-colors hover:bg-emerald-500/30"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Instant WhatsApp Counseling
                    </a>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#CBD5E1]">
                    Official Email
                  </p>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="mt-1.5 flex items-center gap-2 break-all text-sm font-semibold text-white transition-colors hover:text-[#F4B52D]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#F4B52D]" />
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-white/15 pt-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#CBD5E1]">
                  Student Helpdesk &amp; Office
                </p>
                <div className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-[#E2E8F0]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F4B52D]" />
                  <span>{SITE_CONFIG.addressWithPin}</span>
                </div>
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#F4B52D] transition-colors hover:text-white"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Google Maps Directions &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-3 text-center text-xs text-[#CBD5E1]">
          <p className="font-semibold text-white">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandTitle}. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
