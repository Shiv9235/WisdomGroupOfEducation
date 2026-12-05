"use client";

import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

export default function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E7E0D5] bg-[#FAF7F2]/95 px-3 py-2 shadow-[0_-6px_24px_rgba(10,10,10,0.12)] backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={SITE_CONFIG.phoneHref}
          className="tabular-nums inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-[#141414]/25 bg-white px-3 text-sm font-bold text-[#141414]"
        >
          <Phone className="h-4 w-4 text-[#D99B00]" />
          <span>Call {SITE_CONFIG.phoneDisplay}</span>
        </a>

        <Link
          href="/#hero-form"
          className="inline-flex min-h-[46px] items-center justify-center gap-1 rounded-xl bg-[#F5B700] px-3 text-sm font-extrabold text-[#0A0A0A]"
        >
          <span>Free Counseling</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
