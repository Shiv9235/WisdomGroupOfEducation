"use client";

import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

export default function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E9F0] bg-white px-3 py-2.5 shadow-[0_-6px_20px_rgba(20,30,60,0.1)] md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={SITE_CONFIG.phoneHref}
          className="tabular-nums inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#2F3E67] bg-white px-3 text-sm font-bold text-[#2F3E67]"
        >
          <Phone className="h-4 w-4 text-[#B87305]" />
          <span>Call {SITE_CONFIG.phoneDisplay}</span>
        </a>

        <Link
          href="/#hero-form"
          className="inline-flex min-h-[46px] items-center justify-center gap-1 rounded-full bg-[#F4B52D] px-3 text-sm font-extrabold text-[#182845]"
        >
          <span>Free Counseling</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
