import { buildWhatsAppUrl } from "@/data/siteConfig";

export type LeadType = "counseling" | "scholarship" | "referral";

export type SourceSection =
  | "hero_form"
  | "feature_gate_modal"
  | "course_card_modal"
  | "scholarship_popup"
  | "referral_section"
  | "footer_cta";

export interface WgeLeadPayload {
  lead_type: LeadType;
  full_name: string;
  phone_number: string;
  course_interest: string;
  city_area: string;
  referrer_name: string;
  referrer_phone: string;
  source_section: SourceSection;
  company_website: string;
  message?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

export function clampIndianMobileInput(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

export function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  let clean = digits;

  if (clean.length === 12 && clean.startsWith("91")) {
    clean = clean.slice(2);
  } else if (clean.length === 11 && clean.startsWith("0")) {
    clean = clean.slice(1);
  }

  if (/^[6-9]\d{9}$/.test(clean)) {
    return clean;
  }

  return null;
}

export const LEAD_SUBMITTED_EVENT = "wge:lead-submitted";
const SUBMITTED_DATA_KEY = "wge_submitted_lead";

export function isLeadSubmittedInSession(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return sessionStorage.getItem("wge_lead_submitted") === "true";
  } catch {
    return false;
  }
}

export function getSubmittedLeadFromSession(): Partial<WgeLeadPayload> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(SUBMITTED_DATA_KEY);
    return raw ? (JSON.parse(raw) as Partial<WgeLeadPayload>) : null;
  } catch {
    return null;
  }
}

export function markLeadSubmittedInSession(
  payload?: Partial<WgeLeadPayload>
): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem("wge_lead_submitted", "true");
    sessionStorage.setItem("wge_scholarship_popup_seen", "true");
    localStorage.setItem("wge_scholarship_popup_seen", "true");
    if (payload) {
      sessionStorage.setItem(SUBMITTED_DATA_KEY, JSON.stringify(payload));
    }
    window.dispatchEvent(new CustomEvent(LEAD_SUBMITTED_EVENT));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function getUtmAttribution(): {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
} {
  if (typeof window === "undefined") {
    return { utm_source: "", utm_medium: "", utm_campaign: "" };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source")?.trim() ?? "",
    utm_medium: params.get("utm_medium")?.trim() ?? "",
    utm_campaign: params.get("utm_campaign")?.trim() ?? "",
  };
}

export function buildLeadWhatsAppUrl(
  payload: Partial<WgeLeadPayload>
): string {
  const name = payload.full_name?.trim() || "Student";
  const course = payload.course_interest?.trim() || "Regular Course";
  const city = payload.city_area?.trim() || "Jaipur";
  const phone = payload.phone_number?.trim() || "";

  if (payload.lead_type === "referral") {
    const refName = payload.referrer_name?.trim() || "Referrer";
    const refPhone = payload.referrer_phone?.trim() || "";
    const msg = `Hello WGE Team, I am referring a student on wisdomjaipur.com.\nReferrer: ${refName}${refPhone ? ` (+91 ${refPhone})` : ""}\nStudent Name: ${name}${phone ? `\nStudent Phone: +91 ${phone}` : ""}\nInterested Course: ${course}`;
    return buildWhatsAppUrl(msg);
  }

  const label =
    payload.lead_type === "scholarship"
      ? "2027-28 Scholarship Assessment"
      : "2027-28 Admission Counseling";
  const msg = `Hello WGE Team, I submitted a ${label} request on wisdomjaipur.com.\nName: ${name}${phone ? `\nPhone: +91 ${phone}` : ""}\nCourse: ${course}\nCity/Area: ${city}${payload.message?.trim() ? `\nNote: ${payload.message.trim()}` : ""}\nPlease share university & fee details.`;
  return buildWhatsAppUrl(msg);
}
