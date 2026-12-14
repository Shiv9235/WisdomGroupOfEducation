"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import CourseExplorer from "@/components/CourseExplorer";
import FloatingSocialDock from "@/components/FloatingSocialDock";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HowWeWork from "@/components/HowWeWork";
import Navbar from "@/components/Navbar";
import ReferralSection from "@/components/ReferralSection";
import ServicesGrid from "@/components/ServicesGrid";
import UniversityGridSection from "@/components/UniversityGridSection";
import UniversityLogoMarquee from "@/components/UniversityLogoMarquee";
import type { LeadGateContext } from "@/components/modals/LeadGateModal";
import type { PartnerUniversity } from "@/data/universities";

const LeadGateModal = dynamic(
  () => import("@/components/modals/LeadGateModal"),
  { ssr: false }
);
const ScholarshipPopup = dynamic(
  () => import("@/components/modals/ScholarshipPopup"),
  { ssr: false }
);
import {
  isLeadSubmittedInSession,
  LEAD_SUBMITTED_EVENT,
} from "@/lib/leadWebhook";

export default function LandingPageClient({
  studentGallery,
}: {
  studentGallery?: React.ReactNode;
}) {
  const [gateContext, setGateContext] = useState<LeadGateContext | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(true);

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

  const handleSelectUniversity = useCallback(
    (university: PartnerUniversity) => {
      openGate({
        kind: "university",
        universitySlug: university.slug,
        universityName: university.name,
      });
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
      <Navbar onOpenCounseling={handleOpenCounseling} />

      <main>
        <HeroSection />
        <UniversityLogoMarquee onSelectUniversity={handleSelectUniversity} />
        <UniversityGridSection
          onSelectUniversity={handleSelectUniversity}
          isUnlocked={isUnlocked}
        />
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
        {studentGallery}
        <ReferralSection onOpenReferralModal={handleOpenReferralModal} />
      </main>

      <Footer />

      <FloatingSocialDock />

      {gateContext ? (
        <LeadGateModal
          gateContext={gateContext}
          isUnlocked={isUnlocked}
          onClose={() => setGateContext(null)}
        />
      ) : null}

      <ScholarshipPopup hasOtherModalOpen={Boolean(gateContext)} />
    </>
  );
}
