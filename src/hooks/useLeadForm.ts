"use client";

import { useCallback, useState } from "react";
import {
  buildLeadWhatsAppUrl,
  clampIndianMobileInput,
  getUtmAttribution,
  LeadType,
  markLeadSubmittedInSession,
  normalizeIndianMobile,
  SourceSection,
  WgeLeadPayload,
} from "@/lib/leadWebhook";

export interface LeadFormFieldsState {
  full_name: string;
  phone_number: string;
  course_interest: string;
  city_area: string;
  referrer_name: string;
  referrer_phone: string;
  company_website: string;
  message: string;
}

export type LeadFieldErrors = Partial<Record<keyof LeadFormFieldsState, string>>;

interface UseLeadFormOptions {
  leadType: LeadType;
  sourceSection: SourceSection;
  initialCourse?: string;
  requireCity?: boolean;
  onSuccess?: () => void;
}

export function useLeadForm({
  leadType,
  sourceSection,
  initialCourse = "",
  requireCity = true,
  onSuccess,
}: UseLeadFormOptions) {
  const isReferral = leadType === "referral";

  const [values, setValues] = useState<LeadFormFieldsState>({
    full_name: "",
    phone_number: "",
    course_interest: initialCourse,
    city_area: "",
    referrer_name: "",
    referrer_phone: "",
    company_website: "",
    message: "",
  });

  const [fieldErrors, setFieldErrors] = useState<LeadFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<WgeLeadPayload | null>(
    null
  );

  const setField = useCallback(
    <K extends keyof LeadFormFieldsState>(
      field: K,
      value: LeadFormFieldsState[K]
    ) => {
      const nextValue =
        field === "phone_number" || field === "referrer_phone"
          ? (clampIndianMobileInput(String(value)) as LeadFormFieldsState[K])
          : value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      setFieldErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
      setErrorMessage(null);
    },
    []
  );

  const resetForm = useCallback(() => {
    setValues({
      full_name: "",
      phone_number: "",
      course_interest: initialCourse,
      city_area: "",
      referrer_name: "",
      referrer_phone: "",
      company_website: "",
      message: "",
    });
    setFieldErrors({});
    setIsSubmitting(false);
    setIsSuccess(false);
    setErrorMessage(null);
    setSubmittedData(null);
  }, [initialCourse]);

  const validate = useCallback((): {
    valid: boolean;
    cleanPhone: string;
    cleanReferrerPhone: string;
  } => {
    const errors: LeadFieldErrors = {};

    let cleanReferrerPhone = "";
    if (isReferral) {
      if (values.referrer_name.trim().length < 2) {
        errors.referrer_name = "Please enter your full name (min 2 letters).";
      }
      const refPhone = normalizeIndianMobile(values.referrer_phone);
      if (!refPhone) {
        errors.referrer_phone =
          "Enter a valid 10-digit Indian mobile number (starting with 6–9).";
      } else {
        cleanReferrerPhone = refPhone;
      }
    }

    if (values.full_name.trim().length < 2) {
      errors.full_name = isReferral
        ? "Please enter the student's full name (min 2 letters)."
        : "Please enter your full name (min 2 letters).";
    }

    const cleanPhone = normalizeIndianMobile(values.phone_number);
    if (!cleanPhone) {
      errors.phone_number =
        "Enter a valid 10-digit Indian mobile number (starting with 6–9).";
    }

    if (!values.course_interest.trim()) {
      errors.course_interest = "Please select an interested regular course.";
    }

    if (!isReferral && requireCity && values.city_area.trim().length < 2) {
      errors.city_area = "Please enter your city or Jaipur area.";
    }

    setFieldErrors(errors);
    return {
      valid: Object.keys(errors).length === 0,
      cleanPhone: cleanPhone ?? "",
      cleanReferrerPhone,
    };
  }, [isReferral, requireCity, values]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (isSubmitting) return;

      setErrorMessage(null);
      const { valid, cleanPhone, cleanReferrerPhone } = validate();
      if (!valid) return;

      const utm = getUtmAttribution();
      const payload: WgeLeadPayload = {
        lead_type: leadType,
        full_name: values.full_name.trim(),
        phone_number: cleanPhone,
        course_interest: values.course_interest.trim(),
        city_area: values.city_area.trim() || "Jaipur / Rajasthan",
        referrer_name: isReferral ? values.referrer_name.trim() : "",
        referrer_phone: isReferral ? cleanReferrerPhone : "",
        source_section: sourceSection,
        company_website: values.company_website,
        message: values.message.trim(),
        utm_source: utm.utm_source,
        utm_medium: utm.utm_medium,
        utm_campaign: utm.utm_campaign,
      };

      setIsSubmitting(true);
      try {
        const res = await fetch("/api/lead", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        let data: { ok?: boolean; error?: string } | null = null;
        try {
          data = (await res.json()) as { ok?: boolean; error?: string };
        } catch {
          data = null;
        }

        if (!res.ok || data?.ok === false) {
          setSubmittedData(payload);
          setErrorMessage(
            data?.error ??
              "Couldn't submit right now? Tap here to send details directly on WhatsApp (+91 9119141611)."
          );
          return;
        }

        if (leadType !== "referral") {
          markLeadSubmittedInSession(payload);
        }
        setSubmittedData(payload);
        setIsSuccess(true);
        onSuccess?.();
      } catch {
        setSubmittedData(payload);
        setErrorMessage(
          "Couldn't submit right now? Tap here to send details directly on WhatsApp (+91 9119141611)."
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [isReferral, isSubmitting, leadType, onSuccess, sourceSection, validate, values]
  );

  const whatsappSuccessUrl = buildLeadWhatsAppUrl(
    submittedData ?? {
      lead_type: leadType,
      full_name: values.full_name,
      phone_number:
        normalizeIndianMobile(values.phone_number) ?? values.phone_number,
      course_interest: values.course_interest,
      city_area: values.city_area,
      referrer_name: values.referrer_name,
      referrer_phone:
        normalizeIndianMobile(values.referrer_phone) ?? values.referrer_phone,
      message: values.message,
    }
  );

  return {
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
  };
}
