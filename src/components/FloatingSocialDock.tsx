"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  GraduationCap,
  Home,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";

export default function FloatingSocialDock() {
  const pathname = usePathname();
  const whatsappUrl = buildWhatsAppUrl(
    "Hello WGE Team, I am visiting wisdomjaipur.com and need regular admission guidance."
  );

  const buttonClass =
    "flex h-11 w-11 items-center justify-center rounded-full bg-[#1C2747] text-[#F4B52D] shadow-lg ring-2 ring-[#F4B52D]/80 transition hover:scale-110 hover:bg-[#F4B52D] hover:text-[#182845]";

  const tabClass = (active: boolean) =>
    `flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-bold transition active:scale-95 ${
      active
        ? "bg-[#FFF3D3] text-[#1C2747]"
        : "text-[#526179] hover:text-[#182845]"
    }`;

  return (
    <>
      {/* Mobile / Small Viewport: Native Bottom App Tab Bar */}
      <nav
        aria-label="Mobile Bottom App Navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E9F0] bg-white/95 px-2 pb-[max(0.45rem,env(safe-area-inset-bottom))] pt-1.5 shadow-[0_-8px_24px_rgba(20,30,60,0.1)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 items-center gap-1">
          <Link href="/" className={tabClass(pathname === "/")}>
            <Home
              className={`h-4 w-4 ${
                pathname === "/" ? "text-[#B87305]" : "text-[#526179]"
              }`}
            />
            <span>Home</span>
          </Link>

          <Link
            href="/universities"
            className={tabClass(pathname === "/universities")}
          >
            <Building2
              className={`h-4 w-4 ${
                pathname === "/universities" ? "text-[#B87305]" : "text-[#526179]"
              }`}
            />
            <span>Colleges</span>
          </Link>

          <Link href="/courses" className={tabClass(pathname === "/courses")}>
            <GraduationCap
              className={`h-4 w-4 ${
                pathname === "/courses" ? "text-[#B87305]" : "text-[#526179]"
              }`}
            />
            <span>Courses</span>
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Wisdom Group of Education on WhatsApp"
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#E3F7EA]/80 px-1 py-1 text-[10px] font-bold text-[#1A8C4D] transition active:scale-95"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href={SITE_CONFIG.phoneHref}
            aria-label={`Call Wisdom Group of Education (${SITE_CONFIG.phoneDisplay})`}
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#F4B52D] px-1 py-1 text-[10px] font-extrabold text-[#182845] shadow-2xs transition active:scale-95"
          >
            <Phone className="h-4 w-4" />
            <span>Call Now</span>
          </a>
        </div>
      </nav>

      {/* Desktop: Mid-Screen Right-Edge Vertical Social Dock */}
      <aside
        aria-label="Quick Contact Channels"
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2.5 md:flex"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on WhatsApp"
          aria-label="Chat with Wisdom Group of Education on WhatsApp"
          className={buttonClass}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.12c-.24.67-1.4 1.28-1.94 1.36-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39.01.56.01.18 0 .42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.31.38-.44.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.37z" />
          </svg>
        </a>

        <a
          href={SITE_CONFIG.emailHref}
          title={`Email ${SITE_CONFIG.email}`}
          aria-label={`Email Wisdom Group of Education at ${SITE_CONFIG.email}`}
          className={buttonClass}
        >
          <Mail className="h-5 w-5" />
        </a>

        <a
          href={SITE_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Follow on Instagram"
          aria-label="Follow Wisdom Group of Education on Instagram"
          className={buttonClass}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
            aria-hidden="true"
          >
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.9 1.45a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
          </svg>
        </a>
      </aside>
    </>
  );
}
