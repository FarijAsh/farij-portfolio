export interface Experience {
  id: number;
  company: string;
  position: string;
  period: string;
  type: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    company: "PT Profesional Telekomunikasi Indonesia (Protelindo)",
    position: "IT Infrastructure Intern",
    period: "2023",
    type: "Internship",

    description:
      "Supported enterprise network infrastructure deployment, installation, documentation, and maintenance across field operations.",

    responsibilities: [
      "Assisted in implementing network topology based on project requirements.",
      "Performed switch mounting and basic network switch configuration.",
      "Supported the installation and maintenance of network infrastructure devices.",
      "Conducted network connectivity verification and basic troubleshooting.",
      "Assisted the infrastructure team in daily operational and field deployment activities.",
    ],

    technologies: ["Cisco", "LAN", "Switching", "Network Documentation"],
  },

  {
    id: 2,
    company: "Computer Laboratory",
    position: "Laboratory Technician",
    period: "2022 - 2024",
    type: "Part-time",

    description:
      "Maintained laboratory computers, provided technical support, and assisted students during practical sessions.",

    responsibilities: [
      "Installed operating systems.",
      "Installed application software.",
      "Performed hardware troubleshooting.",
      "Maintained laboratory equipment.",
    ],

    technologies: ["Windows", "Hardware", "Networking"],
  },

  {
    id: 3,
    company: "Enterprise Networking Home Lab",
    position: "Home Lab Engineer",
    period: "2022 - Present",
    type: "Self Learning",

    description:
      "Designed and built enterprise networking laboratories using Cisco Packet Tracer and MikroTik RouterOS to simulate real-world network environments.",

    responsibilities: [
      "Configured VLAN.",
      "Configured RIP Routing.",
      "Configured DHCP services.",
      "Configured NAT.",
      "Configured DNS services.",
      "Configured Firewall rules.",
      "Configured Hotspot authentication.",
      "Configured Failover.",
      "Configured Load Balancing.",
    ],

    technologies: ["MikroTik","Cisco Packet Tracer"],
  },
];
