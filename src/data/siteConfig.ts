export const SITE_CONFIG = {
  name: "Wisdom Group of Education (WGE)",
  brandTitle: "Wisdom Group of Education",
  shortName: "WGE",
  alternateName: "WGE Jaipur",
  tagline: "Knowledge is Power; Wisdom Deliver It.",
  positioning:
    "Offline / Regular Degree Courses Admission & Career Counseling Consultancy",
  statusBanner: "ADMISSION OPEN in India's Best Private Universities",
  topAnnouncement:
    "ADMISSION OPEN 2026–27 • India's Best Private Universities • Office: BK 29-30, 3rd Floor, R-Tech Mall, Jagatpura, Jaipur",
  admissionBadge: "ADMISSION OPEN 2026–27 • OFFLINE REGULAR COURSES",
  session: "2026–27",
  domain: "https://www.wisdomjaipur.com",
  displayDomain: "www.wisdomjaipur.com",
  phoneDisplay: "+91 9119141611",
  phoneHref: "tel:+919119141611",
  schemaPhone: "+91-9119141611",
  whatsappNumber: "919119141611",
  address: "BK 29-30, Third Floor, R-Tech Mall, Jagatpura, Jaipur",
  streetAddress: "BK 29-30, Third Floor, R-Tech Mall, Jagatpura",
  city: "Jaipur",
  region: "RJ",
  country: "IN",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=R-Tech+Mall+Jagatpura+Jaipur",
  referralHook: "Refer Students & Earn Attractive Incentives",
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
    description:
      "Step-by-step assistance with education loan documentation, bank coordination, and fee-payment timelines for regular degrees.",
  },
  {
    id: "college-counseling",
    title: "College Counseling",
    highlight: "1-on-1 Comparison",
    description:
      "Unbiased comparison of campuses, curricula, hostel facilities, and ROI for full-time regular courses.",
  },
  {
    id: "free-campus-tour",
    title: "Free Campus Tour",
    highlight: "Guided Visits",
    description:
      "Complimentary guided visits to shortlisted private university campuses to inspect classrooms, labs, and hostels firsthand.",
  },
  {
    id: "internship-placement",
    title: "Internship & Placement Support",
    highlight: "Career Readiness",
    description:
      "Industry exposure, resume workshops, and placement cell coordination throughout your degree.",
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
    title: "Free 1-on-1 Counseling",
    description:
      "Visit our office at R-Tech Mall, Jagatpura or connect over call/WhatsApp to discuss your 12th/UG marks, career goals, and budget.",
  },
  {
    stepNumber: "02",
    title: "Course & University Shortlisting",
    description:
      "Compare verified UGC, AICTE, PCI, and BCI-approved private universities across India on fees, campus life, and placements.",
  },
  {
    stepNumber: "03",
    title: "Scholarship & Direct Admission",
    description:
      "Apply for maximum merit/category scholarships and complete hassle-free documentation with dedicated counselor support.",
  },
  {
    stepNumber: "04",
    title: "Internship & Placement Support",
    description:
      "Receive ongoing internship connections and placement preparation guidance throughout your degree.",
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
