import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

interface SubpageBannerProps {
  title: string;
  accentWord?: string;
  subtitle: string;
  breadcrumbLabel: string;
  canonicalPath: string;
}

/**
 * Shared subpage hero banner + BreadcrumbList JSON-LD matching the /courses visual theme.
 */
export default function SubpageBanner({
  title,
  accentWord,
  subtitle,
  breadcrumbLabel,
  canonicalPath,
}: SubpageBannerProps) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_CONFIG.domain}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: breadcrumbLabel,
        item: `${SITE_CONFIG.domain}${canonicalPath}`,
      },
    ],
  };

  return (
    <section className="border-b-2 border-[#F4B52D]/45 bg-[#1C2747] py-10 text-white sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-bold text-white transition hover:bg-white/20"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#F4B52D]" />
          Back to Home
        </Link>

        <h1 className="mt-4 font-editorial text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-4xl">
          {title}{" "}
          {accentWord ? (
            <span className="text-[#F4B52D]">{accentWord}</span>
          ) : null}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#E2EAF8] sm:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
