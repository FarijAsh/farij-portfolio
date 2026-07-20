export interface FeaturedProject {
  id: number;
  slug: string;

  title: string;
  category: string;
  image: string;

  overview: string;
  role: string;

  technologies: string[];
  contributions: string[];
  lessons: string[];

  documentation?: string;

  github?: string;
  demo?: string;
}
export function getProjectBySlug(slug: string) {
  return featuredProjects.find((project) => project.slug === slug);
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 1,

    slug: "enterprise-network",

    title: "Enterprise Network Infrastructure Design",

    category: "Network Infrastructure",

    image: "/images/projects/enterprise-network-design.png",

    overview:
      "Designed and implemented a multi-site enterprise network infrastructure using Cisco Packet Tracer and MikroTik RouterOS. The project includes VLAN segmentation, RIP dynamic routing, DHCP, DNS, Hotspot deployment, Layer 7 Firewall implementation, IP addressing, and infrastructure documentation.",

    role: "Network Infrastructure Engineer",

    technologies: [
      "Cisco Packet Tracer",
      "Cisco IOS",
      "MikroTik RouterOS",
      "WinBox",
      "VLAN",
      "RIP",
      "DHCP",
      "DNS",
      "Hotspot",
      "Layer 7 Firewall",
    ],

    contributions: [
      "Designed a multi-site enterprise network topology.",
      "Configured VLAN segmentation across multiple departments.",
      "Implemented RIP dynamic routing between branch routers.",
      "Configured DHCP, DNS, and Hotspot services using MikroTik.",
      "Implemented Layer 7 Firewall rules for website filtering.",
      "Prepared complete network documentation and IP addressing.",
    ],

    lessons: [
      "Enterprise Network Design",
      "Routing & Switching",
      "MikroTik Administration",
      "Network Segmentation",
      "Infrastructure Planning",
      "Technical Documentation",
    ],

    documentation: "/documents/enterprise-network.pdf",
  },

  {
    id: 2,
    slug: "protelindo-internship",

    title: "PT Protelindo Network Infrastructure Internship",

    category: "Internship",

    image: "/images/projects/protelindo-cover.jpg",

    overview:
      "Completed a 3-month internship at PT Protelindo supporting network infrastructure deployment, hardware installation, documentation, and field operations for telecommunication sites while following professional industry standards.",

    role: "Network Infrastructure Intern supporting installation, inspection, documentation, and network deployment activities.",

    technologies: [
      "MikroTik",
      "Cisco",
      "Fiber Optic",
      "GPON",
      "WinBox",
      "PuTTY",
      "Microsoft Visio",
      "Draw.io",
    ],

    contributions: [
      "Assisted network infrastructure installation.",
      "Performed hardware inspection and verification.",
      "Supported cable management activities.",
      "Prepared technical documentation.",
      "Worked with senior engineers during field deployment.",
    ],

    lessons: [
      "Understood enterprise network deployment workflow.",
      "Improved teamwork and communication.",
      "Learned infrastructure documentation standards.",
      "Experienced real-world troubleshooting process.",
      "Applied networking knowledge in production environments.",
    ],

    documentation: "/documents/protelindo.pdf",
  },
];
