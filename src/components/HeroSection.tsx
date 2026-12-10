"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { COURSE_GROUPS } from "@/data/courses";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";
import {
  buildLeadWhatsAppUrl,
  getSubmittedLeadFromSession,
  isLeadSubmittedInSession,
  LEAD_SUBMITTED_EVENT,
  WgeLeadPayload,
} from "@/lib/leadWebhook";
import { useLeadForm } from "@/hooks/useLeadForm";

export default function HeroSection() {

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

  const directWhatsAppUrl = buildWhatsAppUrl(
    "Hello WGE Counselor, I want 2027-28 regular college admission & scholarship details."
  );

  return (
    <section className="relative">
      {/* Large Pulsing Campus Hero Matching Reference Layout */}
      <div className="relative flex items-center overflow-hidden bg-[#0A0A0A] md:min-h-[680px] lg:min-h-[720px]">
        {/* Animated Campus Backdrop (Responsive WebP Art Direction + High LCP Priority) */}
        <div className="absolute inset-0 z-0">
          <picture className="pointer-events-none absolute inset-0 block h-full w-full">
            <source
              media="(min-width: 768px)"
              srcSet="/images/campus-hero.webp"
              type="image/webp"
            />
            <source
              media="(max-width: 767px)"
              srcSet="/images/campus-hero-mobile.webp"
              type="image/webp"
            />
            <img
              src="/images/campus-hero.webp"
              alt="University Campus and Entrance Pathway"
              width={1376}
              height={768}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="h-full w-full object-cover object-center md:object-[center_72%] motion-safe:animate-pulse [animation-duration:14s]"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/92 via-[#111111]/80 to-[#111111]/45" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#09090B]/75 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090B]/85 to-transparent" />
        </div>

        {/* Hero Foreground */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="flex flex-col justify-center space-y-4 sm:space-y-5 lg:col-span-7">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[#09090B]/80 px-3.5 py-1.5 text-sm text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#F5B700] animate-ping" />
                <span className="hidden font-semibold text-slate-200 sm:inline">
                  Offline Regular Degrees
                </span>
                <span className="hidden text-white/35 sm:inline">|</span>
                <span className="font-bold text-[#F5B700]">
                  Admissions 2027–28 Open
                </span>
              </div>

              <div className="space-y-2">
                <h1 className="font-editorial text-3xl font-extrabold uppercase leading-tight tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
                  YOUR ADMISSION,
                  <span className="block text-[#F5B700]">YOUR FUTURE</span>
                </h1>
                <p className="pt-0.5 font-editorial text-base italic font-semibold text-[#F5B700] sm:pt-1 sm:text-2xl">
                  &ldquo;{SITE_CONFIG.tagline}&rdquo;
                </p>
              </div>
            </div>

            {/* Right Column: Full-Width Call Card on Mobile/Tablet */}
            <div
              id="hero-form"
              className="scroll-mt-24 mt-8 flex justify-center lg:col-span-5 lg:mt-0 lg:justify-end"
            >
              <div className="w-full rounded-2xl border border-white/60 border-t-4 border-t-[#F5B700] bg-white p-5 text-[#111111] shadow-2xl sm:p-7 lg:max-w-[430px] lg:p-6">
                {isHeroSubmitted ? (
                  <div className="space-y-3 py-2 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="font-editorial text-lg font-bold text-[#111111]">
                        Thank You! Your Request is Confirmed
                      </h2>
                      <p className="text-sm font-bold text-emerald-800">
                        Someone from our team will contact you soon.
                      </p>
                      <p className="text-sm leading-relaxed text-[#475569]">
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
                    <div className="mb-2.5 flex items-start justify-between gap-2 sm:mb-4">
                      <div>
                        <h2 className="font-editorial text-base font-bold text-[#111111] sm:text-xl">
                          Book Free 1-on-1 Call
                        </h2>
                        <p className="mt-0.5 hidden text-sm text-[#475569] sm:block">
                          University fees, campus options &amp; scholarship
                          roadmap
                        </p>
                      </div>
                      <span className="hidden shrink-0 rounded-md bg-[#F5B700]/25 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A] sm:inline-flex">
                        INSTANT
                      </span>
                    </div>

                    {errorMessage && (
                      <div
                        role="alert"
                        className="mb-3 rounded-xl border border-[#C8102E]/30 bg-red-50 p-3 text-sm text-[#7F1D1D]"
                      >
                        <p className="flex items-center gap-1.5 font-semibold">
                          <AlertCircle className="h-4 w-4 shrink-0 text-[#C8102E]" />
                          <span>{errorMessage}</span>
                        </p>
                        <a
                          href={whatsappSuccessUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 font-bold text-[#C8102E] underline"
                        >
                          <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                          Tap to send on WhatsApp ({SITE_CONFIG.phoneDisplay})
                        </a>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-2 sm:space-y-3" noValidate>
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
                            className="mb-1 block text-sm font-bold text-[#111111]"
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
                            className={`min-h-[46px] w-full rounded-xl border bg-white px-3 py-2 text-base text-[#111111] placeholder:text-slate-400 focus:outline-none focus:ring-2 sm:min-h-[44px] sm:text-sm ${
                              fieldErrors.full_name
                                ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                : "border-[#E7E0D5] focus:border-[#111111] focus:ring-[#D99B00]/30"
                            }`}
                          />
                          {fieldErrors.full_name && (
                            <p className="mt-1 text-sm font-semibold text-[#C8102E]">
                              {fieldErrors.full_name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="hero-compact-phone"
                            className="mb-1 block text-sm font-bold text-[#111111]"
                          >
                            Phone Number <span className="text-[#C8102E]">*</span>
                          </label>
                          <div className="flex items-stretch">
                            <span className="tabular-nums inline-flex items-center rounded-l-xl border border-r-0 border-[#E7E0D5] bg-[#FAF7F2] px-3 text-sm font-bold text-[#111111]">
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
                              className={`min-h-[46px] w-full rounded-r-xl border bg-white px-3 py-2 text-base text-[#111111] placeholder:text-slate-400 focus:outline-none focus:ring-2 sm:min-h-[44px] sm:text-sm ${
                                fieldErrors.phone_number
                                  ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                  : "border-[#E7E0D5] focus:border-[#111111] focus:ring-[#D99B00]/30"
                              }`}
                            />
                          </div>
                          {fieldErrors.phone_number && (
                            <p className="mt-1 text-sm font-semibold text-[#C8102E]">
                              {fieldErrors.phone_number}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="hero-compact-course"
                            className="mb-1 block text-sm font-bold text-[#111111]"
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
                            className={`min-h-[46px] w-full rounded-xl border bg-white px-3 py-2 text-base text-[#111111] focus:outline-none focus:ring-2 sm:min-h-[44px] sm:text-sm ${
                              fieldErrors.course_interest
                                ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                : "border-[#E7E0D5] focus:border-[#111111] focus:ring-[#D99B00]/30"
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
                            <p className="mt-1 text-sm font-semibold text-[#C8102E]">
                              {fieldErrors.course_interest}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="hero-compact-city"
                            className="mb-1 block text-sm font-bold text-[#111111]"
                          >
                            City / Area <span className="text-[#C8102E]">*</span>
                          </label>
                          <input
                            id="hero-compact-city"
                            type="text"
                            required
                            placeholder="Jagatpura, Jaipur"
                            value={values.city_area}
                            onChange={(e) =>
                              setField("city_area", e.target.value)
                            }
                            className={`min-h-[46px] w-full rounded-xl border bg-white px-3 py-2 text-base text-[#111111] placeholder:text-slate-400 focus:outline-none focus:ring-2 sm:min-h-[44px] sm:text-sm ${
                              fieldErrors.city_area
                                ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                : "border-[#E7E0D5] focus:border-[#111111] focus:ring-[#D99B00]/30"
                            }`}
                          />
                          {fieldErrors.city_area && (
                            <p className="mt-1 text-sm font-semibold text-[#C8102E]">
                              {fieldErrors.city_area}
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5B700] px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide text-[#0A0A0A] shadow-sm transition hover:bg-[#D99B00] disabled:opacity-75"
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

                    <div className="mt-3">
                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tabular-nums inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#16A34A]/30 bg-emerald-50/70 px-4 py-2 text-sm font-bold text-[#111111] transition hover:bg-emerald-100"
                      >
                        <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                        WhatsApp ({SITE_CONFIG.phoneDisplay})
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
