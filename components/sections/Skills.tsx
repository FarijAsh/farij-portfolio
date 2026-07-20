"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

import { useActiveSection } from "@/context/ActiveSectionContext";

import FadeUp from "@/components/animations/FadeUp";
import SkillBadge from "@/components/ui/SkillBadge";
import SkillCategory from "@/components/ui/SkillCategory";

import { Network, Monitor, ShieldCheck } from "lucide-react";

export default function Skills() {
  const { setActiveSection } = useActiveSection();

  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: false,
    amount: 0.5,
  });

  useEffect(() => {
    if (isInView) {
      setActiveSection("skills");
    }
  }, [isInView, setActiveSection]);

  return (
    <section ref={ref} id="skills" className="mx-auto max-w-7xl px-6 py-24">
      <FadeUp>
        <div className="mb-14">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#C8A96A]">
            Technical Skills
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Skills &<span className="text-[#C8A96A]"> Expertise</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-neutral-400">
            My technical foundation is focused on IT Infrastructure, Networking,
            and IT Support. I continuously expand my knowledge in IT Governance,
            Risk Management, and Cybersecurity.
          </p>
        </div>
      </FadeUp>

      <div className="space-y-8">
        <SkillCategory
          delay={0.1}
          title="Core Expertise"
          icon={<Network size={28} />}
        >
          <SkillBadge label="Cisco" delay={0.1} />
          <SkillBadge label="MikroTik" delay={0.2} />
          <SkillBadge label="Windows" delay={0.3} />
          <SkillBadge label="TCP/IP" delay={0.4} />
          <SkillBadge label="Routing" delay={0.5} />
          <SkillBadge label="Switching" delay={0.6} />
          <SkillBadge label="VLAN" delay={0.7} />
          <SkillBadge label="Hardware Troubleshooting" delay={0.8} />
        </SkillCategory>

        <SkillCategory
          delay={0.2}
          title="Supporting Skills"
          icon={<Monitor size={28} />}
        >
          <SkillBadge label="IT Support" delay={0.1} />
          <SkillBadge label="VMware" delay={0.2} />
          <SkillBadge label="Microsoft Office" delay={0.3} />
          <SkillBadge label="Documentation" delay={0.4} />
          <SkillBadge label="Microsoft Excel" delay={0.5} />
          <SkillBadge label="Problem Solving" delay={0.6} />
          <SkillBadge label="Draw.io" delay={0.7} />
        </SkillCategory>

        <SkillCategory
          delay={0.3}
          title="Currently Learning"
          icon={<ShieldCheck size={28} />}
        >
          <SkillBadge label="Windows Server" delay={0.1} />
          <SkillBadge label="ISO 27001" delay={0.2} />
          <SkillBadge label="COBIT 2019" delay={0.3} />
          <SkillBadge label="Risk Management" delay={0.4} />
          <SkillBadge label="Cybersecurity" delay={0.5} />
          <SkillBadge label="Linux" delay={0.7} />
          <SkillBadge label="Wireshark" delay={0.8} />
          <SkillBadge label="FortiGate" delay={0.9} />
        </SkillCategory>
      </div>
    </section>
  );
}
