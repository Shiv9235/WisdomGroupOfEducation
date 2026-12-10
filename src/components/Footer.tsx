"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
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

const QUICK_LINK_HINTS: Record<string, string> = {
  "/about": "Mission, Jaipur desk & recognition",
  "/courses": "Explore 27 regular & online degrees",
  "/services": "Scholarships, loans & placement help",
  "/refer-and-earn": "Refer students & earn rewards",
  "/faq": "Answers on fees, documents & validity",
  "/contact": "R-Tech Mall, Jagatpura office details",
};

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello WGE Team, I visited wisdomjaipur.com and would like free 1-on-1 admission & scholarship counseling."
  );

  return (
    <footer className="border-t-2 border-[#D99B00]/60 bg-[#111111] pb-24 pt-12 text-slate-200 sm:pt-16 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Brand, Motto & Trust Badges Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5">
              <span className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#FAF7F2] p-0.5 ring-2 ring-[#D99B00]/80">
                <Image
                  src="/images/wge-logo-96.webp"
                  alt="Wisdom Group Of Education Logo"
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-105 rounded-full object-cover"
                />
              </span>
              <div>
                <p className="font-editorial text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  {SITE_CONFIG.brandTitle}
                </p>
                <p className="text-xs italic font-semibold text-[#F5B700] sm:text-sm">
                  &ldquo;{SITE_CONFIG.tagline}&rdquo;
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Trusted admission consultancy in Jagatpura, Jaipur guiding
              students toward UGC, AICTE, PCI &amp; BCI-approved regular, online,
              and distance degree programs across Rajasthan and India with 100%
              transparency.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#18181B] px-3.5 py-2.5 text-xs font-semibold text-slate-100">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#F5B700]" />
              UGC / AICTE / PCI / BCI Approved
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-[#F5B700]/40 bg-[#F5B700]/10 px-3.5 py-2.5 text-xs font-bold text-[#F5B700]">
              <Award className="h-4 w-4 shrink-0" />
              ₹0 Student Counseling Fee
            </span>
          </div>
        </div>

        {/* Main Footer Grid: Left (Contact & Address) • Center (Expanded Quick Links + Toolkit) • Right (Director / CEO Card) */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 py-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Contact & Address */}
          <div className="space-y-5 lg:col-span-4">
            <h2 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#F5B700]">
              <span className="h-2 w-2 rounded-full bg-[#F5B700]" />
              Contact &amp; Jagatpura Address
            </h2>

            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#17171A] p-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Admissions Helpline
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="tabular-nums mt-1 inline-flex items-center gap-2 text-base font-extrabold text-white transition hover:text-[#F5B700]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F5B700]" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <div className="mt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A]/15 px-2.5 py-1 text-xs font-bold text-[#4ADE80] transition hover:bg-[#16A34A]/25"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Instant WhatsApp Counseling
                  </a>
                </div>
              </div>

              <div className="border-t border-white/10 pt-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Official Email
                </p>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="mt-1 flex items-center gap-2 break-all text-xs font-medium text-slate-200 transition hover:text-[#F5B700] sm:text-sm"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#F5B700]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>

              <div className="border-t border-white/10 pt-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Student Helpdesk &amp; Office
                </p>
                <p className="mt-1 flex items-start gap-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B700]" />
                  <span>{SITE_CONFIG.addressWithPin}, India</span>
                </p>
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#F5B700] transition hover:underline"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Google Maps Directions →
                </a>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Expanded Quick Links + Useful Student Toolkit */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <nav aria-label="Wisdom Group Of Education Quick Links">
              <h2 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#F5B700]">
                <span className="h-2 w-2 rounded-full bg-[#F5B700]" />
                Quick Links
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <li>
                  <Link
                    href="/"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#17171A] px-3.5 py-2.5 transition hover:border-[#F5B700]/50 hover:bg-[#1E1E22]"
                  >
                    <div>
                      <p className="text-sm font-bold text-white group-hover:text-[#F5B700]">
                        Home
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Counseling desk &amp; scholars
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-[#F5B700]" />
                  </Link>
                </li>
                {SITE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#17171A] px-3.5 py-2.5 transition hover:border-[#F5B700]/50 hover:bg-[#1E1E22]"
                    >
                      <div className="min-w-0 pr-2">
                        <p className="truncate text-sm font-bold text-white group-hover:text-[#F5B700]">
                          {item.label}
                        </p>
                        <p className="truncate text-[11px] text-slate-400">
                          {QUICK_LINK_HINTS[item.href] ?? item.label}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-[#F5B700]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Useful Website Admission Checklist Box */}
            <div className="rounded-2xl border border-white/10 bg-[#17171A] p-4 sm:p-5">
              <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white">
                <Compass className="h-4 w-4 text-[#F5B700]" />
                Free Student Toolkit
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-xs text-slate-300 sm:grid-cols-2">
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5B700]" />
                  <Link href="/services" className="hover:text-white">
                    Scholarship &amp; Education Loan Check
                  </Link>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5B700]" />
                  <Link href="/faq" className="hover:text-white">
                    Admission Documents Checklist
                  </Link>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5B700]" />
                  <Link href="/contact" className="hover:text-white">
                    Book Guided Jaipur Campus Visit
                  </Link>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5B700]" />
                  <Link href="/refer-and-earn" className="hover:text-white">
                    Student Referral Rewards Desk
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN: CEO & Founder / Director Desk + Motto */}
          <div className="lg:col-span-3">
            <h2 className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#F5B700]">
              <span className="h-2 w-2 rounded-full bg-[#F5B700]" />
              Director&apos;s Desk
            </h2>

            <div className="overflow-hidden rounded-2xl border border-[#F5B700]/35 bg-[#17171A] shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-square w-full overflow-hidden bg-[#0A0A0A]">
                <Image
                  src="/images/director-ceo.webp"
                  alt="Mr. Fateh Singh Rajawat — CEO and Founder, Director of Wisdom Group Of Education"
                  width={520}
                  height={693}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_15%]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#17171A] via-[#17171A]/60 to-transparent" />
                <span className="absolute bottom-2.5 left-3 inline-flex items-center rounded-full bg-[#F5B700] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0A0A0A] shadow-sm">
                  CEO &amp; Founder • Director
                </span>
              </div>

              <div className="space-y-2 p-4 pt-3">
                <div>
                  <p className="font-editorial text-base font-extrabold text-white">
                    Mr. Fateh Singh Rajawat
                  </p>
                  <p className="text-xs font-medium text-slate-400">
                    {SITE_CONFIG.brandTitle}
                  </p>
                </div>
                <p className="rounded-lg border border-[#F5B700]/25 bg-[#F5B700]/10 px-2.5 py-1.5 text-xs italic font-semibold text-[#F5B700]">
                  &ldquo;{SITE_CONFIG.tagline}&rdquo;
                </p>
                <p className="text-xs leading-relaxed text-slate-300">
                  Empowering students and parents with honest university
                  comparisons, transparent fee guidance, and lifelong career
                  mentorship.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Statutory Disclosure, Copyright & Social */}
        <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-slate-400 lg:flex-row lg:items-center">
          <p className="max-w-3xl leading-relaxed">
            <strong className="font-semibold text-slate-200">
              Statutory Disclosure:
            </strong>{" "}
            {SITE_CONFIG.brandTitle} operates as a student advisory, career
            counseling, and admission guidance consultancy in Jagatpura, Jaipur.
            All degrees and diplomas are awarded directly by the respective UGC,
            AICTE, PCI, or BCI-recognized universities.
          </p>

          <div className="flex flex-col items-start gap-1.5 text-xs sm:flex-row sm:items-center sm:gap-5 lg:shrink-0">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F5B700] hover:underline"
            >
              Instagram: @wisdomgroupofeducation1
            </a>
            <p className="text-slate-300">
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brandTitle}. All
              rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
