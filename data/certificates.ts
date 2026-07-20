export interface Certificate {
  id: number;
  slug: string;

  title: string;
  issuer: string;
  year: string;

  image: string;
  pdf: string;

  description: string;

  skills: string[];
}

export const certificates: Certificate[] = [
  {
    id: 1,
    slug: "bnsp-network-engineering",
    title: "Computer Network Engineering Qualification II",
    issuer: "BNSP / LSP SMK Tunas Harapan",
    year: "2024",
    image: "/images/certificates/bnsp.jpg",
    pdf: "/documents/certificates/bnsp.pdf",
    description:
      "National competency certification in Computer Network Engineering based on the Indonesian National Qualification Framework (KKNI Level II).",
    skills: [
      "Network Installation",
      "Network Troubleshooting",
      "Switch Configuration",
      "IP Addressing",
      "Network Maintenance",
    ],
  },

  {
    id: 2,
    slug: "protelindo-internship",
    title: "Industrial Internship Certificate",
    issuer: "PT Protelindo Telekomunikasi Indonesia",
    year: "2023",
    image: "/images/certificates/protelindo.jpg",
    pdf: "/documents/certificates/pkl.pdf",
    description:
      "Completed a 3-month industrial internship in the IT Infrastructure Department.",
    skills: [
      "IT Infrastructure",
      "Network Deployment",
      "Fiber Optic",
      "Documentation",
      "Field Operation",
    ],
  },

  {
    id: 3,
    slug: "ict-training",
    title: "Information and Communication Technology (ICT) Competency Training",
    issuer:
      "Pusat Pengembangan Kompetensi Pendidik, Tenaga Kependidikan dan Kejuruan Jakarta Barat",
    year: "2023",
    image: "/images/certificates/ict-training.jpg",
    pdf: "/documents/certificates/ict-training.pdf",
    description:
      "Completed ICT competency enhancement training in Computer and Network Engineering.",
    skills: [
      "Networking",
      "Computer Hardware",
      "Windows",
      "LAN",
      "Basic Server",
    ],
  },
];

export function getCertificateBySlug(slug: string) {
  return certificates.find((item) => item.slug === slug);
}
