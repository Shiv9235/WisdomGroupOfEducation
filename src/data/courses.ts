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
  | "all"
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
  streamGroup: Exclude<CourseFilterTab, "all">;
  level: CourseLevel;
  duration: string;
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
  },
  {
    name: "MBA",
    fullTitle: "Master of Business Administration",
    category: "Management & Commerce",
    streamGroup: "management-commerce",
    level: "PG",
    duration: "2 Years • Regular",
  },
  {
    name: "B.COM",
    fullTitle: "Bachelor of Commerce",
    category: "Management & Commerce",
    streamGroup: "management-commerce",
    level: "UG",
    duration: "3 Years • Regular",
  },
  {
    name: "M.COM",
    fullTitle: "Master of Commerce",
    category: "Management & Commerce",
    streamGroup: "management-commerce",
    level: "PG",
    duration: "2 Years • Regular",
  },

  // IT & Engineering (7: BCA, MCA, PGDCA, B.TECH, M.TECH, B.DES, M.DES)
  {
    name: "BCA",
    fullTitle: "Bachelor of Computer Applications",
    category: "IT & Computer Applications",
    streamGroup: "it-engineering",
    level: "UG",
    duration: "3 Years • Regular",
  },
  {
    name: "MCA",
    fullTitle: "Master of Computer Applications",
    category: "IT & Computer Applications",
    streamGroup: "it-engineering",
    level: "PG",
    duration: "2 Years • Regular",
  },
  {
    name: "PGDCA",
    fullTitle: "Post Graduate Diploma in Computer Applications",
    category: "IT & Computer Applications",
    streamGroup: "it-engineering",
    level: "Diploma",
    duration: "1 Year • Regular",
  },
  {
    name: "B.TECH",
    fullTitle: "Bachelor of Technology",
    category: "Engineering & Design",
    streamGroup: "it-engineering",
    level: "UG",
    duration: "4 Years • Regular",
  },
  {
    name: "M.TECH",
    fullTitle: "Master of Technology",
    category: "Engineering & Design",
    streamGroup: "it-engineering",
    level: "PG",
    duration: "2 Years • Regular",
  },
  {
    name: "B.DES",
    fullTitle: "Bachelor of Design",
    category: "Engineering & Design",
    streamGroup: "it-engineering",
    level: "UG",
    duration: "4 Years • Regular",
  },
  {
    name: "M.DES",
    fullTitle: "Master of Design",
    category: "Engineering & Design",
    streamGroup: "it-engineering",
    level: "PG",
    duration: "2 Years • Regular",
  },

  // Pharmacy, Physiotherapy & Paramedical (5)
  {
    name: "D.PHARMA",
    fullTitle: "Diploma in Pharmacy",
    category: "Pharmacy, Physiotherapy & Paramedical",
    streamGroup: "pharmacy-health",
    level: "Diploma",
    duration: "2 Years • Regular",
  },
  {
    name: "B.PHARMACY",
    fullTitle: "Bachelor of Pharmacy",
    category: "Pharmacy, Physiotherapy & Paramedical",
    streamGroup: "pharmacy-health",
    level: "UG",
    duration: "4 Years • Regular",
  },
  {
    name: "BPT",
    fullTitle: "Bachelor of Physiotherapy",
    category: "Pharmacy, Physiotherapy & Paramedical",
    streamGroup: "pharmacy-health",
    level: "UG",
    duration: "4.5 Years • Regular",
  },
  {
    name: "MPT",
    fullTitle: "Master of Physiotherapy",
    category: "Pharmacy, Physiotherapy & Paramedical",
    streamGroup: "pharmacy-health",
    level: "PG",
    duration: "2 Years • Regular",
  },
  {
    name: "B.SC. PARAMEDICAL",
    fullTitle: "B.Sc. Paramedical Sciences",
    category: "Pharmacy, Physiotherapy & Paramedical",
    streamGroup: "pharmacy-health",
    level: "UG",
    duration: "3 Years • Regular",
  },

  // Law (3)
  {
    name: "LLB",
    fullTitle: "Bachelor of Laws (3-Year)",
    category: "Law",
    streamGroup: "law",
    level: "UG",
    duration: "3 Years • Regular",
  },
  {
    name: "BA+LLB",
    fullTitle: "Integrated B.A. LL.B.",
    category: "Law",
    streamGroup: "law",
    level: "UG",
    duration: "5 Years • Regular",
  },
  {
    name: "LLM",
    fullTitle: "Master of Laws",
    category: "Law",
    streamGroup: "law",
    level: "PG",
    duration: "1–2 Years • Regular",
  },

  // Science, Arts & Ph.D (8)
  {
    name: "B.SC",
    fullTitle: "Bachelor of Science",
    category: "Science",
    streamGroup: "science-arts-phd",
    level: "UG",
    duration: "3 Years • Regular",
  },
  {
    name: "M.SC",
    fullTitle: "Master of Science",
    category: "Science",
    streamGroup: "science-arts-phd",
    level: "PG",
    duration: "2 Years • Regular",
  },
  {
    name: "B.A.",
    fullTitle: "Bachelor of Arts",
    category: "Arts, Journalism & Library Science",
    streamGroup: "science-arts-phd",
    level: "UG",
    duration: "3 Years • Regular",
  },
  {
    name: "M.A.",
    fullTitle: "Master of Arts",
    category: "Arts, Journalism & Library Science",
    streamGroup: "science-arts-phd",
    level: "PG",
    duration: "2 Years • Regular",
  },
  {
    name: "BJMC",
    fullTitle: "Bachelor of Journalism & Mass Communication",
    category: "Arts, Journalism & Library Science",
    streamGroup: "science-arts-phd",
    level: "UG",
    duration: "3 Years • Regular",
  },
  {
    name: "B.LIB",
    fullTitle: "Bachelor of Library & Information Science",
    category: "Arts, Journalism & Library Science",
    streamGroup: "science-arts-phd",
    level: "UG",
    duration: "1 Year • Regular",
  },
  {
    name: "D.LIB.",
    fullTitle: "Diploma in Library & Information Science",
    category: "Arts, Journalism & Library Science",
    streamGroup: "science-arts-phd",
    level: "Diploma",
    duration: "1 Year • Regular",
  },
  {
    name: "PH.D",
    fullTitle: "Doctor of Philosophy",
    category: "Doctoral",
    streamGroup: "science-arts-phd",
    level: "Doctoral",
    duration: "Regular Research",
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
  { id: "all", label: "All Courses", count: COURSES.length },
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
