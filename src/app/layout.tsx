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
    default: "Wisdom group of Education",
    template: "%s | Wisdom Group Of Education",
  },
  description:
    "Get into top UGC-approved universities with Wisdom Group of Education, Jaipur. Book free 1-on-1 admission & scholarship counseling at R-Tech Mall, Jagatpura.",
  applicationName: "Wisdom Group Of Education",
  keywords: [
    "Best Education Consultancy in Jaipur",
    "Admission Consultancy in Jaipur",
    "University Admission in Rajasthan",
    "College Admission Consultant Jaipur",
    "Online Education Admission",
    "Distance Education Admission",
    "Private University Admission in India",
    "Higher Education Counselling Jaipur",
    "Scholarship Assistance",
    "Education Loan Assistance",
    "Career Guidance",
    "University Selection Assistance",
    "Campus Visit Assistance",
    "Training & Placement Assistance",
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
    siteName: "Wisdom Group Of Education",
    url: `${SITE_CONFIG.domain}/`,
    title: "Wisdom group of Education",
    description:
      "Get into top UGC-approved universities with Wisdom Group of Education, Jaipur. Book free 1-on-1 admission & scholarship counseling at R-Tech Mall, Jagatpura.",
    images: [
      {
        url: `${SITE_CONFIG.domain}/og-wge-jaipur.png`,
        width: 1200,
        height: 630,
        alt: "Wisdom Group Of Education — College Admission Consultancy in Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wisdom group of Education",
    description:
      "Get into top UGC-approved universities with Wisdom Group of Education, Jaipur. Book free 1-on-1 admission & scholarship counseling at R-Tech Mall, Jagatpura.",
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
      name: "Wisdom Group Of Education",
      legalName: "Wisdom Group Of Education",
      alternateName: [
        "Wisdom group of Education",
        "Wisdom Group of Education",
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
        "@id": `${SITE_CONFIG.domain}/#logo`,
        url: `${SITE_CONFIG.domain}/favicon-192x192.png`,
        contentUrl: `${SITE_CONFIG.domain}/favicon-192x192.png`,
        width: 192,
        height: 192,
        caption: "Wisdom Group Of Education Logo",
      },
      image: [
        `${SITE_CONFIG.domain}/og-wge-jaipur.png`,
        `${SITE_CONFIG.domain}/images/campus-hero.jpg`,
      ],
      slogan: SITE_CONFIG.tagline,
      founder: {
        "@type": "Person",
        name: "Mr. Fateh Singh Rajawat",
        jobTitle: "CEO & Founder, Director",
        image: `${SITE_CONFIG.domain}/images/director-ceo.webp`,
      },
      priceRange: "Free Counseling",
      currenciesAccepted: "INR",
      description:
        "Wisdom Group Of Education (Wisdom Jaipur / Wisdom Education / WGE) is the Best Education Consultancy in Jaipur and College Admission Consultant Jaipur at R-Tech Mall, Jagatpura offering Higher Education Counselling Jaipur, University Admission in Rajasthan, Private University Admission in India, Online Education Admission, Distance Education Admission, Scholarship Assistance, Education Loan Assistance, Campus Visit Assistance, and Training & Placement Assistance.",
      telephone: SITE_CONFIG.schemaPhone,
      email: SITE_CONFIG.email,
      hasMap: SITE_CONFIG.mapsUrl,
      knowsAbout: [
        "Best Education Consultancy in Jaipur",
        "Admission Consultancy in Jaipur",
        "University Admission in Rajasthan",
        "College Admission Consultant Jaipur",
        "Online Education Admission",
        "Distance Education Admission",
        "Private University Admission in India",
        "Higher Education Counselling Jaipur",
        "Scholarship Assistance",
        "Education Loan Assistance",
        "Career Guidance",
        "University Selection Assistance",
        "Campus Visit Assistance",
        "Training & Placement Assistance",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.schemaPhone,
        email: SITE_CONFIG.email,
        contactType: "admissions consultancy",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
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
        { "@type": "AdministrativeArea", name: "Rajasthan" },
        { "@type": "Country", name: "India" },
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
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        "@id": `${SITE_CONFIG.domain}/#service-catalog`,
        name: "Admission & Higher Education Counseling Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "University Selection Assistance",
              description:
                "Unbiased 1-on-1 comparison of UGC, AICTE, PCI, and BCI-approved private universities for University Admission in Rajasthan and India.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Career Guidance & Higher Education Counselling Jaipur",
              description:
                "Personalized stream and degree counseling for regular on-campus, Online Education Admission, and Distance Education Admission.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Scholarship Assistance",
              description:
                "Evaluation of 12th/graduation scores, domicile, sports, and early-bird university merit fee waivers.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Education Loan Assistance",
              description:
                "Documentation support and bank coordination for student education loans.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Campus Visit Assistance",
              description:
                "Guided campus visits to inspect shortlisted private university campuses in Jaipur.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Training & Placement Assistance",
              description:
                "Ongoing guidance for industry internships, skill-building, and campus placement readiness.",
            },
          },
        ],
      },
      sameAs: [
        SITE_CONFIG.instagramUrl,
        `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_CONFIG.domain}/#sitelinks`,
      name: "Wisdom Group Of Education Primary Sitelinks",
      numberOfItems: SITE_LINKS.length,
      itemListElement: SITE_LINKS.map((link, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SiteNavigationElement",
          "@id": `${SITE_CONFIG.domain}${link.href}#nav`,
          name: link.label,
          description: link.description,
          url: `${SITE_CONFIG.domain}${link.href}`,
        },
      })),
    },
    ...SITE_LINKS.map((link) => ({
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.domain}${link.href}#sitelink-page`,
      name: link.label,
      description: link.description,
      url: `${SITE_CONFIG.domain}${link.href}`,
      isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
      about: { "@id": `${SITE_CONFIG.domain}/#organization` },
    })),
    {
      "@type": "ItemList",
      "@id": `${SITE_CONFIG.domain}/#courses`,
      name: "27 Regular Courses Guided via Wisdom Group Of Education (2027-28)",
      numberOfItems: COURSES.length,
      itemListElement: COURSES.map((course, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Course",
          name: course.name,
          description: `${course.fullTitle} — ${course.level} Regular Course`,
          educationalLevel: course.level,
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
