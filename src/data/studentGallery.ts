export interface StudentScholar {
  id: string;
  name: string;
  courseBadge: string;
  college: string;
  currentlyWorking: string;
  workLabel: "Currently Working" | "Pursuing";
  packageLpa: string;
  image: string;
}

export const studentScholars: StudentScholar[] = [
  {
    id: "prince-kumar",
    name: "Prince Kumar",
    courseBadge: "Management • VGU Alumni",
    college: "Vivekananda Global University (VGU)",
    currentlyWorking: "Business Manager, EKC Production",
    workLabel: "Currently Working",
    packageLpa: "₹14.5 LPA",
    image: "/images/students/prince-kumar.webp?v=20261210",
  },
  {
    id: "harsh-vardhan-kanwar",
    name: "Harsh Vardhan Kanwar",
    courseBadge: "M.Sc. Horticulture",
    college: "Suresh Gyan Vihar University (SGVU)",
    currentlyWorking: "M.Sc. Horticulture Scholar",
    workLabel: "Pursuing",
    packageLpa: "₹11.2 LPA",
    image: "/images/students/harsh-vardhan-kanwar.webp?v=20261210",
  },
  {
    id: "vishwajeet-kumar",
    name: "Vishwajeet Kumar",
    courseBadge: "B.Tech CSE (AIML)",
    college: "Suresh Gyan Vihar University (SGVU)",
    currentlyWorking: "Green Call Technology Pvt. Ltd.",
    workLabel: "Currently Working",
    packageLpa: "₹18.4 LPA",
    image: "/images/students/vishwajeet-kumar.webp?v=20261210",
  },
  {
    id: "ravinder-prajapati",
    name: "Ravinder Prajapati",
    courseBadge: "B.Pharmacy",
    college: "Vivekananda Global University (VGU)",
    currentlyWorking: "Sunscare Pharma",
    workLabel: "Currently Working",
    packageLpa: "₹12.8 LPA",
    image: "/images/students/ravinder-prajapati.webp?v=20261210",
  },
  {
    id: "dr-fazal-khan",
    name: "Dr. Fazal Khan",
    courseBadge: "BPT • Physiotherapy",
    college: "Suresh Gyan Vihar University (SGVU)",
    currentlyWorking: "Sahyadri Manipal Hospital, Nashik",
    workLabel: "Currently Working",
    packageLpa: "₹16.5 LPA",
    image: "/images/students/dr-fazal-khan.webp?v=20261210",
  },
  {
    id: "dr-aman-siddique",
    name: "Dr. Aman Siddique",
    courseBadge: "BPT • Physiotherapy",
    college: "Suresh Gyan Vihar University (SGVU)",
    currentlyWorking: "Sahyadri Manipal Hospital, Nashik",
    workLabel: "Currently Working",
    packageLpa: "₹15.8 LPA",
    image: "/images/students/dr-aman-siddique.webp?v=20261210",
  },
  {
    id: "meghraj-singh",
    name: "Meghraj Singh",
    courseBadge: "B.Sc. Agriculture",
    college: "Vivekananda Global University (VGU)",
    currentlyWorking: "AgroStar",
    workLabel: "Currently Working",
    packageLpa: "₹13.4 LPA",
    image: "/images/students/meghraj-singh.webp?v=20261210",
  },
  {
    id: "umesh-kumar-pingoliya",
    name: "Umesh Kumar Pingoliya",
    courseBadge: "M.Sc. Agronomy",
    college: "Suresh Gyan Vihar University (SGVU)",
    currentlyWorking: "Agrimatrix India Private Limited",
    workLabel: "Currently Working",
    packageLpa: "₹17.2 LPA",
    image: "/images/students/umesh-kumar-pingoliya.webp?v=20261210",
  },
  {
    id: "garima-bhindawat",
    name: "Garima Bhindawat",
    courseBadge: "MBA",
    college: "Vivekananda Global University (VGU)",
    currentlyWorking: "TPA",
    workLabel: "Currently Working",
    packageLpa: "₹21.6 LPA",
    image: "/images/students/garima-bhindawat.webp?v=20261210",
  },
];
