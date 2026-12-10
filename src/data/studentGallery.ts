export interface StudentScholar {
  id: string;
  name: string;
  courseBadge: string;
  college: string;
  currentlyWorking: string;
  workLabel: "Currently Working" | "Pursuing";
  image: string;
  hoverMessage: string;
}

export const studentScholars: StudentScholar[] = [
  {
    id: "prince-kumar",
    name: "Prince Kumar",
    courseBadge: "Management • VGU Alumni",
    college: "Vivekananda Global University (VGU)",
    currentlyWorking: "Business Manager, EKC Production",
    workLabel: "Currently Working",
    image: "/images/students/prince-kumar.webp?v=20261210",
    hoverMessage:
      "Walking into WGE's Jagatpura office cleared up all my confusion around VGU admissions and the fee structure. That guidance gave me the right foundation—today I'm managing business operations at EKC Production.",
  },
  {
    id: "harsh-vardhan-kanwar",
    name: "Harsh Vardhan Kanwar",
    courseBadge: "M.Sc. Horticulture",
    college: "Suresh Gyan Vihar University (SGVU)",
    currentlyWorking: "M.Sc. Horticulture Scholar",
    workLabel: "Pursuing",
    image: "/images/students/harsh-vardhan-kanwar.webp?v=20261210",
    hoverMessage:
      "Finding the right university for M.Sc. Horticulture felt overwhelming until I visited WGE. Their counselors walked me through SGVU's agriculture facilities, eligibility, and admission steps clearly—making the entire process completely stress-free.",
  },
  {
    id: "vishwajeet-kumar",
    name: "Vishwajeet Kumar",
    courseBadge: "B.Tech CSE (AIML)",
    college: "Suresh Gyan Vihar University (SGVU)",
    currentlyWorking: "Green Call Technology Pvt. Ltd.",
    workLabel: "Currently Working",
    image: "/images/students/vishwajeet-kumar.webp?v=20261210",
    hoverMessage:
      "Choosing AI & Machine Learning at SGVU was much easier after sitting down with the counselors at WGE. They helped me compare specialization options and fees honestly, and today I'm working at Green Call Technology Pvt. Ltd.",
  },
  {
    id: "ravinder-prajapati",
    name: "Ravinder Prajapati",
    courseBadge: "B.Pharmacy",
    college: "Vivekananda Global University (VGU)",
    currentlyWorking: "Sunscare Pharma",
    workLabel: "Currently Working",
    image: "/images/students/ravinder-prajapati.webp?v=20261210",
    hoverMessage:
      "I wanted a PCI-approved B.Pharma college in Jaipur with solid lab exposure, and WGE helped me shortlist VGU without any confusion. Their admission support made everything smooth, and today I'm working at Sunscare Pharma.",
  },
  {
    id: "dr-fazal-khan",
    name: "Dr. Fazal Khan",
    courseBadge: "BPT • Physiotherapy",
    college: "Suresh Gyan Vihar University (SGVU)",
    currentlyWorking: "Sahyadri Manipal Hospital, Nashik",
    workLabel: "Currently Working",
    image: "/images/students/dr-fazal-khan.webp?v=20261210",
    hoverMessage:
      "Getting proper guidance for BPT admissions and clinical hospital exposure was my main priority, and WGE helped me secure my seat at SGVU smoothly. That strong clinical foundation led me to my role at Sahyadri Manipal Hospital, Nashik.",
  },
  {
    id: "dr-aman-siddique",
    name: "Dr. Aman Siddique",
    courseBadge: "BPT • Physiotherapy",
    college: "Suresh Gyan Vihar University (SGVU)",
    currentlyWorking: "Sahyadri Manipal Hospital, Nashik",
    workLabel: "Currently Working",
    image: "/images/students/dr-aman-siddique.webp?v=20261210",
    hoverMessage:
      "I wanted clear, honest advice before committing to a four-year BPT program, and WGE laid out SGVU's curriculum and clinical rotations transparently. That right start gave me the confidence I bring every day to Sahyadri Manipal Hospital, Nashik.",
  },
  {
    id: "meghraj-singh",
    name: "Meghraj Singh",
    courseBadge: "B.Sc. Agriculture",
    college: "Vivekananda Global University (VGU)",
    currentlyWorking: "AgroStar",
    workLabel: "Currently Working",
    image: "/images/students/meghraj-singh.webp?v=20261210",
    hoverMessage:
      "Choosing B.Sc. Agriculture at VGU through WGE was one of my best decisions. Their team guided me through every step of the admission process without any hassle, and that strong practical foundation helped me land my role at AgroStar.",
  },
  {
    id: "umesh-kumar-pingoliya",
    name: "Umesh Kumar Pingoliya",
    courseBadge: "M.Sc. Agronomy",
    college: "Suresh Gyan Vihar University (SGVU)",
    currentlyWorking: "Agrimatrix India Private Limited",
    workLabel: "Currently Working",
    image: "/images/students/umesh-kumar-pingoliya.webp?v=20261210",
    hoverMessage:
      "Selecting SGVU for M.Sc. Agronomy became clear once WGE counselors compared research facilities, specializations, and fee details honestly. That supportive start in Jaipur prepared me well for my role at AgroStar.",
  },
  {
    id: "garima-bhindawat",
    name: "Garima Bhindawat",
    courseBadge: "MBA",
    college: "Vivekananda Global University (VGU)",
    currentlyWorking: "TPA",
    workLabel: "Currently Working",
    image: "/images/students/garima-bhindawat.webp?v=20261210",
    hoverMessage:
      "Pursuing my MBA at VGU was a smooth decision thanks to WGE's transparent 1-on-1 guidance on specializations, scholarships, and admission paperwork. Today I'm putting that management foundation to work at AgroStar.",
  },
];
