import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { COURSES } from "@/data/courses";
import { FAQS } from "@/data/faqs";
import { SITE_CONFIG } from "@/data/siteConfig";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#091332",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: "Regular College Admission in Jaipur | Wisdom Group (WGE)",
  description:
    "2026–27 admissions for 27 regular courses (BBA, BCA, B.Tech, B.Pharm, Law, MBA) in top private universities. Visit WGE, R-Tech Mall, Jagatpura, Jaipur.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/`,
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.name,
    url: `${SITE_CONFIG.domain}/`,
    title: "Regular College Admission in Jaipur | Wisdom Group (WGE)",
    description:
      "ADMISSION OPEN 2026–27 in India's Best Private Universities. Free 1-on-1 counseling, scholarship guidance & placement support at R-Tech Mall, Jagatpura, Jaipur.",
    images: [
      {
        url: `${SITE_CONFIG.domain}/og-wge-jaipur.png`,
        width: 1200,
        height: 630,
        alt: "Wisdom Group of Education (WGE) - Regular College Admission Counseling in Jagatpura, Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Regular College Admission in Jaipur | Wisdom Group (WGE)",
    description:
      "ADMISSION OPEN 2026–27 in India's Best Private Universities. Visit WGE at R-Tech Mall, Jagatpura, Jaipur or call +91 9119141611.",
    images: [`${SITE_CONFIG.domain}/og-wge-jaipur.png`],
  },
  robots: {
    index: true,
    follow: true,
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
      name: SITE_CONFIG.name,
      alternateName: SITE_CONFIG.alternateName,
      url: `${SITE_CONFIG.domain}/`,
      logo: `${SITE_CONFIG.domain}/images/wge-logo.png`,
      image: `${SITE_CONFIG.domain}/og-wge-jaipur.png`,
      slogan: SITE_CONFIG.tagline,
      description:
        "Offline regular degree courses admission and career counseling consultancy in Jagatpura, Jaipur offering Admission Guidance, College Counseling, Scholarship Guidance, and Internship & Placement Support across 27 UG, PG, Diploma, and Ph.D courses in India's best private universities.",
      telephone: SITE_CONFIG.schemaPhone,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.schemaPhone,
        contactType: "admissions",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.streetAddress,
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.region,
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
      sameAs: [`https://wa.me/${SITE_CONFIG.whatsappNumber}`],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.domain}/#website`,
      url: `${SITE_CONFIG.domain}/`,
      name: SITE_CONFIG.name,
      inLanguage: "en-IN",
      publisher: {
        "@id": `${SITE_CONFIG.domain}/#organization`,
      },
    },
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
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-[#FAF7F2] text-[#475569] antialiased selection:bg-[#F5B700]/30 selection:text-[#091332]">
        {children}
      </body>
    </html>
  );
}
