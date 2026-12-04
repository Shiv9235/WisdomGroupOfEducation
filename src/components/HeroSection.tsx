"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Loader2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import {
  COURSE_CATEGORIES,
  COURSE_GROUPS,
  CourseCategory,
  COURSES,
} from "@/data/courses";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";
import {
  buildLeadWhatsAppUrl,
  getSubmittedLeadFromSession,
  isLeadSubmittedInSession,
  LEAD_SUBMITTED_EVENT,
  WgeLeadPayload,
} from "@/lib/leadWebhook";
import { useLeadForm } from "@/hooks/useLeadForm";

interface HeroSectionProps {
  onSelectCourse: (courseName: string) => void;
}

const POPULAR_HERO_COURSES = [
  "BBA",
  "BCA",
  "B.TECH",
  "MBA",
  "B.PHARMACY",
  "BA+LLB",
];

export default function HeroSection({ onSelectCourse }: HeroSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>(
    "Management & Commerce"
  );
  const categoryCourses = COURSES.filter(
    (c) => c.category === selectedCategory
  );
  const [selectedCourse, setSelectedCourse] = useState<string>(
    categoryCourses[0]?.name ?? "BBA"
  );

  const {
    values,
    fieldErrors,
    isSubmitting,
    isSuccess,
    errorMessage,
    whatsappSuccessUrl,
    setField,
    handleSubmit,
  } = useLeadForm({
    leadType: "counseling",
    sourceSection: "hero_form",
    initialCourse: "",
    requireCity: true,
  });

  const [sessionSubmitted, setSessionSubmitted] = useState(false);
  const [sessionLead, setSessionLead] =
    useState<Partial<WgeLeadPayload> | null>(null);

  useEffect(() => {
    const syncSubmitted = () => {
      if (isLeadSubmittedInSession()) {
        setSessionSubmitted(true);
        setSessionLead(getSubmittedLeadFromSession());
      }
    };

    const rafId = window.requestAnimationFrame(syncSubmitted);
    window.addEventListener(LEAD_SUBMITTED_EVENT, syncSubmitted);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener(LEAD_SUBMITTED_EVENT, syncSubmitted);
    };
  }, []);

  const isHeroSubmitted = isSuccess || sessionSubmitted;
  const confirmedWhatsAppUrl = isSuccess
    ? whatsappSuccessUrl
    : buildLeadWhatsAppUrl(sessionLead ?? {});

  function handleCategoryChange(nextCat: CourseCategory) {
    setSelectedCategory(nextCat);
    const first = COURSES.find((c) => c.category === nextCat);
    if (first) {
      setSelectedCourse(first.name);
    }
  }

  function handleCourseFinderSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedCourse) {
      onSelectCourse(selectedCourse);
    }
  }

  const directWhatsAppUrl = buildWhatsAppUrl(
    "Hello WGE Counselor, I want 2026-27 regular college admission & scholarship details."
  );

  return (
    <section className="relative">
      {/* Large Pulsing Campus Hero Matching Reference Layout */}
      <div className="relative flex min-h-[620px] items-center overflow-hidden bg-[#091332] sm:min-h-[680px] lg:min-h-[720px]">
        {/* Animated Campus Backdrop (Pulse Effect Kept) */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/campus-hero.jpg"
            alt="University Campus and Entrance Pathway"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_72%] motion-safe:animate-pulse [animation-duration:14s]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081438]/92 via-[#0D1F4F]/80 to-[#0D1F4F]/45" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#081438]/75 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#081438]/85 to-transparent" />
        </div>

        {/* Hero Foreground */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="flex flex-col justify-center space-y-5 lg:col-span-7">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[#081333]/80 px-4 py-1.5 text-xs text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#F5B700] animate-ping" />
                <span className="font-semibold text-slate-200">
                  Offline Regular Degrees
                </span>
                <span className="text-white/35">|</span>
                <span className="font-bold text-[#F5B700]">
                  Admissions 2026–27 Open
                </span>
              </div>

              <div className="space-y-2">
                <h1 className="font-editorial text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[54px]">
                  YOUR ADMISSION,
                  <span className="block text-[#F5B700]">YOUR FUTURE</span>
                </h1>
                <p className="pt-1 font-editorial text-lg italic font-semibold text-[#F5B700] sm:text-2xl">
                  &ldquo;{SITE_CONFIG.tagline}&rdquo;
                </p>
              </div>

              {/* Regular Course Finder Card */}
              <div className="max-w-xl rounded-2xl border border-white/60 bg-white/95 p-4 shadow-2xl backdrop-blur-md sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
                    <GraduationCap className="h-4 w-4 text-[#D99B00]" />
                    Regular Course Finder
                  </span>
                  <span className="rounded-full border border-[#E7E0D5] bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-bold text-[#0D1F4F]">
                    Admissions in Rajasthan &amp; India
                  </span>
                </div>

                <form
                  onSubmit={handleCourseFinderSubmit}
                  className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
                >
                  <div className="relative w-full sm:w-48 sm:shrink-0">
                    <select
                      aria-label="Select course stream"
                      value={selectedCategory}
                      onChange={(e) =>
                        handleCategoryChange(e.target.value as CourseCategory)
                      }
                      className="min-h-[44px] w-full cursor-pointer appearance-none truncate rounded-xl border border-[#E7E0D5] bg-white pl-3 pr-8 text-xs font-semibold text-[#0F172A] focus:border-[#0D1F4F] focus:outline-none sm:text-sm"
                    >
                      {COURSE_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  </div>

                  <div className="relative w-full">
                    <select
                      aria-label="Select regular course"
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      className="min-h-[44px] w-full cursor-pointer appearance-none truncate rounded-xl border border-[#E7E0D5] bg-white pl-3 pr-8 text-xs font-semibold text-[#0F172A] focus:border-[#0D1F4F] focus:outline-none sm:text-sm"
                    >
                      {categoryCourses.map((course) => (
                        <option key={course.name} value={course.name}>
                          {course.name} — {course.fullTitle}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#F5B700] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#091332] shadow-sm transition hover:bg-[#D99B00] sm:text-sm"
                  >
                    <span>EXPLORE</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-200/70 pt-2.5">
                  <span className="text-[11px] font-semibold text-slate-500">
                    Popular:
                  </span>
                  {POPULAR_HERO_COURSES.map((course) => (
                    <button
                      key={course}
                      type="button"
                      onClick={() => onSelectCourse(course)}
                      className="rounded-md bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#0D1F4F] ring-1 ring-[#E7E0D5] transition hover:bg-[#F5B700] hover:text-[#091332]"
                    >
                      {course}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Compact 2x2 Floating Call Card Matching Screenshot */}
            <div
              id="hero-form"
              className="scroll-mt-28 flex justify-center lg:col-span-5 lg:justify-end"
            >
              <div className="w-full max-w-[430px] rounded-2xl border border-white/60 border-t-4 border-t-[#F5B700] bg-white p-5 text-[#0F172A] shadow-2xl sm:p-6">
                {isHeroSubmitted ? (
                  <div className="space-y-4 py-2 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="font-editorial text-lg font-bold text-[#0F172A]">
                        Thank You! Your Request is Confirmed
                      </h2>
                      <p className="text-sm font-bold text-emerald-800">
                        Someone from our team will contact you soon.
                      </p>
                      <p className="text-xs leading-relaxed text-[#475569]">
                        Our counselor at R-Tech Mall, Jagatpura, Jaipur will
                        reach out shortly.
                      </p>
                    </div>
                    <a
                      href={confirmedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#15803D]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp Now
                    </a>
                  </div>
                ) : (
                  <div>
                    <div className="mb-4 flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-editorial text-lg font-bold text-[#0F172A] sm:text-xl">
                          Book Free 1-on-1 Call
                        </h2>
                        <p className="mt-0.5 text-xs text-[#475569]">
                          University fees, campus options &amp; scholarship
                          roadmap
                        </p>
                      </div>
                      <span className="shrink-0 rounded-md bg-[#F5B700]/25 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#091332]">
                        INSTANT
                      </span>
                    </div>

                    {errorMessage && (
                      <div
                        role="alert"
                        className="mb-3 rounded-xl border border-[#C8102E]/30 bg-red-50 p-3 text-xs text-[#7F1D1D]"
                      >
                        <p className="flex items-center gap-1.5 font-semibold">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#C8102E]" />
                          <span>{errorMessage}</span>
                        </p>
                        <a
                          href={whatsappSuccessUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 font-bold text-[#C8102E] underline"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" />
                          Tap to send on WhatsApp ({SITE_CONFIG.phoneDisplay})
                        </a>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                      <input
                        type="text"
                        name="company_website"
                        value={values.company_website}
                        onChange={(e) =>
                          setField("company_website", e.target.value)
                        }
                        tabIndex={-1}
                        autoComplete="off"
                        className="hidden"
                        aria-hidden="true"
                      />

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="hero-compact-name"
                            className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-[#0F172A]"
                          >
                            Full Name <span className="text-[#C8102E]">*</span>
                          </label>
                          <input
                            id="hero-compact-name"
                            type="text"
                            required
                            placeholder="e.g. Rahul Sharma"
                            value={values.full_name}
                            onChange={(e) =>
                              setField("full_name", e.target.value)
                            }
                            className={`min-h-[42px] w-full rounded-xl border bg-white px-3 py-2 text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 sm:text-sm ${
                              fieldErrors.full_name
                                ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                : "border-[#E7E0D5] focus:border-[#0D1F4F] focus:ring-[#D99B00]/30"
                            }`}
                          />
                          {fieldErrors.full_name && (
                            <p className="mt-1 text-[11px] font-semibold text-[#C8102E]">
                              {fieldErrors.full_name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="hero-compact-phone"
                            className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-[#0F172A]"
                          >
                            Phone Number <span className="text-[#C8102E]">*</span>
                          </label>
                          <div className="flex items-stretch">
                            <span className="tabular-nums inline-flex items-center rounded-l-xl border border-r-0 border-[#E7E0D5] bg-[#FAF7F2] px-2.5 text-xs font-bold text-[#0D1F4F]">
                              +91
                            </span>
                            <input
                              id="hero-compact-phone"
                              type="tel"
                              inputMode="numeric"
                              pattern="[6-9][0-9]{9}"
                              maxLength={10}
                              required
                              placeholder="9119141611"
                              value={values.phone_number}
                              onChange={(e) =>
                                setField("phone_number", e.target.value)
                              }
                              className={`min-h-[42px] w-full rounded-r-xl border bg-white px-2.5 py-2 text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 sm:text-sm ${
                                fieldErrors.phone_number
                                  ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                  : "border-[#E7E0D5] focus:border-[#0D1F4F] focus:ring-[#D99B00]/30"
                              }`}
                            />
                          </div>
                          {fieldErrors.phone_number && (
                            <p className="mt-1 text-[11px] font-semibold text-[#C8102E]">
                              {fieldErrors.phone_number}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="hero-compact-course"
                            className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-[#0F172A]"
                          >
                            Interested Course{" "}
                            <span className="text-[#C8102E]">*</span>
                          </label>
                          <select
                            id="hero-compact-course"
                            required
                            value={values.course_interest}
                            onChange={(e) =>
                              setField("course_interest", e.target.value)
                            }
                            className={`min-h-[42px] w-full rounded-xl border bg-white px-2.5 py-2 text-xs text-[#0F172A] focus:outline-none focus:ring-2 sm:text-sm ${
                              fieldErrors.course_interest
                                ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                : "border-[#E7E0D5] focus:border-[#0D1F4F] focus:ring-[#D99B00]/30"
                            }`}
                          >
                            <option value="">Select Course</option>
                            {COURSE_GROUPS.map((group) => (
                              <optgroup
                                key={group.category}
                                label={group.category}
                              >
                                {group.courses.map((course) => (
                                  <option key={course.name} value={course.name}>
                                    {course.name} — {course.fullTitle}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                          {fieldErrors.course_interest && (
                            <p className="mt-1 text-[11px] font-semibold text-[#C8102E]">
                              {fieldErrors.course_interest}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="hero-compact-city"
                            className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-[#0F172A]"
                          >
                            City / Area <span className="text-[#C8102E]">*</span>
                          </label>
                          <input
                            id="hero-compact-city"
                            type="text"
                            required
                            placeholder="Jagatpura, Jaipur, Kota"
                            value={values.city_area}
                            onChange={(e) =>
                              setField("city_area", e.target.value)
                            }
                            className={`min-h-[42px] w-full rounded-xl border bg-white px-3 py-2 text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 sm:text-sm ${
                              fieldErrors.city_area
                                ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                : "border-[#E7E0D5] focus:border-[#0D1F4F] focus:ring-[#D99B00]/30"
                            }`}
                          />
                          {fieldErrors.city_area && (
                            <p className="mt-1 text-[11px] font-semibold text-[#C8102E]">
                              {fieldErrors.city_area}
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5B700] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#091332] shadow-sm transition hover:bg-[#D99B00] disabled:opacity-75 sm:text-sm"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>REQUEST FREE COUNSELING</span>
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </form>

                    <div className="mt-3 pt-1 text-center">
                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tabular-nums inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#0D1F4F] underline decoration-[#D99B00] underline-offset-4 hover:text-[#D99B00]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" />
                        WhatsApp Counselor ({SITE_CONFIG.phoneDisplay})
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Airy 3-Pillar Trust Strip */}
      <div className="border-b border-[#E7E0D5] bg-white py-4">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#E7E0D5] px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2.5 py-2 sm:py-1">
            <Award className="h-4 w-4 text-[#D99B00]" />
            <span className="text-sm font-bold text-[#0F172A]">
              Admissions in Rajasthan &amp; India
            </span>
          </div>
          <div className="flex items-center justify-center gap-2.5 py-2 sm:py-1">
            <MapPin className="h-4 w-4 text-[#D99B00]" />
            <span className="text-sm font-bold text-[#0F172A]">
              R-Tech Mall, Jagatpura Office
            </span>
          </div>
          <div className="flex items-center justify-center gap-2.5 py-2 sm:py-1">
            <ShieldCheck className="h-4 w-4 text-[#D99B00]" />
            <span className="text-sm font-bold text-[#0F172A]">
              Zero Counseling Charges
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
