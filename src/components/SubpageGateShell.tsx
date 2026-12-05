"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Lock } from "lucide-react";
import FloatingSocialDock from "@/components/FloatingSocialDock";
import Footer from "@/components/Footer";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import MobileStickyBar from "@/components/MobileStickyBar";
import Navbar from "@/components/Navbar";
import LeadGateModal, {
  LeadGateContext,
} from "@/components/modals/LeadGateModal";
import ScholarshipPopup from "@/components/modals/ScholarshipPopup";
import {
  isLeadSubmittedInSession,
  LEAD_SUBMITTED_EVENT,
} from "@/lib/leadWebhook";

interface MandatoryGateDialogProps {
  title: string;
  description: string;
  submitLabel: string;
  onUnlocked: () => void;
}

/**
 * Shared credential verification overlay rendered after client hydration
 * whenever an internal page is opened before lead verification in the session.
 */
export function MandatoryGateDialog({
  title,
  description,
  submitLabel,
  onUnlocked,
}: MandatoryGateDialogProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wge-subpage-gate-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/85 p-4 backdrop-blur-md"
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E7E0D5] border-t-4 border-t-[#F5B700] bg-white p-5 shadow-2xl sm:p-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B700]/25 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#111111]">
          <Lock className="h-3.5 w-3.5 text-[#D99B00]" />
          STUDENT VERIFICATION REQUIRED
        </span>

        <h2
          id="wge-subpage-gate-title"
          className="mt-3 font-editorial text-xl font-bold leading-snug text-[#111111]"
        >
          {title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
          {description}
        </p>

        <div className="mt-5 border-t border-[#E7E0D5] pt-4">
          <LeadCaptureForm
            leadType="counseling"
            sourceSection="feature_gate_modal"
            compact
            submitLabel={submitLabel}
            onSubmitted={onUnlocked}
          />
        </div>

        <div className="mt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] underline underline-offset-4 hover:text-[#D99B00]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

interface SubpageGateShellProps {
  gateTitle?: string;
  gateDescription?: string;
  gateSubmitLabel?: string;
  children: React.ReactNode;
}

/**
 * Shared subpage shell supplying site chrome, gated navigation handlers,
 * and mandatory credential verification for SEO sitelink pages.
 */
export default function SubpageGateShell({
  gateTitle = "Login / Verify Details to Continue",
  gateDescription = "Enter your details once to access all Wisdom Group of Education (Wisdom Jaipur) pages, courses, and scholarship guidance.",
  gateSubmitLabel = "Verify & Continue",
  children,
}: SubpageGateShellProps) {
  const [gateContext, setGateContext] = useState<LeadGateContext | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const syncState = () => {
      if (isLeadSubmittedInSession()) {
        setIsUnlocked(true);
      }
      setAuthChecked(true);
    };

    const rafId = window.requestAnimationFrame(syncState);
    const handleSubmitted = () => {
      setIsUnlocked(true);
      setAuthChecked(true);
    };
    window.addEventListener(LEAD_SUBMITTED_EVENT, handleSubmitted);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener(LEAD_SUBMITTED_EVENT, handleSubmitted);
    };
  }, []);

  const handleSelectCourse = useCallback((courseName: string) => {
    if (isLeadSubmittedInSession()) setIsUnlocked(true);
    setGateContext({ kind: "course", courseName });
  }, []);

  const handleOpenCounseling = useCallback(() => {
    if (isLeadSubmittedInSession()) setIsUnlocked(true);
    setGateContext({ kind: "counseling" });
  }, []);

  const handleNavigatePage = useCallback((targetUrl: string) => {
    if (isLeadSubmittedInSession()) setIsUnlocked(true);
    setGateContext({ kind: "navigate", targetUrl });
  }, []);

  const showMandatoryGate = authChecked && !isUnlocked;

  return (
    <>
      <Navbar
        onOpenCounseling={handleOpenCounseling}
        onNavigateCourses={handleNavigatePage}
        isUnlocked={isUnlocked}
      />

      <main className="bg-[#FAF7F2]">{children}</main>

      <Footer
        onSelectCourse={handleSelectCourse}
        onOpenFooterCounseling={handleOpenCounseling}
        onNavigatePage={handleNavigatePage}
        isUnlocked={isUnlocked}
      />

      <MobileStickyBar />

      <FloatingSocialDock />

      {showMandatoryGate && (
        <MandatoryGateDialog
          title={gateTitle}
          description={gateDescription}
          submitLabel={gateSubmitLabel}
          onUnlocked={() => setIsUnlocked(true)}
        />
      )}

      <LeadGateModal
        gateContext={gateContext}
        isUnlocked={isUnlocked}
        onClose={() => setGateContext(null)}
      />

      <ScholarshipPopup
        hasOtherModalOpen={Boolean(gateContext) || showMandatoryGate}
      />
    </>
  );
}
