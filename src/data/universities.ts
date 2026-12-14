export type UniversityRegion =
  | "Jaipur, Rajasthan"
  | "Delhi NCR & UP"
  | "Punjab & Haryana"
  | "Gujarat & MP"
  | "Uttarakhand"
  | "West & South India";

export type UniversityStream =
  | "Management"
  | "Tech & IT"
  | "Engineering"
  | "Pharmacy & Health"
  | "Law"
  | "Design & Humanities";

export interface PartnerUniversity {
  slug: string;
  name: string;
  shortName: string;
  location: string;
  region: UniversityRegion;
  logoPath?: string;
  logoSurface?: "light" | "dark";
  accreditation: string;
  streams: UniversityStream[];
  popularPrograms: string[];
  brochureUrl?: string;
  featured?: boolean;
}

export const UNIVERSITY_STREAMS: UniversityStream[] = [
  "Management",
  "Tech & IT",
  "Engineering",
  "Pharmacy & Health",
  "Law",
  "Design & Humanities",
];

export const UNIVERSITY_REGIONS: UniversityRegion[] = [
  "Jaipur, Rajasthan",
  "Delhi NCR & UP",
  "Punjab & Haryana",
  "Gujarat & MP",
  "Uttarakhand",
  "West & South India",
];

export function filterPartnerUniversities(
  list: PartnerUniversity[],
  options: {
    searchQuery: string;
    stream?: string;
    region?: string;
  }
): PartnerUniversity[] {
  const query = options.searchQuery.trim().toLowerCase();
  const stream = options.stream ?? "all";
  const region = options.region ?? "all";

  return list.filter((uni) => {
    if (stream !== "all" && !uni.streams.includes(stream as UniversityStream)) {
      return false;
    }
    if (region !== "all" && uni.region !== region) {
      return false;
    }
    if (query) {
      const haystacks = [
        uni.name,
        uni.shortName,
        uni.location,
        ...uni.popularPrograms,
        ...uni.streams,
      ];
      return haystacks.some((val) => val.toLowerCase().includes(query));
    }
    return true;
  });
}

export const PARTNER_UNIVERSITIES: PartnerUniversity[] = [
  {
    slug: "vivekananda-global-university-jaipur",
    name: "Vivekananda Global University (VGU), Jaipur",
    shortName: "VGU Jaipur",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/vgu-jaipur.png",
    logoSurface: "light",
    accreditation: "UGC • AICTE • BCI",
    streams: ["Engineering", "Management", "Tech & IT", "Law", "Design & Humanities"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "BCA", "BA+LLB", "B.Des"],
    featured: true,
  },
  {
    slug: "amity-university-jaipur",
    name: "Amity University, Jaipur",
    shortName: "Amity Jaipur",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/amity-jaipur.png",
    logoSurface: "light",
    accreditation: "UGC • AICTE",
    streams: ["Management", "Engineering", "Tech & IT", "Law", "Design & Humanities"],
    popularPrograms: ["BBA", "MBA", "B.Tech", "BCA", "BA+LLB", "B.Des"],
    brochureUrl: "https://amity.edu/pdf/Admission-Prospectus-2026.pdf",
    featured: true,
  },
  {
    slug: "jaipur-national-university",
    name: "Jaipur National University (JNU), Jaipur",
    shortName: "JNU Jaipur",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/jnu-jaipur.png",
    logoSurface: "light",
    accreditation: "UGC • PCI • BCI",
    streams: ["Management", "Tech & IT", "Engineering", "Pharmacy & Health", "Law"],
    popularPrograms: ["BBA", "MBA", "B.Tech", "B.Pharmacy", "BPT", "LLB"],
    brochureUrl: "https://www.jnujaipur.ac.in/pdf/brochure-2025-26.pdf",
    featured: true,
  },
  {
    slug: "apex-university-jaipur",
    name: "Apex University, Jaipur",
    shortName: "Apex Jaipur",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/apex-jaipur.png",
    logoSurface: "light",
    accreditation: "UGC • PCI • BCI",
    streams: ["Management", "Tech & IT", "Pharmacy & Health", "Law", "Engineering"],
    popularPrograms: ["BBA", "MBA", "BCA", "B.Pharmacy", "BPT", "BA+LLB"],
    brochureUrl:
      "https://apexuniversity.co.in/apex-brochure/COMMERCE%20&%20management%202026.pdf",
    featured: true,
  },
  {
    slug: "suresh-gyan-vihar-university-jaipur",
    name: "Suresh Gyan Vihar University (SGVU), Jaipur",
    shortName: "SGVU Jaipur",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/sgvu-jaipur.png",
    logoSurface: "light",
    accreditation: "UGC • AICTE • PCI",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "BCA", "B.Pharmacy", "MCA"],
    brochureUrl:
      "https://gyanvihar.org/wp-content/uploads/attach/fees-structure.pdf",
    featured: true,
  },
  {
    slug: "lovely-professional-university-jalandhar",
    name: "Lovely Professional University (LPU), Jalandhar",
    shortName: "LPU",
    location: "Jalandhar, Punjab",
    region: "Punjab & Haryana",
    logoPath: "/images/universities/lpu-jalandhar.svg",
    logoSurface: "light",
    accreditation: "UGC • AICTE • PCI",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health", "Law", "Design & Humanities"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "BCA", "B.Pharmacy", "B.Des"],
    brochureUrl:
      "https://lpu.in/lpu-assets/download/prospectus/guidelines-and-application-forms-part-c.pdf",
    featured: true,
  },
  {
    slug: "jecrc-university-jaipur",
    name: "JECRC University, Jaipur",
    shortName: "JECRC",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/jecrc-jaipur.webp",
    logoSurface: "light",
    accreditation: "UGC • AICTE",
    streams: ["Engineering", "Tech & IT", "Management", "Law", "Design & Humanities"],
    popularPrograms: ["B.Tech", "BBA", "BCA", "MBA", "MCA", "BA+LLB"],
    brochureUrl:
      "https://jecrcuniversity.edu.in/wp-content/uploads/2026/04/JU-Information-Brochure-2026.pdf",
  },
  {
    slug: "jk-lakshmipat-university-jaipur",
    name: "JK Lakshmipat University (JKLU), Jaipur",
    shortName: "JKLU Jaipur",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/jklu-jaipur.png",
    logoSurface: "light",
    accreditation: "UGC Approved",
    streams: ["Engineering", "Management", "Design & Humanities", "Tech & IT"],
    popularPrograms: ["B.Tech", "BBA", "B.Des", "MBA", "M.Tech"],
    brochureUrl: "https://jklu.edu.in/pdf/BBA_Brochure.pdf",
  },
  {
    slug: "iilm-university-jaipur",
    name: "IILM University, Jaipur",
    shortName: "IILM Jaipur",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/iilm-university.png",
    logoSurface: "light",
    accreditation: "UGC Approved",
    streams: ["Management", "Tech & IT", "Law", "Design & Humanities"],
    popularPrograms: ["BBA", "MBA", "BCA", "BA+LLB", "B.Des"],
    brochureUrl:
      "https://iilm.edu/jaipur/wp-content/uploads/sites/4/2026/02/IILM-Jaipur-Brochure-for-AY-2026-1-1.pdf",
  },
  {
    slug: "nims-university-jaipur",
    name: "NIMS University, Jaipur",
    shortName: "NIMS Jaipur",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/nims-jaipur.webp",
    logoSurface: "light",
    accreditation: "UGC • PCI • BCI",
    streams: ["Pharmacy & Health", "Engineering", "Management", "Tech & IT", "Law"],
    popularPrograms: ["B.Pharmacy", "BPT", "B.Tech", "BBA", "MBA", "LLB"],
    brochureUrl: "https://nimsuniversity.org/downloads/Brochure/NIMS_Brochure.pdf",
  },
  {
    slug: "sunstone-vgu-campus-jaipur",
    name: "Sunstone (VGU Campus), Jaipur",
    shortName: "Sunstone VGU",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/sunstone-vgu.png",
    logoSurface: "light",
    accreditation: "UGC Partner Campus",
    streams: ["Management", "Tech & IT"],
    popularPrograms: ["BBA", "MBA", "BCA", "MCA"],
  },
  {
    slug: "poddar-group-of-institutions-jaipur",
    name: "Poddar Group of Institutions, Jaipur",
    shortName: "Poddar Jaipur",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/poddar-jaipur.png",
    logoSurface: "light",
    accreditation: "AICTE • University Affiliated",
    streams: ["Management", "Tech & IT", "Design & Humanities"],
    popularPrograms: ["BBA", "BCA", "MBA", "B.Com", "B.Sc", "B.Des"],
  },
  {
    slug: "university-of-technology-jaipur",
    name: "University of Technology (UOT), Jaipur",
    shortName: "UOT Jaipur",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/uot-jaipur.svg",
    logoSurface: "light",
    accreditation: "UGC • PCI • BCI",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health", "Law"],
    popularPrograms: ["B.Tech", "BBA", "BCA", "MBA", "B.Pharmacy", "LLB"],
  },
  {
    slug: "pratap-university-jaipur",
    name: "Pratap University, Jaipur",
    shortName: "Pratap Jaipur",
    location: "Jaipur, Rajasthan",
    region: "Jaipur, Rajasthan",
    logoPath: "/images/universities/pratap-jaipur.png",
    logoSurface: "light",
    accreditation: "UGC • PCI • AICTE",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health"],
    popularPrograms: ["B.Tech", "BBA", "BCA", "MBA", "D.Pharma", "B.Pharmacy"],
  },
  {
    slug: "gla-university-mathura",
    name: "GLA University, Mathura",
    shortName: "GLA Mathura",
    location: "Mathura, Uttar Pradesh",
    region: "Delhi NCR & UP",
    logoPath: "/images/universities/gla-mathura.webp",
    logoSurface: "light",
    accreditation: "UGC • AICTE • PCI",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health", "Law"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "BCA", "MCA", "B.Pharmacy"],
    brochureUrl: "https://gla.ac.in/gla_pdfs/pdf/admission_booklet.pdf",
  },
  {
    slug: "iilm-university-greater-noida",
    name: "IILM University, Greater Noida",
    shortName: "IILM Noida",
    location: "Greater Noida, Uttar Pradesh",
    region: "Delhi NCR & UP",
    logoPath: "/images/universities/iilm-university.png",
    logoSurface: "light",
    accreditation: "UGC • AICTE • BCI",
    streams: ["Management", "Engineering", "Tech & IT", "Law", "Design & Humanities"],
    popularPrograms: ["BBA", "MBA", "B.Tech", "BCA", "BA+LLB", "B.Des"],
    brochureUrl:
      "https://iilm.edu/greater-noida/wp-content/uploads/sites/3/2026/04/iilm-university-brochure-2026.pdf",
  },
  {
    slug: "bennett-university-greater-noida",
    name: "Bennett University, Greater Noida",
    shortName: "Bennett Univ",
    location: "Greater Noida, Uttar Pradesh",
    region: "Delhi NCR & UP",
    logoPath: "/images/universities/bennett-noida.png",
    logoSurface: "light",
    accreditation: "UGC • BCI",
    streams: ["Engineering", "Management", "Tech & IT", "Law", "Design & Humanities"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "BCA", "BA+LLB", "BJMC"],
    brochureUrl:
      "https://www.bennett.edu.in/wp-content/uploads/2026/01/Bennett-University-School-of-Design-AY-2026_compressed.pdf",
  },
  {
    slug: "sanskriti-university-mathura",
    name: "Sanskriti University, Mathura",
    shortName: "Sanskriti Univ",
    location: "Mathura, Uttar Pradesh",
    region: "Delhi NCR & UP",
    logoPath: "/images/universities/sanskriti-mathura.png",
    logoSurface: "light",
    accreditation: "UGC • PCI • AICTE",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health", "Law"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "B.Pharmacy", "BPT", "BA+LLB"],
    brochureUrl: "https://www.sanskriti.edu.in/pdf/brochure.pdf",
  },
  {
    slug: "chandigarh-university",
    name: "Chandigarh University (CU), Mohali",
    shortName: "Chandigarh Univ",
    location: "Mohali, Punjab",
    region: "Punjab & Haryana",
    logoPath: "/images/universities/cu-mohali.png",
    logoSurface: "light",
    accreditation: "UGC • AICTE • PCI • BCI",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health", "Law", "Design & Humanities"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "BCA", "MCA", "B.Pharmacy"],
    brochureUrl:
      "https://cuchd.in/engineering/assets/brochures/me-cse-brochure.pdf",
  },
  {
    slug: "chandigarh-group-of-colleges",
    name: "Chandigarh Group of Colleges (CGC), Mohali",
    shortName: "CGC Mohali",
    location: "Mohali, Punjab",
    region: "Punjab & Haryana",
    logoPath: "/images/universities/cgc-mohali.png",
    logoSurface: "light",
    accreditation: "AICTE • PCI",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health"],
    popularPrograms: ["B.Tech", "BBA", "BCA", "MBA", "MCA", "B.Pharmacy"],
  },
  {
    slug: "geeta-university-panipat",
    name: "Geeta University, Panipat",
    shortName: "Geeta Univ",
    location: "Panipat, Haryana",
    region: "Punjab & Haryana",
    logoPath: "/images/universities/geeta-panipat.webp",
    logoSurface: "light",
    accreditation: "UGC • PCI • BCI",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health", "Law"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "BCA", "B.Pharmacy", "LLB"],
    brochureUrl:
      "https://geetauniversity.edu.in/uploads/all/2690/pharmacy-brochure.pdf",
  },
  {
    slug: "parul-university-vadodara",
    name: "Parul University, Vadodara",
    shortName: "Parul Univ",
    location: "Vadodara, Gujarat",
    region: "Gujarat & MP",
    logoPath: "/images/universities/parul-vadodara.svg",
    logoSurface: "light",
    accreditation: "UGC • AICTE • PCI • BCI",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health", "Law", "Design & Humanities"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "B.Pharmacy", "BPT", "B.Des"],
    brochureUrl:
      "https://www.paruluniversity.ac.in/wp-content/uploads/2026/07/brochure.pdf",
  },
  {
    slug: "marwadi-university-rajkot",
    name: "Marwadi University, Rajkot",
    shortName: "Marwadi Univ",
    location: "Rajkot, Gujarat",
    region: "Gujarat & MP",
    logoPath: "/images/universities/marwadi-rajkot.png",
    logoSurface: "light",
    accreditation: "UGC • AICTE • BCI",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health", "Law"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "BCA", "B.Pharmacy", "BA+LLB"],
    brochureUrl:
      "https://www.marwadiuniversity.ac.in/wp-content/uploads/2026/05/MU_Prospectus_2026.pdf",
  },
  {
    slug: "p-p-savani-university",
    name: "P P Savani University (PPSU), Surat",
    shortName: "PPSU Surat",
    location: "Surat, Gujarat",
    region: "Gujarat & MP",
    logoPath: "/images/universities/ppsu-surat.png",
    logoSurface: "light",
    accreditation: "UGC • PCI",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health", "Design & Humanities"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "BCA", "B.Pharmacy", "BPT"],
    brochureUrl:
      "https://www.ppsu.ac.in/downloads/NIC%20Brochure-April%202025-8%20Pages%20V2%20(2).pdf",
  },
  {
    slug: "juet-guna",
    name: "Jaypee University of Engineering & Technology (JUET), Guna",
    shortName: "JUET Guna",
    location: "Guna, Madhya Pradesh",
    region: "Gujarat & MP",
    logoPath: "/images/universities/juet-guna.png",
    logoSurface: "light",
    accreditation: "UGC • AICTE",
    streams: ["Engineering", "Tech & IT"],
    popularPrograms: ["B.Tech", "M.Tech", "BCA", "B.Sc", "Ph.D"],
    brochureUrl:
      "https://juet.ac.in/uploads/2026/JUET-SupplAdmbrochure2026.pdf",
  },
  {
    slug: "graphic-era-university-dehradun",
    name: "Graphic Era University, Dehradun",
    shortName: "Graphic Era",
    location: "Dehradun, Uttarakhand",
    region: "Uttarakhand",
    logoPath: "/images/universities/graphic-era.webp",
    logoSurface: "light",
    accreditation: "UGC • AICTE",
    streams: ["Engineering", "Management", "Tech & IT", "Law", "Design & Humanities"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "BCA", "MCA", "BA+LLB"],
    brochureUrl:
      "https://geu.ac.in/uploads/page_section_attributes/taLisL4nRF99TAauefIBSuA2DE0G29elTBYdGKwe.pdf",
  },
  {
    slug: "roorkee-institute-of-technology",
    name: "Roorkee Institute of Technology (RIT), Roorkee",
    shortName: "RIT Roorkee",
    location: "Roorkee, Uttarakhand",
    region: "Uttarakhand",
    logoPath: "/images/universities/rit-roorkee.png",
    logoSurface: "light",
    accreditation: "AICTE • University Affiliated",
    streams: ["Engineering", "Management", "Tech & IT", "Pharmacy & Health"],
    popularPrograms: ["B.Tech", "M.Tech", "BBA", "MBA", "BCA", "MCA"],
  },
  {
    slug: "ajeenkya-dy-patil-university",
    name: "Ajeenkya DY Patil University (ADYPU), Pune",
    shortName: "ADYPU Pune",
    location: "Pune, Maharashtra",
    region: "West & South India",
    logoPath: "/images/universities/ajeenkya-dy-patil.png",
    logoSurface: "light",
    accreditation: "UGC • AICTE • BCI",
    streams: ["Engineering", "Management", "Tech & IT", "Law", "Design & Humanities"],
    popularPrograms: ["B.Tech", "BBA", "MBA", "BCA", "B.Des", "BA+LLB"],
  },
  {
    slug: "isms-pune",
    name: "ISMS Pune",
    shortName: "ISMS Pune",
    location: "Pune, Maharashtra",
    region: "West & South India",
    logoPath: "/images/universities/isms-pune.webp",
    logoSurface: "light",
    accreditation: "AICTE • University Affiliated",
    streams: ["Management"],
    popularPrograms: ["MBA", "BBA", "PGDM"],
  },
  {
    slug: "woxsen-university-hyderabad",
    name: "Woxsen University, Hyderabad",
    shortName: "Woxsen Univ",
    location: "Hyderabad, Telangana",
    region: "West & South India",
    logoPath: "/images/universities/woxsen-hyderabad.png",
    logoSurface: "light",
    accreditation: "UGC • AICTE • BCI",
    streams: ["Management", "Engineering", "Tech & IT", "Law", "Design & Humanities"],
    popularPrograms: ["BBA", "MBA", "B.Tech", "B.Des", "BA+LLB"],
    brochureUrl: "https://woxsen.edu.in/dps/mbabrochure.pdf",
  },
];
