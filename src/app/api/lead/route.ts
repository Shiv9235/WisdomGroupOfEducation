import dns from "node:dns";
import { NextResponse } from "next/server";
import { normalizeIndianMobile } from "@/lib/leadWebhook";

dns.setDefaultResultOrder("ipv4first");

interface IncomingLeadBody {
  lead_type?: string;
  full_name?: string;
  phone_number?: string;
  course_interest?: string;
  city_area?: string;
  referrer_name?: string;
  referrer_phone?: string;
  source_section?: string;
  company_website?: string;
  message?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

const VALID_LEAD_TYPES = new Set(["counseling", "scholarship", "referral"]);

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatIstTimestamp(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date);

  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  const day = getPart("day");
  const month = getPart("month");
  const year = getPart("year");
  const hour = getPart("hour");
  const minute = getPart("minute");
  const dayPeriod = getPart("dayPeriod").toUpperCase();

  return `${day} ${month} ${year}, ${hour}:${minute} ${dayPeriod} IST`;
}

export async function POST(request: Request) {
  let body: IncomingLeadBody;
  try {
    body = (await request.json()) as IncomingLeadBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silent honeypot rejection so spam bots do not retry
  if (typeof body.company_website === "string" && body.company_website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const leadType =
    typeof body.lead_type === "string" && VALID_LEAD_TYPES.has(body.lead_type)
      ? body.lead_type
      : "counseling";

  const fullName = typeof body.full_name === "string" ? body.full_name.trim() : "";
  const rawPhone =
    typeof body.phone_number === "string" ? body.phone_number.trim() : "";
  const courseInterest =
    typeof body.course_interest === "string"
      ? body.course_interest.trim()
      : "";
  const cityArea =
    typeof body.city_area === "string" ? body.city_area.trim() : "";
  const referrerName =
    typeof body.referrer_name === "string" ? body.referrer_name.trim() : "";
  const rawReferrerPhone =
    typeof body.referrer_phone === "string" ? body.referrer_phone.trim() : "";
  const sourceSection =
    typeof body.source_section === "string" && body.source_section.trim()
      ? body.source_section.trim()
      : "unknown";
  const noteMessage =
    typeof body.message === "string" ? body.message.trim() : "";

  const cleanStudentPhone = normalizeIndianMobile(rawPhone);

  if (leadType === "referral") {
    const cleanReferrerPhone = normalizeIndianMobile(rawReferrerPhone);

    if (referrerName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (min 2 characters)." },
        { status: 400 }
      );
    }
    if (!cleanReferrerPhone) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please enter a valid 10-digit Indian mobile number for the referrer.",
        },
        { status: 400 }
      );
    }
    if (fullName.length < 2) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please enter the student's full name (min 2 characters).",
        },
        { status: 400 }
      );
    }
    if (!cleanStudentPhone) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please enter a valid 10-digit Indian mobile number for the student.",
        },
        { status: 400 }
      );
    }
  } else {
    if (fullName.length < 2) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please enter your full name (min 2 characters).",
        },
        { status: 400 }
      );
    }
    if (!cleanStudentPhone) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please enter a valid 10-digit Indian WhatsApp / mobile number.",
        },
        { status: 400 }
      );
    }
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim().replace(
    /^['"]|['"]$/g,
    ""
  );
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim().replace(
    /^['"]|['"]$/g,
    ""
  );

  if (!botToken || !chatId) {
    console.error(
      "Telegram API error: Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID in environment."
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured on the server.",
      },
      { status: 502 }
    );
  }

  const istTime = formatIstTimestamp();
  const leadLabel = leadType.toUpperCase();
  const safeName = escapeHtml(fullName);
  const safeCourse = escapeHtml(courseInterest || "Not specified");
  const safeCity = escapeHtml(cityArea || "Not specified");
  const safeSource = escapeHtml(sourceSection);
  const safeTime = escapeHtml(istTime);

  const studentWaText = encodeURIComponent(
    `Hello ${fullName}, thank you for contacting Wisdom Group of Education (WGE), Jagatpura, Jaipur regarding ${courseInterest || "regular college admission"}. How can we help you today?`
  );

  const lines: string[] = [
    `<b>🎓 NEW WGE LEAD — ${escapeHtml(leadLabel)}</b>`,
    "",
    `<b>Student Name:</b> ${safeName}`,
    `<b>Student Phone:</b> <code>+91 ${cleanStudentPhone}</code>`,
    `<b>Course Interest:</b> ${safeCourse}`,
    `<b>City / Area:</b> ${safeCity}`,
    `<b>Source Section:</b> ${safeSource}`,
    `<b>Time:</b> ${safeTime}`,
  ];

  if (noteMessage) {
    lines.push(`<b>Note / Marks:</b> ${escapeHtml(noteMessage)}`);
  }

  const utmParts = [
    body.utm_source ? `source=${body.utm_source}` : "",
    body.utm_medium ? `medium=${body.utm_medium}` : "",
    body.utm_campaign ? `campaign=${body.utm_campaign}` : "",
  ].filter(Boolean);

  if (utmParts.length > 0) {
    lines.push(`<b>UTM:</b> ${escapeHtml(utmParts.join(" | "))}`);
  }

  if (leadType === "referral") {
    const cleanReferrerPhone = normalizeIndianMobile(rawReferrerPhone) ?? "";
    const refWaText = encodeURIComponent(
      `Hello ${referrerName}, thank you for referring ${fullName} to Wisdom Group of Education (WGE), Jagatpura, Jaipur.`
    );
    lines.push(
      "",
      `<b>🤝 Referrer Details</b>`,
      `<b>Referrer Name:</b> ${escapeHtml(referrerName)}`,
      `<b>Referrer Phone:</b> <code>+91 ${cleanReferrerPhone}</code>`,
      `📲 <a href="https://wa.me/91${cleanReferrerPhone}?text=${refWaText}">Message Referrer on WhatsApp</a>`
    );
  }

  lines.push(
    "",
    `👉 <a href="https://wa.me/91${cleanStudentPhone}?text=${studentWaText}">Chat with Student on WhatsApp</a>`
  );

  const telegramText = lines.join("\n");

  try {
    const tgResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramText,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      }
    );

    if (!tgResponse.ok) {
      const errorBody = await tgResponse.text();
      console.error("Telegram API error:", errorBody);
      return NextResponse.json(
        {
          ok: false,
          error: `Telegram API returned ${tgResponse.status}: ${errorBody}`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Telegram API error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Telegram request failed",
      },
      { status: 502 }
    );
  }
}
