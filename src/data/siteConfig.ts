export const SITE_CONFIG = {
  name: "Wisdom Group Of Education (WGE)",
  brandTitle: "Wisdom Group Of Education",
  shortName: "WGE",
  alternateName: "WGE Jaipur",
  tagline: "Knowledge is Power; Wisdom Deliver It.",
  positioning:
    "Offline / Regular Degree Courses Admission & Career Counseling Consultancy",
  statusBanner: "ADMISSION OPEN in India's Best Private Universities",
  topAnnouncement:
    "ADMISSION OPEN 2027–28 • India's Best Private Universities • Office: BK 29-30, 3rd Floor, R-Tech Mall, Jagatpura, Jaipur",
  admissionBadge: "ADMISSION OPEN 2027–28 • OFFLINE REGULAR COURSES",
  session: "2027–28",
  domain: "https://wisdomjaipur.com",
  displayDomain: "wisdomjaipur.com",
  phoneDisplay: "+91 9119141611",
  phoneHref: "tel:+919119141611",
  schemaPhone: "+91-9119141611",
  whatsappNumber: "919119141611",
  email: "wisdomgroupofeducation1@gmail.com",
  emailHref: "mailto:wisdomgroupofeducation1@gmail.com",
  instagramUrl: "https://www.instagram.com/wisdomgroupofeducation1/",
  address: "BK 29-30, Third Floor, R-Tech Mall, Jagatpura, Jaipur",
  postalCode: "302017",
  addressWithPin:
    "BK 29-30, Third Floor, R-Tech Mall, Jagatpura, Jaipur 302017",
  streetAddress: "BK 29-30, Third Floor, R-Tech Mall, Jagatpura",
  city: "Jaipur",
  region: "RJ",
  country: "IN",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=R-Tech+Mall+Jagatpura+Jaipur",
  referralHook: "Work With Us and Get Rewards",
  catchments: {
    tier1: [
      "Jagatpura",
      "Mahal Road",
      "NRI Circle",
      "Sitapura Institutional Area",
      "Pratap Nagar",
      "Malviya Nagar",
      "Sanganer",
      "Tonk Road",
    ],
    tier2: [
      "Mansarovar",
      "Vaishali Nagar",
      "Raja Park",
      "C-Scheme",
      "Vidhyadhar Nagar",
      "Jhotwara",
    ],
    tier3: ["Kota", "Sikar", "Alwar", "Ajmer", "Bhilwara", "Udaipur", "Jodhpur"],
  },
} as const;

export interface CoreService {
  id: string;
  title: string;
  description: string;
  highlight: string;
}

export const CORE_SERVICES: CoreService[] = [
  {
    id: "easy-loan-process",
    title: "Easy Loan Process",
    highlight: "Education Loan Help",
    description: "Bank coordination and paperwork for education loans.",
  },
  {
    id: "college-counseling",
    title: "University Counselling",
    highlight: "1-on-1 Comparison",
    description: "Compare top campuses, hostels, fees, and ROI.",
  },
  {
    id: "free-campus-tour",
    title: "Free Campus Tour",
    highlight: "Guided Visits",
    description: "Guided visits to inspect shortlisted Jaipur campuses.",
  },
  {
    id: "internship-placement",
    title: "Internship & Placement Support",
    highlight: "Career Readiness",
    description: "Industry internships and placement cell readiness.",
  },
];

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Free Admission Guidance",
    description: "1-on-1 guidance at Jagatpura office or WhatsApp.",
  },
  {
    stepNumber: "02",
    title: "Private University Shortlisting",
    description: "Compare approved campuses on fees and placements.",
  },
  {
    stepNumber: "03",
    title: "Scholarship Support",
    description: "Maximize merit waivers with smooth admission filing.",
  },
  {
    stepNumber: "04",
    title: "Internship and Placement Support",
    description: "Ongoing internship and career placement guidance.",
  },
];

export interface SiteSitelink {
  label: string;
  href: string;
  description: string;
}

export const SITE_LINKS: SiteSitelink[] = [
  {
    label: "Universities",
    href: "/universities",
    description:
      "Compare 30 recognized private universities in Jaipur, Rajasthan, and across India with 2027–28 brochures, fee comparisons, and merit scholarships.",
  },
  {
    label: "About Us",
    href: "/about",
    description:
      "Learn how Wisdom Group of Education (WGE) at R-Tech Mall, Jagatpura guides students in Jaipur with transparent university comparisons and admission support.",
  },
  {
    label: "Courses",
    href: "/courses",
    description:
      "Explore UG, PG, Diploma & Ph.D. programs with Wisdom Group of Education—B.Tech, MBA, B.Pharma, BPT, Agriculture & Law admissions in Jaipur and across India.",
  },
  {
    label: "Services",
    href: "/services",
    description:
      "Free 1-on-1 career counseling, university shortlisting, fee comparison, and scholarship assistance by Wisdom Group of Education in Jagatpura, Jaipur.",
  },
  {
    label: "Refer & Earn",
    href: "/refer-and-earn",
    description:
      "Refer students for college admissions with Wisdom Group of Education Jaipur and earn attractive referral rewards. Connect with our Jagatpura counseling team.",
  },
  {
    label: "FAQ",
    href: "/faq",
    description:
      "Answers to common questions about free admission guidance, private university shortlisting, merit scholarships, education loans, and WGE Jagatpura.",
  },
  {
    label: "Contact Us",
    href: "/contact",
    description:
      "Visit Wisdom Group of Education at BK 29-30, 3rd Floor, R-Tech Mall, Jagatpura, Jaipur or call +91 9119141611 for free 1-on-1 admission counseling.",
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
