export interface Lab {
  id: number;
  title: string;
  category: string;
  status: "Completed" | "In Progress";
  difficulty: "Beginner" | "Intermediate" | "Advanced";

  image: string;
  overview: string;

  environment: string[];
  technologies: string[];
  achievements: string[];
}

export const labs: Lab[] = [
  {
    id: 1,
    title: "Cisco Enterprise Networking Lab",
    category: "Networking",
    status: "Completed",
    difficulty: "Intermediate",
    image: "/images/labs/cisco.jpg",

    overview:
      "Designed and implemented an enterprise network simulation using Cisco Packet Tracer, covering switching, routing, VLAN segmentation, and network services.",

    environment: ["Cisco Packet Tracer"],

    technologies: [
      "VLAN",
      "Inter-VLAN Routing",
      "Static Routing",
      "RIP",
      "DHCP",
      "Switching",
      "Trunk",
    ],

    achievements: [
      "Configured VLAN segmentation.",
      "Configured trunk links between switches.",
      "Implemented inter-VLAN routing.",
      "Configured RIP routing.",
      "Configured DHCP services.",
      "Verified end-to-end connectivity.",
    ],
  },

  {
    id: 2,
    title: "MikroTik RouterOS Administration Lab",
    category: "Networking",
    status: "Completed",
    difficulty: "Intermediate",
    image: "/images/labs/mikrotik.jpg",

    overview:
      "Configured MikroTik RouterOS as an enterprise gateway including routing, DHCP, DNS, firewall, NAT, and hotspot services.",

    environment: ["MikroTik RouterOS", "WinBox"],

    technologies: [
      "DHCP Server",
      "DNS",
      "NAT",
      "Firewall Filter",
      "Hotspot",
      "Bridge",
    ],

    achievements: [
      "Configured DHCP Server.",
      "Configured DNS.",
      "Configured NAT.",
      "Configured Firewall Filter.",
      "Configured Hotspot authentication.",
      "Implemented bridge interfaces.",
    ],
  },

  {
    id: 3,
    title: "MikroTik WAN Failover & Bandwidth Management Lab",
    category: "Advanced Networking",
    status: "Completed",
    difficulty: "Advanced",
    image: "/images/labs/failover.jpg",

    overview:
      "Configured a dual WAN failover solution using MikroTik RouterOS with gateway monitoring and bandwidth management. Internet connectivity automatically switches to the secondary ISP when the primary gateway becomes unreachable, while Simple Queue is used to control bandwidth allocation for clients.",

    environment: ["MikroTik RouterOS", "WinBox"],

    technologies: [
      "Dual WAN",
      "Static Routing",
      "Check Gateway",
      "Simple Queue",
      "Bandwidth Management",
    ],

    achievements: [
      "Configured dual ISP topology.",
      "Configured static routes with different administrative distances.",
      "Implemented automatic WAN failover using Check Gateway.",
      "Configured bandwidth limiting with Simple Queue.",
      "Applied bandwidth policies to selected clients based on IP address.",
      "Verified automatic ISP failover and bandwidth enforcement.",
      "Applied bandwidth policies for hotspot users.",
    ],
  },

  

  {
    id: 4,
    title: "Windows Server Active Directory Lab",
    category: "System Administration",
    status: "In Progress",
    difficulty: "Intermediate",
    image: "/images/labs/windows-server.jpg",

    overview:
      "Building an Active Directory environment using Windows Server in VirtualBox to learn user management, DNS, DHCP, and Group Policy.",

    environment: ["Windows Server", "VirtualBox"],

    technologies: [
      "Active Directory",
      "DNS",
      "DHCP",
      "Group Policy",
      "Organizational Unit",
    ],

    achievements: [
      "Installed Domain Controller.",
      "Created Active Directory structure.",
      "Created Organizational Units.",
    ],
  },
  {
    id: 5,
    title: "FortiGate Firewall Lab",
    category: "Network Security",
    status: "In Progress",
    difficulty: "Intermediate",
    image: "/images/labs/fortigate.jpg",

    overview:
      "Building a FortiGate virtual firewall laboratory to learn firewall policies, routing, NAT, and enterprise network security.",

    environment: ["FortiGate VM"],

    technologies: [
      "Firewall Policy",
      "NAT",
      "Static Route",
      "Interface",
      "Policy",
    ],

    achievements: [
      
    ],
  },
];
