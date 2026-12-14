export type CourseCategory =
  | "Management & Commerce"
  | "IT & Computer Applications"
  | "Engineering & Design"
  | "Pharmacy, Physiotherapy & Paramedical"
  | "Law"
  | "Science"
  | "Arts, Journalism & Library Science"
  | "Doctoral";

export type CourseFilterTab =
  | "management-commerce"
  | "it-engineering"
  | "pharmacy-health"
  | "law"
  | "science-arts-phd";

export type CourseLevel = "UG" | "PG" | "Diploma" | "Doctoral";

export interface RegularCourse {
  name: string;
  fullTitle: string;
  category: CourseCategory;
  streamGroup: CourseFilterTab;
  level: CourseLevel;
  duration: string;
  eligibility: string;
  overview: string;
}

export const COURSES: RegularCourse[] = [
  // Management & Commerce (4)
  {
    name: "BBA",
    fullTitle: "Bachelor of Business Administration",
    category: "Management & Commerce",
    streamGroup: "management-commerce",
    level: "UG",
    duration: "3 Years • Regular",
    eligibility: "10+2 pass from any recognized board",
    overview:
      "Covers marketing, finance, HR, and business operations to prepare students for corporate roles and MBA tracks.",
  },
  {
    name: "MBA",
    fullTitle: "Master of Business Administration",
    category: "Management & Commerce",
    streamGroup: "management-commerce",
    level: "PG",
    duration: "2 Years • Regular",
    eligibility: "Bachelor's degree with min. 50% aggregate",
    overview:
      "Dual specializations in Finance, Marketing, HR, Analytics, or Operations with corporate internship & placement support.",
  },
  {
    name: "B.COM",
    fullTitle: "Bachelor of Commerce",
    category: "Management & Commerce",
    streamGroup: "management-commerce",
    level: "UG",
    duration: "3 Years • Regular",
    eligibility: "10+2 pass (Commerce preferred)",
    overview:
      "Strong grounding in accounting, taxation, corporate law, and banking alongside CA, CS, and finance career prep.",
  },
  {
    name: "M.COM",
    fullTitle: "Master of Commerce",
    category: "Management & Commerce",
    streamGroup: "management-commerce",
    level: "PG",
    duration: "2 Years • Regular",
    eligibility: "B.Com / BBA or equivalent graduation",
    overview:
      "Advanced coursework in financial management, auditing, economics, and commerce research for banking and academia.",
  },

  // IT & Engineering (7: BCA, MCA, PGDCA, B.TECH, M.TECH, B.DES, M.DES)
  {
    name: "BCA",
    fullTitle: "Bachelor of Computer Applications",
    category: "IT & Computer Applications",
    streamGroup: "it-engineering",
    level: "UG",
    duration: "3 Years • Regular",
    eligibility: "10+2 pass (Math/CS preferred)",
    overview:
      "Hands-on training in software development, databases, cloud computing, AI, and web technologies for IT careers.",
  },
  {
    name: "MCA",
    fullTitle: "Master of Computer Applications",
    category: "IT & Computer Applications",
    streamGroup: "it-engineering",
    level: "PG",
    duration: "2 Years • Regular",
    eligibility: "BCA / B.Sc IT / Graduation with Math",
    overview:
      "Industry-aligned postgraduate program in full-stack engineering, AI & ML, cybersecurity, and enterprise systems.",
  },
  {
    name: "PGDCA",
    fullTitle: "Post Graduate Diploma in Computer Applications",
    category: "IT & Computer Applications",
    streamGroup: "it-engineering",
    level: "Diploma",
    duration: "1 Year • Regular",
    eligibility: "Graduation in any discipline",
    overview:
      "Fast-track 1-year practical IT diploma covering programming, office automation, DBMS, and web fundamentals.",
  },
  {
    name: "B.TECH",
    fullTitle: "Bachelor of Technology",
    category: "Engineering & Design",
    streamGroup: "it-engineering",
    level: "UG",
    duration: "4 Years • Regular",
    eligibility: "10+2 with Physics, Chemistry & Math",
    overview:
      "AICTE-approved engineering degree across CSE (AI/ML), Civil, Mechanical, ECE, and Electrical with modern labs.",
  },
  {
    name: "M.TECH",
    fullTitle: "Master of Technology",
    category: "Engineering & Design",
    streamGroup: "it-engineering",
    level: "PG",
    duration: "2 Years • Regular",
    eligibility: "B.Tech / B.E. in relevant branch",
    overview:
      "Specialized postgraduate engineering research and technical mastery for R&D, senior engineering, and teaching roles.",
  },
  {
    name: "B.DES",
    fullTitle: "Bachelor of Design",
    category: "Engineering & Design",
    streamGroup: "it-engineering",
    level: "UG",
    duration: "4 Years • Regular",
    eligibility: "10+2 pass from any stream",
    overview:
      "Studio-led undergraduate degree in Fashion, Interior, Product, UI/UX, and Communication Design with portfolio projects.",
  },
  {
    name: "M.DES",
    fullTitle: "Master of Design",
    category: "Engineering & Design",
    streamGroup: "it-engineering",
    level: "PG",
    duration: "2 Years • Regular",
    eligibility: "B.Des or relevant graduation",
    overview:
      "Advanced design leadership program integrating user research, sustainable innovation, and industry studio mentorship.",
  },

  // Pharmacy, Physiotherapy & Paramedical (5)
  {
    name: "D.PHARMA",
    fullTitle: "Diploma in Pharmacy",
    category: "Pharmacy, Physiotherapy & Paramedical",
    streamGroup: "pharmacy-health",
    level: "Diploma",
    duration: "2 Years • Regular",
    eligibility: "10+2 with Physics, Chemistry & Bio/Math",
    overview:
      "PCI-approved diploma training for licensed hospital pharmacy practice, dispensing, and pharmaceutical retail.",
  },
  {
    name: "B.PHARMACY",
    fullTitle: "Bachelor of Pharmacy",
    category: "Pharmacy, Physiotherapy & Paramedical",
    streamGroup: "pharmacy-health",
    level: "UG",
    duration: "4 Years • Regular",
    eligibility: "10+2 with PCB/PCM (min. 50%)",
    overview:
      "PCI-approved 4-year degree covering pharmacology, drug formulation, clinical trials, and pharma manufacturing careers.",
  },
  {
    name: "BPT",
    fullTitle: "Bachelor of Physiotherapy",
    category: "Pharmacy, Physiotherapy & Paramedical",
    streamGroup: "pharmacy-health",
    level: "UG",
    duration: "4.5 Years • Regular",
    eligibility: "10+2 with Physics, Chemistry & Biology",
    overview:
      "Clinical physiotherapy training with 6-month hospital internship for orthopedic, sports, and neuro rehabilitation.",
  },
  {
    name: "MPT",
    fullTitle: "Master of Physiotherapy",
    category: "Pharmacy, Physiotherapy & Paramedical",
    streamGroup: "pharmacy-health",
    level: "PG",
    duration: "2 Years • Regular",
    eligibility: "BPT degree + completed internship",
    overview:
      "Super-specialty clinical training in Ortho, Cardio-Pulmonary, Sports, or Neuro physiotherapy practice.",
  },
  {
    name: "B.SC. PARAMEDICAL",
    fullTitle: "B.Sc. Paramedical Sciences",
    category: "Pharmacy, Physiotherapy & Paramedical",
    streamGroup: "pharmacy-health",
    level: "UG",
    duration: "3 Years • Regular",
    eligibility: "10+2 with Science (PCB)",
    overview:
      "Hospital-integrated diagnostics training in MLT, Radiology, Operation Theatre Technology, and Optometry.",
  },

  // Law (3)
  {
    name: "LLB",
    fullTitle: "Bachelor of Laws (3-Year)",
    category: "Law",
    streamGroup: "law",
    level: "UG",
    duration: "3 Years • Regular",
    eligibility: "Graduation in any stream (min. 45%)",
    overview:
      "BCI-approved postgraduate-entry law degree with moot courts, drafting clinics, and judiciary/litigation training.",
  },
  {
    name: "BA+LLB",
    fullTitle: "Integrated B.A. LL.B.",
    category: "Law",
    streamGroup: "law",
    level: "UG",
    duration: "5 Years • Regular",
    eligibility: "10+2 pass (min. 45% aggregate)",
    overview:
      "BCI-recognized 5-year integrated arts & law program building careers in corporate law, judiciary, and advocacy.",
  },
  {
    name: "LLM",
    fullTitle: "Master of Laws",
    category: "Law",
    streamGroup: "law",
    level: "PG",
    duration: "1–2 Years • Regular",
    eligibility: "LL.B. or Integrated Law degree",
    overview:
      "Specialized legal research degree in Constitutional, Corporate, or Criminal Law for academia and senior practice.",
  },

  // Science, Arts & Ph.D (8)
  {
    name: "B.SC",
    fullTitle: "Bachelor of Science",
    category: "Science",
    streamGroup: "science-arts-phd",
    level: "UG",
    duration: "3 Years • Regular",
    eligibility: "10+2 with Science stream",
    overview:
      "Laboratory-focused degree in PCM, PCB, Agriculture, Biotechnology, and Forensic Science with research projects.",
  },
  {
    name: "M.SC",
    fullTitle: "Master of Science",
    category: "Science",
    streamGroup: "science-arts-phd",
    level: "PG",
    duration: "2 Years • Regular",
    eligibility: "B.Sc. in relevant science specialization",
    overview:
      "Postgraduate specializations including Agriculture, Agronomy, Horticulture, Biotechnology, Chemistry, and Physics.",
  },
  {
    name: "B.A.",
    fullTitle: "Bachelor of Arts",
    category: "Arts, Journalism & Library Science",
    streamGroup: "science-arts-phd",
    level: "UG",
    duration: "3 Years • Regular",
    eligibility: "10+2 pass from any stream",
    overview:
      "Flexible humanities curriculum spanning Political Science, History, Economics, Psychology, and UPSC/RAS foundation.",
  },
  {
    name: "M.A.",
    fullTitle: "Master of Arts",
    category: "Arts, Journalism & Library Science",
    streamGroup: "science-arts-phd",
    level: "PG",
    duration: "2 Years • Regular",
    eligibility: "Graduation in any recognized stream",
    overview:
      "Deep domain study in English, Sociology, Public Administration, Economics, and Humanities research.",
  },
  {
    name: "BJMC",
    fullTitle: "Bachelor of Journalism & Mass Communication",
    category: "Arts, Journalism & Library Science",
    streamGroup: "science-arts-phd",
    level: "UG",
    duration: "3 Years • Regular",
    eligibility: "10+2 pass from any stream",
    overview:
      "Studio-driven training in broadcast news, digital media, PR, filmmaking, and content production.",
  },
  {
    name: "B.LIB",
    fullTitle: "Bachelor of Library & Information Science",
    category: "Arts, Journalism & Library Science",
    streamGroup: "science-arts-phd",
    level: "UG",
    duration: "1 Year • Regular",
    eligibility: "Graduation in any discipline",
    overview:
      "UGC-recognized 1-year degree qualifying graduates for school, college, and government librarian cadres.",
  },
  {
    name: "D.LIB.",
    fullTitle: "Diploma in Library & Information Science",
    category: "Arts, Journalism & Library Science",
    streamGroup: "science-arts-phd",
    level: "Diploma",
    duration: "1 Year • Regular",
    eligibility: "10+2 pass from recognized board",
    overview:
      "Foundational cataloguing, digital archival, and library administration diploma for assistant librarian posts.",
  },
  {
    name: "PH.D",
    fullTitle: "Doctor of Philosophy",
    category: "Doctoral",
    streamGroup: "science-arts-phd",
    level: "Doctoral",
    duration: "Regular Research",
    eligibility: "Master's degree with min. 55% + entrance/NET",
    overview:
      "Full-time UGC-compliant doctoral research under approved supervisors across Engineering, Management, Law, and Sciences.",
  },
];

export const COURSE_CATEGORIES: CourseCategory[] = [
  "Management & Commerce",
  "IT & Computer Applications",
  "Engineering & Design",
  "Pharmacy, Physiotherapy & Paramedical",
  "Law",
  "Science",
  "Arts, Journalism & Library Science",
  "Doctoral",
];

export const COURSE_FILTER_TABS: {
  id: CourseFilterTab;
  label: string;
  count: number;
}[] = [
  {
    id: "management-commerce",
    label: "Management & Commerce",
    count: COURSES.filter((c) => c.streamGroup === "management-commerce").length,
  },
  {
    id: "it-engineering",
    label: "IT & Engineering",
    count: COURSES.filter((c) => c.streamGroup === "it-engineering").length,
  },
  {
    id: "pharmacy-health",
    label: "Pharmacy, Physio & Paramedical",
    count: COURSES.filter((c) => c.streamGroup === "pharmacy-health").length,
  },
  {
    id: "law",
    label: "Law",
    count: COURSES.filter((c) => c.streamGroup === "law").length,
  },
  {
    id: "science-arts-phd",
    label: "Science, Arts & Ph.D",
    count: COURSES.filter((c) => c.streamGroup === "science-arts-phd").length,
  },
];

export const COURSE_GROUPS = COURSE_CATEGORIES.map((category) => ({
  category,
  courses: COURSES.filter((c) => c.category === category),
}));
