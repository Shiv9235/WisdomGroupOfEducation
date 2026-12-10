"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";
import FloatingSocialDock from "@/components/FloatingSocialDock";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SubpageBanner from "@/components/SubpageBanner";
import UniversityCard from "@/components/UniversityCard";
import LeadGateModal, {
  LeadGateContext,
} from "@/components/modals/LeadGateModal";
import ScholarshipPopup from "@/components/modals/ScholarshipPopup";
import {
  filterPartnerUniversities,
  PARTNER_UNIVERSITIES,
  PartnerUniversity,
} from "@/data/universities";
import {
  isLeadSubmittedInSession,
  LEAD_SUBMITTED_EVENT,
} from "@/lib/leadWebhook";

const ITEMS_PER_PAGE = 9;

export default function UniversitiesDirectoryClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [gateContext, setGateContext] = useState<LeadGateContext | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    const syncState = () => {
      if (isLeadSubmittedInSession()) {
        setIsUnlocked(true);
      }
      const params = new URLSearchParams(window.location.search);
      const urlPage = Number.parseInt(params.get("page") ?? "", 10);
      if (Number.isFinite(urlPage) && urlPage >= 1) {
        setCurrentPage(urlPage);
      }
    };

    const rafId = window.requestAnimationFrame(syncState);
    const handleSubmitted = () => setIsUnlocked(true);
    window.addEventListener(LEAD_SUBMITTED_EVENT, handleSubmitted);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener(LEAD_SUBMITTED_EVENT, handleSubmitted);
    };
  }, []);

  const filteredUniversities = useMemo(
    () =>
      filterPartnerUniversities(PARTNER_UNIVERSITIES, {
        searchQuery,
      }),
    [searchQuery]
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUniversities.length / ITEMS_PER_PAGE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedUniversities = useMemo(() => {
    const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredUniversities.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredUniversities, safePage]);

  const handlePageChange = useCallback(
    (newPage: number) => {
      if (newPage < 1 || newPage > totalPages) return;
      setCurrentPage(newPage);

      const url = new URL(window.location.href);
      if (newPage === 1) {
        url.searchParams.delete("page");
      } else {
        url.searchParams.set("page", String(newPage));
      }
      window.history.replaceState(null, "", url.toString());

      window.requestAnimationFrame(() => {
        const el = document.getElementById("universities-directory-grid");
        if (el) {
          const targetTop = Math.max(
            0,
            el.getBoundingClientRect().top + window.scrollY - 120
          );
          window.scrollTo({ top: targetTop, behavior: "smooth" });
        }
      });
    },
    [totalPages]
  );

  const handleSelectUniversity = useCallback((uni: PartnerUniversity) => {
    if (isLeadSubmittedInSession()) setIsUnlocked(true);
    setGateContext({
      kind: "university",
      universitySlug: uni.slug,
      universityName: uni.name,
    });
  }, []);

  const handleOpenCounseling = useCallback(() => {
    if (isLeadSubmittedInSession()) setIsUnlocked(true);
    setGateContext({ kind: "counseling" });
  }, []);

  return (
    <>
      <Navbar onOpenCounseling={handleOpenCounseling} />

      <main className="min-h-screen bg-[#FAF7F2]">
        <SubpageBanner
          title="Explore Partner"
          accentWord="Universities"
          breadcrumbLabel="Universities"
          canonicalPath="/universities"
          subtitle={`Browse ${PARTNER_UNIVERSITIES.length} recognized private universities across Jaipur, Rajasthan, Delhi NCR, Punjab, Gujarat, and India with 2027–28 brochures, merit scholarships, and free 1-on-1 counseling.`}
        />

        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Search Control */}
            <div className="mb-8 rounded-2xl border border-[#D99B00]/35 bg-[#111111] p-4 shadow-xl sm:p-5">
              <div className="relative w-full max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]" />
                <input
                  type="text"
                  placeholder="Search university name, city, or course..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-xl bg-white py-2.5 pl-10 pr-9 text-xs font-medium text-[#111111] placeholder-[#475569] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#F5B700] sm:text-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setCurrentPage(1);
                    }}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#475569] hover:text-[#111111]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Cards Grid */}
            <div id="universities-directory-grid" className="scroll-mt-24">
              {paginatedUniversities.length === 0 ? (
                <div className="royal-card rounded-2xl p-12 text-center">
                  <h2 className="font-editorial text-xl font-bold text-[#111111]">
                    No universities matched your search
                  </h2>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    Reset your search to view all {PARTNER_UNIVERSITIES.length}{" "}
                    partner universities.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setCurrentPage(1);
                    }}
                    className="mt-5 rounded-xl bg-[#F5B700] px-5 py-2.5 text-sm font-extrabold text-[#0A0A0A] transition hover:bg-[#D99B00]"
                  >
                    Reset Search
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {paginatedUniversities.map((uni) => (
                    <UniversityCard
                      key={uni.slug}
                      university={uni}
                      onSelectUniversity={handleSelectUniversity}
                      isUnlocked={isUnlocked}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="relative z-10 mt-10 flex flex-col items-center gap-3">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePageChange(safePage - 1)}
                    disabled={safePage <= 1}
                    aria-label="Previous page"
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1 rounded-xl border border-[#E7E0D5] bg-white px-3.5 py-2 text-xs font-bold text-[#111111] transition hover:border-[#D99B00] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        aria-label={`Page ${pageNum}`}
                        aria-current={safePage === pageNum ? "page" : undefined}
                        className={`min-h-[42px] min-w-[42px] cursor-pointer rounded-xl text-xs font-extrabold transition ${
                          safePage === pageNum
                            ? "bg-[#111111] text-[#F5B700] ring-2 ring-[#F5B700]"
                            : "border border-[#E7E0D5] bg-white text-[#111111] hover:border-[#D99B00]"
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    onClick={() => handlePageChange(safePage + 1)}
                    disabled={safePage >= totalPages}
                    aria-label="Next page"
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1 rounded-xl border border-[#E7E0D5] bg-white px-3.5 py-2 text-xs font-bold text-[#111111] transition hover:border-[#D99B00] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <p className="text-xs font-semibold text-[#475569]">
                  Page {safePage} of {totalPages}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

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
