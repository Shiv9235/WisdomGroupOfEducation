"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Award,
  Building2,
  CheckCircle2,
  FileText,
  Gift,
  GraduationCap,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Unlock,
  X,
} from "lucide-react";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import { COURSES } from "@/data/courses";
import { buildWhatsAppUrl, CORE_SERVICES, SITE_CONFIG } from "@/data/siteConfig";
import { PARTNER_UNIVERSITIES } from "@/data/universities";
import { LeadType, SourceSection } from "@/lib/leadWebhook";

export type LeadGateContext =
  | {
      kind: "course";
      courseName: string;
    }
  | {
      kind: "service";
      serviceId: string;
      serviceTitle: string;
    }
  | {
      kind: "university";
      universitySlug: string;
      universityName: string;
    }
  | {
      kind: "navigate";
      targetUrl: string;
    }
  | {
      kind: "counseling";
    }
  | {
      kind: "referral";
    };

interface LeadGateModalProps {
  gateContext: LeadGateContext | null;
  isUnlocked: boolean;
  onClose: () => void;
}

function LeadGateModalDialog({
  gateContext,
  isUnlocked,
  onClose,
}: {
  gateContext: LeadGateContext;
  isUnlocked: boolean;
  onClose: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const courseObj =
    gateContext.kind === "course"
      ? COURSES.find((c) => c.name === gateContext.courseName)
      : undefined;

  const serviceObj =
    gateContext.kind === "service"
      ? CORE_SERVICES.find((s) => s.id === gateContext.serviceId)
      : undefined;

  const universityObj =
    gateContext.kind === "university"
      ? PARTNER_UNIVERSITIES.find((u) => u.slug === gateContext.universitySlug)
      : undefined;

  const isReferral = gateContext.kind === "referral";
  const isNavigate = gateContext.kind === "navigate";

  const leadType: LeadType = isReferral ? "referral" : "counseling";
  const sourceSection: SourceSection = isReferral
    ? "referral_section"
    : "feature_gate_modal";

  const badgeText =
    gateContext.kind === "course"
      ? `REGULAR COURSE • ${gateContext.courseName}`
      : gateContext.kind === "service"
        ? `FREE WGE DESK • ${gateContext.serviceTitle.toUpperCase()}`
        : gateContext.kind === "university"
          ? `PARTNER UNIVERSITY • 2027–28`
          : isNavigate
            ? "STUDENT VERIFICATION REQUIRED"
            : isReferral
              ? "REFER & EARN INCENTIVES"
              : "FREE 1-ON-1 COUNSELING • 2027–28";

  const title =
    gateContext.kind === "course"
      ? `Unlock Fee Structure, Universities & Scholarship for ${gateContext.courseName}`
      : gateContext.kind === "service"
        ? `Access Free ${gateContext.serviceTitle} — R-Tech Mall, Jagatpura Desk`
        : gateContext.kind === "university"
          ? `Check Fee Structure, Scholarships & 2027–28 Brochure for ${gateContext.universityName}`
          : isNavigate
            ? "Login / Verify Details to Access All Courses"
            : isReferral
              ? "Refer Students & Earn Attractive Incentives"
              : "Compare Universities & Check 2027–28 Eligibility";

  const subtitle =
    gateContext.kind === "course"
      ? `Enter your details once to unlock university comparisons, fee breakdowns, and merit scholarships for ${gateContext.courseName}.`
      : gateContext.kind === "service"
        ? `Submit your details to access ${gateContext.serviceTitle} directly with our R-Tech Mall, Jagatpura counselors.`
        : gateContext.kind === "university"
          ? `Submit your details once to unlock 2027–28 regular degree fees, brochure access, and merit scholarship eligibility for ${gateContext.universityName}.`
          : isNavigate
            ? "Enter your name, WhatsApp number, preferred course, and city once to unlock our complete courses directory."
            : isReferral
              ? "Submit your contact details and the student's preferred regular course."
              : "Get unbiased regular university comparisons, eligibility checks, and scholarship guidance in Jaipur.";

  const Icon = isReferral
    ? Gift
    : isNavigate
      ? Lock
      : gateContext.kind === "course"
        ? Award
        : gateContext.kind === "service"
          ? ShieldCheck
          : gateContext.kind === "university"
            ? Building2
            : GraduationCap;

  const unlockedWhatsAppUrl =
    gateContext.kind === "course"
      ? buildWhatsAppUrl(
          `Hello WGE Team, I unlocked details for ${gateContext.courseName} on wisdomjaipur.com. Please share university fees & scholarship options.`
        )
      : gateContext.kind === "service"
        ? buildWhatsAppUrl(
            `Hello WGE Team, I want to access ${gateContext.serviceTitle} at your R-Tech Mall, Jagatpura desk.`
          )
        : gateContext.kind === "university"
          ? buildWhatsAppUrl(
              `Hello WGE Team, I unlocked details for ${gateContext.universityName} on wisdomjaipur.com. Please share 2027-28 fee structure & scholarship details.`
            )
          : buildWhatsAppUrl(
              "Hello WGE Team, I would like 2027-28 regular college admission counseling."
            );

  const showUnlockedView = isUnlocked && !isReferral && !isNavigate;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wge-gate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141C34]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-[94vw] max-w-lg overflow-y-auto rounded-[20px] border border-[#E5E9F0] border-t-4 border-t-[#F4B52D] bg-white p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full text-[#526179] transition hover:bg-[#F7F8FA] hover:text-[#182845]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D3] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#B87305]">
            {showUnlockedView ? (
              <Unlock className="h-3.5 w-3.5 text-[#1A8C4D]" />
            ) : (
              <Icon className="h-3.5 w-3.5 text-[#B87305]" />
            )}
            {showUnlockedView ? `UNLOCKED • ${badgeText}` : badgeText}
          </span>

          <h3
            id="wge-gate-modal-title"
            className="mt-3 font-editorial text-xl font-extrabold leading-snug text-[#182845]"
          >
            {showUnlockedView
              ? gateContext.kind === "course"
                ? `${gateContext.courseName} — Unlocked Counseling & Eligibility Guide`
                : gateContext.kind === "service"
                  ? `${gateContext.serviceTitle} — Jagatpura Desk Access`
                  : gateContext.kind === "university"
                    ? `${gateContext.universityName} — Unlocked 2027–28 Desk`
                    : "Request Submitted — Counseling Desk Unlocked"
              : title}
          </h3>

          {!showUnlockedView && (
            <p className="mt-1.5 text-sm leading-relaxed text-[#526179]">
              {subtitle}
            </p>
          )}
        </div>

        <div className="mt-5 border-t border-[#E5E9F0] pt-4">
          {showUnlockedView ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#25A244]/30 bg-[#E3F7EA]/80 p-4 text-sm text-[#182845]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1A8C4D]" />
                  <div className="space-y-1">
                    <p className="font-bold">
                      Thank You! Your Request is Confirmed
                    </p>
                    <p className="text-xs leading-relaxed text-[#526179]">
                      Someone from our team will contact you soon. All regular
                      course &amp; desk options are unlocked for this session.
                    </p>
                  </div>
                </div>
              </div>

              {courseObj && (
                <div className="space-y-2.5 rounded-xl border border-[#E5E9F0] bg-[#F7F8FA] p-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-editorial text-base font-extrabold text-[#182845]">
                      {courseObj.name} — {courseObj.fullTitle}
                    </span>
                    <span className="rounded-full bg-[#1C2747] px-2.5 py-0.5 text-[11px] font-bold text-[#F4B52D]">
                      {courseObj.level} • {courseObj.duration}
                    </span>
                  </div>
                  <p className="text-xs text-[#526179]">
                    <strong>Stream:</strong> {courseObj.category} (Offline /
                    Full-Time Regular Campus Mode)
                  </p>
                  <ul className="space-y-1.5 pt-1 text-xs text-[#182845]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1A8C4D]" />
                      Compare UGC / AICTE / PCI / BCI-approved private
                      universities for {courseObj.name}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1A8C4D]" />
                      2027–28 tuition fee structure + merit/category scholarship
                      eligibility review
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1A8C4D]" />
                      Direct admission documentation &amp; placement support
                    </li>
                  </ul>
                </div>
              )}

              {serviceObj && (
                <div className="space-y-2 rounded-xl border border-[#E5E9F0] bg-[#F7F8FA] p-4 text-sm">
                  <p className="font-editorial text-base font-extrabold text-[#182845]">
                    {serviceObj.title}
                  </p>
                  <p className="text-xs leading-relaxed text-[#526179]">
                    {serviceObj.description}
                  </p>
                  <p className="flex items-start gap-1.5 pt-1 text-xs font-semibold text-[#182845]">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B87305]" />
                    <span>Office: {SITE_CONFIG.address}</span>
                  </p>
                </div>
              )}

              {universityObj && (
                <div className="space-y-2.5 rounded-xl border border-[#E5E9F0] bg-[#F7F8FA] p-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-editorial text-base font-extrabold text-[#182845]">
                      {universityObj.name}
                    </span>
                    <span className="rounded-full bg-[#1C2747] px-2.5 py-0.5 text-[11px] font-bold text-[#F4B52D]">
                      {universityObj.accreditation}
                    </span>
                  </div>
                  <p className="flex items-center gap-1.5 text-xs text-[#526179]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B87305]" />
                    <span>{universityObj.location}</span>
                  </p>
                  <p className="text-xs text-[#526179]">
                    <strong>Programs:</strong>{" "}
                    {universityObj.popularPrograms.join(", ")}
                  </p>
                  {universityObj.brochureUrl && (
                    <a
                      href={universityObj.brochureUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#F4B52D] px-4 py-2 text-xs font-extrabold text-[#182845] transition hover:bg-[#f7c04a]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Download Official Brochure PDF
                    </a>
                  )}
                </div>
              )}

              {!courseObj && !serviceObj && !universityObj && (
                <div className="space-y-2 rounded-xl border border-[#E5E9F0] bg-[#F7F8FA] p-4 text-xs text-[#526179]">
                  <p className="font-bold text-[#182845]">
                    Direct Counseling Desk — {SITE_CONFIG.brandTitle}
                  </p>
                  <p>Office: {SITE_CONFIG.address}</p>
                  <p>
                    100% Free 1-on-1 university shortlisting, scholarship
                    assessment, and regular admission support.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="tabular-nums inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#2F3E67] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#26365D]"
                >
                  <Phone className="h-4 w-4 text-[#F4B52D]" />
                  Call {SITE_CONFIG.phoneDisplay}
                </a>

                <a
                  href={unlockedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#25A244] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1f8d3a]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#E5E9F0] bg-white px-4 py-2.5 text-sm font-bold text-[#182845] transition hover:bg-[#F7F8FA]"
              >
                Close
              </button>
            </div>
          ) : (
            <LeadCaptureForm
              leadType={leadType}
              sourceSection={sourceSection}
              initialCourse={
                gateContext.kind === "course" ? gateContext.courseName : ""
              }
              messageLabel={
                gateContext.kind === "service"
                  ? "Selected Service Context"
                  : gateContext.kind === "university"
                    ? "Selected University"
                    : undefined
              }
              messagePlaceholder={
                gateContext.kind === "university"
                  ? gateContext.universityName
                  : undefined
              }
              showCityField={!isReferral}
              compact
              onCloseModal={onClose}
              onSubmitted={() => {
                if (isNavigate) {
                  onClose();
                  router.push(gateContext.targetUrl);
                }
              }}
              submitLabel={
                isReferral
                  ? "Submit Student Referral"
                  : isNavigate
                    ? "Verify & Access All Courses"
                    : gateContext.kind === "course"
                      ? `Unlock ${gateContext.courseName} Fees & Scholarship`
                      : gateContext.kind === "service"
                        ? `Access Free ${gateContext.serviceTitle}`
                        : gateContext.kind === "university"
                          ? `Unlock ${gateContext.universityName} Fees & Brochure`
                          : "Unlock University Comparison & Eligibility"
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default function LeadGateModal({
  gateContext,
  isUnlocked,
  onClose,
}: LeadGateModalProps) {
  if (!gateContext) return null;

  const keySuffix =
    gateContext.kind === "course"
      ? gateContext.courseName
      : gateContext.kind === "service"
        ? gateContext.serviceId
        : gateContext.kind === "navigate"
          ? gateContext.targetUrl
          : gateContext.kind;

  return (
    <LeadGateModalDialog
      key={`${gateContext.kind}-${keySuffix}-${isUnlocked ? "unlocked" : "locked"}`}
      gateContext={gateContext}
      isUnlocked={isUnlocked}
      onClose={onClose}
    />
  );
}
