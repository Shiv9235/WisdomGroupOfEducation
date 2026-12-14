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
    <section className="relative bg-white pb-4 sm:pb-8">
      {/* Responsive Mobile-First & Full-Window Desktop Hero */}
      <div className="relative flex min-h-0 items-center overflow-hidden bg-[#182845] md:min-h-[calc(100svh-132px)]">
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
          <div className="absolute inset-0 bg-gradient-to-r from-[#182845]/95 via-[#182845]/82 to-[#1C2747]/42" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#141C34]/75 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#182845]/90 to-transparent" />
        </div>

        {/* Hero Foreground */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Left Column */}
            <div className="flex flex-col justify-center space-y-3 sm:space-y-5 lg:col-span-6">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-[#141C34]/80 px-3 py-1 text-xs text-white backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-[#F4B52D] animate-ping" />
                <span className="hidden font-semibold text-[#E2EAF8] sm:inline">
                  Regular, Online &amp; Distance Degrees
                </span>
                <span className="hidden text-white/35 sm:inline">|</span>
                <span className="font-bold text-[#F9C765]">
                  Admissions 2027–28 Open
                </span>
              </div>

              <div className="space-y-2 sm:space-y-2.5">
                <h1 className="font-editorial text-[28px] font-extrabold uppercase leading-[1.12] tracking-[-0.025em] text-white drop-shadow-sm sm:text-5xl sm:leading-tight lg:text-6xl">
                  YOUR ADMISSION,
                  <span className="block text-[#F4B52D]">YOUR FUTURE</span>
                </h1>
                <p className="pt-0.5 font-editorial text-sm italic font-semibold text-[#F9C765] sm:pt-1 sm:text-2xl">
                  &ldquo;{SITE_CONFIG.tagline}&rdquo;
                </p>
                <p className="max-w-xl text-xs leading-relaxed text-[#E2EAF8] sm:text-base">
                  Compare UGC, AICTE, PCI &amp; BCI-approved private
                  universities in Jaipur and across India with free 1-on-1
                  counselling and merit scholarship checks.
                </p>
              </div>
            </div>

            {/* Right Column: Enlarged Call Card with Scrolling Golden Border */}
            <div
              id="hero-form"
              className="scroll-mt-24 mt-2 flex justify-center lg:col-span-6 lg:mt-0 lg:justify-end"
            >
              <div className="wge-gold-glow relative w-full overflow-hidden rounded-[22px] bg-[#E5E9F0]/45 p-[3px] shadow-[0_22px_48px_rgba(20,30,60,0.28)] sm:rounded-[24px] lg:max-w-[475px]">
                <span
                  aria-hidden="true"
                  className="wge-scrolling-border-beam pointer-events-none absolute -inset-[65%] z-0"
                />
                <div className="relative z-10 w-full rounded-[19px] border-t-4 border-t-[#F4B52D] bg-white p-5 text-[#182845] sm:rounded-[21px] sm:p-7">
                {isHeroSubmitted ? (
                  <div className="space-y-3 py-2 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E3F7EA] text-[#1A8C4D]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="font-editorial text-lg font-bold text-[#182845]">
                        Thank You! Your Request is Confirmed
                      </h2>
                      <p className="text-sm font-bold text-[#1A8C4D]">
                        Someone from our team will contact you soon.
                      </p>
                      <p className="text-sm leading-relaxed text-[#526179]">
                        Our counselor at R-Tech Mall, Jagatpura, Jaipur will
                        reach out shortly.
                      </p>
                    </div>
                    <a
                      href={confirmedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#25A244] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1f8d3a]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp Now
                    </a>
                  </div>
                ) : (
                  <div>
                    <div className="mb-4 flex items-start justify-between gap-3 sm:mb-5">
                      <div>
                        <h2 className="font-editorial text-xl font-extrabold text-[#182845] sm:text-2xl">
                          Book Free 1-on-1 Call
                        </h2>
                        <p className="mt-1 hidden text-sm text-[#526179] sm:block sm:text-[15px]">
                          University fees, campus options &amp; scholarship
                          roadmap
                        </p>
                      </div>
                      <span className="hidden shrink-0 rounded-full bg-[#FFF3D3] px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#B87305] sm:inline-flex">
                        FREE ADVISORY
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

                    <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4" noValidate>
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

                      <div className="grid grid-cols-1 gap-3.5 sm:gap-4">
                        <div>
                          <label
                            htmlFor="hero-compact-name"
                            className="mb-1.5 block text-sm font-bold text-[#182845]"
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
                            className={`min-h-[50px] w-full rounded-xl border bg-[#F7F8FA]/70 px-3.5 py-2.5 text-base text-[#182845] placeholder:text-[#526179]/60 focus:bg-white focus:outline-none focus:ring-2 sm:text-[15px] ${
                              fieldErrors.full_name
                                ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                : "border-[#E5E9F0] focus:border-[#2F3E67] focus:ring-[#2F3E67]/15"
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
                            className="mb-1.5 block text-sm font-bold text-[#182845]"
                          >
                            Phone Number <span className="text-[#C8102E]">*</span>
                          </label>
                          <div className="flex items-stretch">
                            <span className="tabular-nums inline-flex items-center rounded-l-xl border border-r-0 border-[#E5E9F0] bg-[#F7F8FA] px-3.5 text-sm font-bold text-[#182845]">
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
                              className={`min-h-[50px] w-full rounded-r-xl border bg-[#F7F8FA]/70 px-3.5 py-2.5 text-base text-[#182845] placeholder:text-[#526179]/60 focus:bg-white focus:outline-none focus:ring-2 sm:text-[15px] ${
                                fieldErrors.phone_number
                                  ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                  : "border-[#E5E9F0] focus:border-[#2F3E67] focus:ring-[#2F3E67]/15"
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
                            className="mb-1.5 block text-sm font-bold text-[#182845]"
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
                            className={`min-h-[50px] w-full rounded-xl border bg-[#F7F8FA]/70 px-3.5 py-2.5 text-base text-[#182845] focus:bg-white focus:outline-none focus:ring-2 sm:text-[15px] ${
                              fieldErrors.course_interest
                                ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                : "border-[#E5E9F0] focus:border-[#2F3E67] focus:ring-[#2F3E67]/15"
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
                            className="mb-1.5 block text-sm font-bold text-[#182845]"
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
                            className={`min-h-[50px] w-full rounded-xl border bg-[#F7F8FA]/70 px-3.5 py-2.5 text-base text-[#182845] placeholder:text-[#526179]/60 focus:bg-white focus:outline-none focus:ring-2 sm:text-[15px] ${
                              fieldErrors.city_area
                                ? "border-[#C8102E] focus:ring-[#C8102E]/20"
                                : "border-[#E5E9F0] focus:border-[#2F3E67] focus:ring-[#2F3E67]/15"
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
                        className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#F4B52D] px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-[#182845] shadow-xs transition hover:bg-[#f7c04a] hover:shadow-[0_8px_20px_rgba(244,181,45,0.3)] disabled:opacity-75 sm:text-base"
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

                    <div className="mt-3.5">
                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tabular-nums inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#25A244]/30 bg-[#E3F7EA]/75 px-5 py-2.5 text-sm font-bold text-[#182845] transition hover:bg-[#E3F7EA] sm:text-[15px]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#25A244]" />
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
      </div>
    </section>
  );
}
