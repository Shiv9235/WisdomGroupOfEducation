import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { COURSES } from "@/data/courses";
import { FAQS } from "@/data/faqs";
import { SITE_CONFIG, SITE_LINKS } from "@/data/siteConfig";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Wisdom Group of Education | Wisdom Jaipur",
    template: "%s | Wisdom Group of Education (Wisdom Jaipur)",
  },
  description:
    "Wisdom Education & Wisdom Group of Education Jaipur (Wisdom Jaipur / WGE) offers regular college admissions, free 1-on-1 counseling & scholarships in Jagatpura.",
  applicationName: SITE_CONFIG.brandTitle,
  keywords: [
    "Wisdom Jaipur",
    "Wisdom Group",
    "Wisdom Education",
    "Wisdom Group of Education",
    "Wisdom Group of Education Jaipur",
    "Wisdom Education Jaipur",
    "Wisdom Consultancy Jagatpura",
    "Wisdom Jagatpura",
    "WGE Jaipur",
    "regular college admission Jaipur",
    "college admission consultancy Jagatpura Jaipur",
    "R-Tech Mall Jagatpura admission counseling",
    "BBA BCA B.Tech B.Pharm Law MBA admission Jaipur",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/`,
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.brandTitle,
    url: `${SITE_CONFIG.domain}/`,
    title: "Wisdom Group of Education | Wisdom Jaipur (WGE)",
    description:
      "Wisdom Education & Wisdom Group of Education Jaipur (WGE) — ADMISSION OPEN 2026–27 in India's Best Private Universities. Free counseling, easy loan process, free campus tours & placement support at R-Tech Mall, Jagatpura.",
    images: [
      {
        url: `${SITE_CONFIG.domain}/og-wge-jaipur.png`,
        width: 1200,
        height: 630,
        alt: "Wisdom Group of Education (WGE) — Wisdom Jaipur Admission Counseling",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wisdom Group of Education | Wisdom Jaipur (WGE)",
    description:
      "Wisdom Education & Wisdom Group Jaipur — ADMISSION OPEN 2026–27 in India's Best Private Universities. Visit R-Tech Mall, Jagatpura, Jaipur or call +91 9119141611.",
    images: [`${SITE_CONFIG.domain}/og-wge-jaipur.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
  other: {
    "geo.region": "IN-RJ",
    "geo.placename": "Jagatpura, Jaipur",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": `${SITE_CONFIG.domain}/#organization`,
      name: SITE_CONFIG.brandTitle,
      alternateName: [
        "Wisdom Jaipur",
        "Wisdom Group",
        "Wisdom Education",
        "Wisdom Education Jaipur",
        "Wisdom Consultancy Jagatpura",
        "Wisdom Admission Consultancy Jaipur",
        SITE_CONFIG.name,
        "Wisdom Group of Education Jaipur",
        "WGE",
        "WGE Jaipur",
      ],
      url: `${SITE_CONFIG.domain}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}/images/wge-logo.png`,
        width: 512,
        height: 512,
      },
      image: `${SITE_CONFIG.domain}/og-wge-jaipur.png`,
      slogan: SITE_CONFIG.tagline,
      priceRange: "Free Counseling",
      description:
        "Wisdom Group of Education (Wisdom Jaipur / Wisdom Education / Wisdom Group / WGE) is an offline regular degree admission and career counseling consultancy at R-Tech Mall, Jagatpura, Jaipur offering College Counseling, Easy Loan Process, Free Campus Tour, and Internship & Placement Support.",
      telephone: SITE_CONFIG.schemaPhone,
      email: SITE_CONFIG.email,
      hasMap: SITE_CONFIG.mapsUrl,
      knowsAbout: [
        "Wisdom Jaipur Regular College Admissions",
        "Private University Admissions in India",
        "Free Career Counseling",
        "Merit Scholarship Assessment",
        "Easy Education Loan Assistance",
        "Free Campus Tours",
        "Internship and Placement Support",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.schemaPhone,
        email: SITE_CONFIG.email,
        contactType: "admissions",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.streetAddress,
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.region,
        postalCode: SITE_CONFIG.postalCode,
        addressCountry: SITE_CONFIG.country,
      },
      areaServed: [
        { "@type": "Place", name: "Jagatpura, Jaipur" },
        { "@type": "Place", name: "Sitapura, Jaipur" },
        { "@type": "Place", name: "Pratap Nagar, Jaipur" },
        { "@type": "Place", name: "Malviya Nagar, Jaipur" },
        { "@type": "Place", name: "Mansarovar, Jaipur" },
        { "@type": "Place", name: "Vaishali Nagar, Jaipur" },
        { "@type": "City", name: "Jaipur" },
        { "@type": "City", name: "Kota" },
        { "@type": "City", name: "Sikar" },
        { "@type": "City", name: "Alwar" },
        { "@type": "City", name: "Ajmer" },
        { "@type": "City", name: "Bhilwara" },
        { "@type": "City", name: "Udaipur" },
        { "@type": "City", name: "Jodhpur" },
      ],
      sameAs: [
        SITE_CONFIG.instagramUrl,
        `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.domain}/#website`,
      url: `${SITE_CONFIG.domain}/`,
      name: "Wisdom Group of Education",
      alternateName: [
        "Wisdom Jaipur",
        "WGE",
        "WGE Jaipur",
        "Wisdom Education Jaipur",
        "Wisdom Admission Consultancy Jaipur",
        "Wisdom Consultancy Jagatpura",
      ],
      inLanguage: "en-IN",
      publisher: {
        "@id": `${SITE_CONFIG.domain}/#organization`,
      },
    },
    ...SITE_LINKS.map((link) => ({
      "@type": "SiteNavigationElement",
      name: link.label,
      description: link.description,
      url: `${SITE_CONFIG.domain}${link.href}`,
    })),
    {
      "@type": "ItemList",
      "@id": `${SITE_CONFIG.domain}/#courses`,
      name: "27 Regular Courses Offered via Wisdom Group of Education (2026-27)",
      numberOfItems: COURSES.length,
      itemListElement: COURSES.map((course, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Course",
          name: course.name,
          description: `${course.fullTitle} — ${course.level} Regular Course`,
          courseMode: "onsite",
          provider: {
            "@id": `${SITE_CONFIG.domain}/#organization`,
          },
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_CONFIG.domain}/#faq`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs Knowledge Summary (Wisdom Group of Education)"
          href="/llms.txt"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="Complete LLMs Knowledge Dossier (Wisdom Group of Education)"
          href="/llms-full.txt"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-[#FAF7F2] text-[#475569] antialiased selection:bg-[#F5B700]/30 selection:text-[#0A0A0A]">
        {children}
      </body>
    </html>
  );
}
