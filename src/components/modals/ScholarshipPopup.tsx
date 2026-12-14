"use client";

import { useEffect, useRef, useState } from "react";
import { Award, X } from "lucide-react";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import {
  isLeadSubmittedInSession,
  LEAD_SUBMITTED_EVENT,
} from "@/lib/leadWebhook";

interface ScholarshipPopupProps {
  hasOtherModalOpen: boolean;
}

const POPUP_SHOWN_KEY = "wge_scholarship_popup_seen";

function hasPopupBeenShown(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return (
      localStorage.getItem(POPUP_SHOWN_KEY) === "true" ||
      sessionStorage.getItem(POPUP_SHOWN_KEY) === "true"
    );
  } catch {
    return false;
  }
}

function markPopupAsShown(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(POPUP_SHOWN_KEY, "true");
    sessionStorage.setItem(POPUP_SHOWN_KEY, "true");
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export default function ScholarshipPopup({
  hasOtherModalOpen,
}: ScholarshipPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const timerRef = useRef<number | null>(null);
  const otherModalRef = useRef(hasOtherModalOpen);

  useEffect(() => {
    otherModalRef.current = hasOtherModalOpen;
  }, [hasOtherModalOpen]);

  const clearPendingTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const scheduleOpen = (delayMs: number) => {
      clearPendingTimer();
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        if (isLeadSubmittedInSession() || hasPopupBeenShown()) {
          return;
        }
        if (otherModalRef.current) {
          // Wait briefly if the visitor currently has another modal open
          scheduleOpen(2000);
          return;
        }
        markPopupAsShown();
        setIsOpen(true);
      }, delayMs);
    };

    if (!isLeadSubmittedInSession() && !hasPopupBeenShown()) {
      // Show once 5 seconds after first landing
      scheduleOpen(5000);
    }

    const handleLeadSubmitted = () => {
      markPopupAsShown();
      clearPendingTimer();
    };

    window.addEventListener(LEAD_SUBMITTED_EVENT, handleLeadSubmitted);

    return () => {
      clearPendingTimer();
      window.removeEventListener(LEAD_SUBMITTED_EVENT, handleLeadSubmitted);
    };
  }, []);

  const handleDismiss = () => {
    markPopupAsShown();
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleDismiss();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wge-scholarship-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141C34]/75 p-4 backdrop-blur-xs"
      onClick={handleDismiss}
    >
      <div
        className="wge-gold-glow relative max-h-[90dvh] w-[94vw] max-w-lg overflow-y-auto rounded-[20px] border-2 border-[#E5E9F0] border-t-4 border-t-[#F4B52D] bg-white p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close scholarship popup"
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full text-[#526179] transition hover:bg-[#F7F8FA] hover:text-[#182845]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4B52D] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#182845]">
            <Award className="h-3.5 w-3.5" />
            2027–28 MERIT SCHOLARSHIP &amp; DIRECT ADMISSION
          </span>

          <h3
            id="wge-scholarship-popup-title"
            className="mt-3 font-editorial text-xl font-extrabold leading-snug text-[#182845]"
          >
            Check Your 2027–28 Merit Scholarship &amp; Fee-Waiver Eligibility
          </h3>

          <p className="mt-1.5 text-sm leading-relaxed text-[#526179]">
            Unlock personalized university options, regular degree fees, and
            scholarship waivers from our R-Tech Mall, Jagatpura counselors.
          </p>
        </div>

        <div className="mt-5 border-t border-[#E5E9F0] pt-4">
          <LeadCaptureForm
            leadType="scholarship"
            sourceSection="scholarship_popup"
            compact
            submitLabel="Unlock Scholarship & Fee Details"
            onCloseModal={() => setIsOpen(false)}
          />
        </div>

        <div className="mt-3 text-center">
          <button
            type="button"
            onClick={handleDismiss}
            className="min-h-[36px] text-xs font-semibold text-[#526179] underline underline-offset-4 hover:text-[#182845]"
          >
            No thanks, I&apos;ll explore courses first
          </button>
        </div>
      </div>
    </div>
  );
}
