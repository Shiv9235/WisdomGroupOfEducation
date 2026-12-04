"use client";

import { useCallback, useEffect, useState } from "react";
import CourseExplorer from "@/components/CourseExplorer";
import FloatingSocialDock from "@/components/FloatingSocialDock";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HowWeWork from "@/components/HowWeWork";
import MobileStickyBar from "@/components/MobileStickyBar";
import Navbar from "@/components/Navbar";
import OfficeTrustFaq from "@/components/OfficeTrustFaq";
import ReferralSection from "@/components/ReferralSection";
import ServicesGrid from "@/components/ServicesGrid";
import LeadGateModal, {
  LeadGateContext,
} from "@/components/modals/LeadGateModal";
import ScholarshipPopup from "@/components/modals/ScholarshipPopup";
import {
  isLeadSubmittedInSession,
  LEAD_SUBMITTED_EVENT,
} from "@/lib/leadWebhook";

export default function LandingPageClient() {
  const [gateContext, setGateContext] = useState<LeadGateContext | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    const syncUnlocked = () => {
      if (isLeadSubmittedInSession()) {
        setIsUnlocked(true);
      }
    };

    const rafId = window.requestAnimationFrame(syncUnlocked);
    window.addEventListener(LEAD_SUBMITTED_EVENT, syncUnlocked);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener(LEAD_SUBMITTED_EVENT, syncUnlocked);
    };
  }, []);

  const openGate = useCallback((next: LeadGateContext) => {
    if (isLeadSubmittedInSession()) {
      setIsUnlocked(true);
    }
    setGateContext(next);
  }, []);

  const handleSelectCourse = useCallback(
    (courseName: string) => {
      openGate({ kind: "course", courseName });
    },
    [openGate]
  );

  const handleSelectService = useCallback(
    (serviceId: string, serviceTitle: string) => {
      openGate({ kind: "service", serviceId, serviceTitle });
    },
    [openGate]
  );

  const handleOpenCounseling = useCallback(() => {
    openGate({ kind: "counseling" });
  }, [openGate]);

  const handleOpenReferralModal = useCallback(() => {
    openGate({ kind: "referral" });
  }, [openGate]);

  const handleNavigateCourses = useCallback(
    (targetUrl: string) => {
      openGate({ kind: "navigate", targetUrl });
    },
    [openGate]
  );

  return (
    <>
      <Navbar
        onOpenCounseling={handleOpenCounseling}
        onNavigateCourses={handleNavigateCourses}
        isUnlocked={isUnlocked}
      />

      <main>
        <HeroSection onSelectCourse={handleSelectCourse} />
        <HowWeWork />
        <ServicesGrid
          onSelectService={handleSelectService}
          isUnlocked={isUnlocked}
        />
        <CourseExplorer
          onSelectCourse={handleSelectCourse}
          onExploreAllCourses={handleNavigateCourses}
          isUnlocked={isUnlocked}
        />
        <ReferralSection onOpenReferralModal={handleOpenReferralModal} />
        <OfficeTrustFaq />
      </main>

      <Footer
        onSelectCourse={handleSelectCourse}
        onOpenFooterCounseling={handleOpenCounseling}
        onNavigatePage={handleNavigateCourses}
        isUnlocked={isUnlocked}
      />

      <MobileStickyBar />

      <FloatingSocialDock />

      <LeadGateModal
        gateContext={gateContext}
        isUnlocked={isUnlocked}
        onClose={() => setGateContext(null)}
      />

      <ScholarshipPopup hasOtherModalOpen={Boolean(gateContext)} />
    </>
  );
}
