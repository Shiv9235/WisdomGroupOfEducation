"use client";

import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { COURSE_GROUPS } from "@/data/courses";
import { SITE_CONFIG } from "@/data/siteConfig";
import { useLeadForm } from "@/hooks/useLeadForm";
import { LeadType, SourceSection } from "@/lib/leadWebhook";

interface LeadCaptureFormProps {
  leadType: LeadType;
  sourceSection: SourceSection;
  initialCourse?: string;
  hideCourseField?: boolean;
  showMessageField?: boolean;
  showCityField?: boolean;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  compact?: boolean;
  darkSurface?: boolean;
  onCourseChange?: (course: string) => void;
  onCloseModal?: () => void;
  onSubmitted?: () => void;
}

export default function LeadCaptureForm({
  leadType,
  sourceSection,
  initialCourse = "",
  hideCourseField = false,
  showMessageField = false,
  showCityField = true,
  messageLabel = "12th / Graduation % or Question (Optional)",
  messagePlaceholder = "e.g. 78% in 12th PCM, looking for Jaipur campus",
  submitLabel = "Get Free Fee & Scholarship Details",
  compact = false,
  darkSurface = false,
  onCourseChange,
  onCloseModal,
  onSubmitted,
}: LeadCaptureFormProps) {
  const isReferral = leadType === "referral";

  const {
    values,
    fieldErrors,
    isSubmitting,
    isSuccess,
    errorMessage,
    submittedData,
    whatsappSuccessUrl,
    setField,
    handleSubmit,
    resetForm,
  } = useLeadForm({
    leadType,
    sourceSection,
    initialCourse,
    requireCity: showCityField,
    onSuccess: onSubmitted,
  });

  const labelTextClass = darkSurface ? "text-slate-100" : "text-[#0F172A]";
  const baseInputClass =
    "w-full min-h-[44px] rounded-xl border bg-[#FAF7F2]/60 px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 disabled:bg-slate-100 disabled:text-slate-700";

  const getBorderClass = (hasError?: string) =>
    hasError
      ? "border-[#C8102E] focus:border-[#C8102E] focus:ring-[#C8102E]/20"
      : "border-[#E7E0D5] focus:border-[#0F1E4A] focus:ring-[#D99B00]/30";

  if (isSuccess && submittedData) {
    return (
      <div
        className={`rounded-xl border p-5 sm:p-6 ${
          darkSurface
            ? "border-emerald-400/40 bg-white/10 text-white"
            : "border-emerald-200 bg-emerald-50/90 text-[#0F172A]"
        }`}
      >
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 ring-1 ring-emerald-300">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <div className="space-y-1.5">
            <h4 className="font-editorial text-lg font-extrabold leading-snug">
              Thank You! Your Request is Confirmed
            </h4>
            <p
              className={`text-sm font-bold ${
                darkSurface ? "text-emerald-300" : "text-emerald-800"
              }`}
            >
              Someone from our team will contact you soon.
            </p>
            <p
              className={`text-xs leading-relaxed ${
                darkSurface ? "text-slate-200" : "text-[#475569]"
              }`}
            >
              Our admission counselor at R-Tech Mall, Jagatpura, Jaipur will
              reach out shortly with university options, fee structure, and
              scholarship details.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={whatsappSuccessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tabular-nums inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#15803D]"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp Now
          </a>

          {onCloseModal ? (
            <button
              type="button"
              onClick={onCloseModal}
              className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
                darkSurface
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                  : "border-[#E7E0D5] bg-white text-[#0F172A] hover:bg-[#FAF7F2]"
              }`}
            >
              Close
            </button>
          ) : isReferral ? (
            <button
              type="button"
              onClick={resetForm}
              className={`inline-flex min-h-[40px] items-center justify-center text-xs font-bold underline underline-offset-4 ${
                darkSurface
                  ? "text-slate-200 hover:text-white"
                  : "text-[#0F1E4A] hover:text-[#D99B00]"
              }`}
            >
              Refer Another Student
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
      {/* Hidden Honeypot Anti-Spam Field */}
      <input
        type="text"
        name="company_website"
        value={values.company_website}
        onChange={(e) => setField("company_website", e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {/* Non-Blocking Error Banner with Pre-filled WhatsApp Fallback */}
      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-[#C8102E]/35 bg-red-50 p-3.5 text-sm text-[#7F1D1D]"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E]" />
            <div className="space-y-1.5">
              <p className="font-semibold leading-snug">{errorMessage}</p>
              <a
                href={whatsappSuccessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-nums inline-flex items-center gap-1.5 font-bold text-[#C8102E] underline underline-offset-4 hover:text-[#991B1B]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#16A34A]" />
                Couldn&apos;t submit right now? Tap here to send details
                directly on WhatsApp ({SITE_CONFIG.phoneDisplay})
              </a>
            </div>
          </div>
        </div>
      )}

      {isReferral && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${sourceSection}-referrer-name`}
              className={`mb-1 block text-xs font-bold uppercase tracking-wide ${labelTextClass}`}
            >
              Your Name <span className="text-[#C8102E]">*</span>
            </label>
            <input
              id={`${sourceSection}-referrer-name`}
              type="text"
              required
              value={values.referrer_name}
              onChange={(e) => setField("referrer_name", e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className={`${baseInputClass} ${getBorderClass(fieldErrors.referrer_name)}`}
            />
            {fieldErrors.referrer_name && (
              <p className="mt-1 text-xs font-semibold text-[#C8102E]">
                {fieldErrors.referrer_name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${sourceSection}-referrer-phone`}
              className={`mb-1 block text-xs font-bold uppercase tracking-wide ${labelTextClass}`}
            >
              Your WhatsApp / Mobile <span className="text-[#C8102E]">*</span>
            </label>
            <div className="flex items-stretch">
              <span className="tabular-nums inline-flex items-center rounded-l-xl border border-r-0 border-[#E7E0D5] bg-[#FAF7F2] px-3 text-sm font-bold text-[#0F1E4A]">
                +91
              </span>
              <input
                id={`${sourceSection}-referrer-phone`}
                type="tel"
                inputMode="numeric"
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                required
                value={values.referrer_phone}
                onChange={(e) => setField("referrer_phone", e.target.value)}
                placeholder="10-digit mobile"
                className={`${baseInputClass} rounded-l-none ${getBorderClass(fieldErrors.referrer_phone)}`}
              />
            </div>
            {fieldErrors.referrer_phone && (
              <p className="mt-1 text-xs font-semibold text-[#C8102E]">
                {fieldErrors.referrer_phone}
              </p>
            )}
          </div>
        </div>
      )}

      <div
        className={
          compact ? "space-y-3" : "grid grid-cols-1 gap-3 sm:grid-cols-2"
        }
      >
        <div>
          <label
            htmlFor={`${sourceSection}-full-name`}
            className={`mb-1 block text-xs font-bold uppercase tracking-wide ${labelTextClass}`}
          >
            {isReferral ? "Student's Full Name" : "Full Name"}{" "}
            <span className="text-[#C8102E]">*</span>
          </label>
          <input
            id={`${sourceSection}-full-name`}
            type="text"
            required
            value={values.full_name}
            onChange={(e) => setField("full_name", e.target.value)}
            placeholder={
              isReferral ? "Student's full name" : "Enter student / parent name"
            }
            className={`${baseInputClass} ${getBorderClass(fieldErrors.full_name)}`}
          />
          {fieldErrors.full_name && (
            <p className="mt-1 text-xs font-semibold text-[#C8102E]">
              {fieldErrors.full_name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${sourceSection}-phone`}
            className={`mb-1 block text-xs font-bold uppercase tracking-wide ${labelTextClass}`}
          >
            {isReferral ? "Student's Mobile Number" : "WhatsApp / Mobile Number"}{" "}
            <span className="text-[#C8102E]">*</span>
          </label>
          <div className="flex items-stretch">
            <span className="tabular-nums inline-flex items-center rounded-l-xl border border-r-0 border-[#E7E0D5] bg-[#FAF7F2] px-3 text-sm font-bold text-[#0F1E4A]">
              +91
            </span>
            <input
              id={`${sourceSection}-phone`}
              type="tel"
              inputMode="numeric"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              required
              value={values.phone_number}
              onChange={(e) => setField("phone_number", e.target.value)}
              placeholder="10-digit mobile"
              className={`${baseInputClass} rounded-l-none ${getBorderClass(fieldErrors.phone_number)}`}
            />
          </div>
          {fieldErrors.phone_number && (
            <p className="mt-1 text-xs font-semibold text-[#C8102E]">
              {fieldErrors.phone_number}
            </p>
          )}
        </div>
      </div>

      {(!hideCourseField || showCityField) && (
        <div
          className={
            compact || hideCourseField || !showCityField
              ? "space-y-3"
              : "grid grid-cols-1 gap-3 sm:grid-cols-2"
          }
        >
          {!hideCourseField && (
            <div>
              <label
                htmlFor={`${sourceSection}-course`}
                className={`mb-1 block text-xs font-bold uppercase tracking-wide ${labelTextClass}`}
              >
                {isReferral
                  ? "Course Student Wants to Join"
                  : "Interested Course"}{" "}
                <span className="text-[#C8102E]">*</span>
              </label>
              <select
                id={`${sourceSection}-course`}
                required
                value={values.course_interest}
                onChange={(e) => {
                  setField("course_interest", e.target.value);
                  onCourseChange?.(e.target.value);
                }}
                className={`${baseInputClass} ${getBorderClass(fieldErrors.course_interest)}`}
              >
                <option value="">Select Regular Course</option>
                {COURSE_GROUPS.map((group) => (
                  <optgroup key={group.category} label={group.category}>
                    {group.courses.map((course) => (
                      <option key={course.name} value={course.name}>
                        {course.name} — {course.fullTitle}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {fieldErrors.course_interest && (
                <p className="mt-1 text-xs font-semibold text-[#C8102E]">
                  {fieldErrors.course_interest}
                </p>
              )}
            </div>
          )}

          {showCityField && (
            <div>
              <label
                htmlFor={`${sourceSection}-city`}
                className={`mb-1 block text-xs font-bold uppercase tracking-wide ${labelTextClass}`}
              >
                City / Area <span className="text-[#C8102E]">*</span>
              </label>
              <input
                id={`${sourceSection}-city`}
                type="text"
                required
                value={values.city_area}
                onChange={(e) => setField("city_area", e.target.value)}
                placeholder="Jagatpura, Jaipur, Kota, Sikar"
                className={`${baseInputClass} ${getBorderClass(fieldErrors.city_area)}`}
              />
              {fieldErrors.city_area && (
                <p className="mt-1 text-xs font-semibold text-[#C8102E]">
                  {fieldErrors.city_area}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {showMessageField && (
        <div>
          <label
            htmlFor={`${sourceSection}-message`}
            className={`mb-1 block text-xs font-bold uppercase tracking-wide ${labelTextClass}`}
          >
            {messageLabel}
          </label>
          <input
            id={`${sourceSection}-message`}
            type="text"
            value={values.message}
            onChange={(e) => setField("message", e.target.value)}
            placeholder={messagePlaceholder}
            className={`${baseInputClass} border-[#E7E0D5] focus:border-[#0F1E4A] focus:ring-[#D99B00]/30`}
          />
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5B700] px-5 py-3 text-base font-bold text-[#091332] shadow-sm transition hover:bg-[#D99B00] focus:outline-none focus:ring-2 focus:ring-[#F5B700] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-75"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting Request...
          </>
        ) : (
          <>
            <span>{submitLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
