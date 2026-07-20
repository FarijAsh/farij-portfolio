"use client";

import { useRef, useEffect } from "react";
import { useInView } from "framer-motion";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { GraduationCap, Briefcase, Target } from "lucide-react";
import FadeUp from "@/components/animations/FadeUp";
import AccordionCard from "@/components/ui/AccordionCard";

export default function About() {
  const { setActiveSection } = useActiveSection();

  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: false,
    amount: 0.5,
  });

  useEffect(() => {
    if (isInView) {
      setActiveSection("about");
    }
  }, [isInView, setActiveSection]);

  return (
    <section ref={ref} id="about" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-16 lg:grid-cols-2">
        {/* LEFT */}
        <FadeUp>
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#C8A96A]">
              About Me
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Building a Career in
              <span className="text-[#C8A96A]"> IT Infrastructure</span>
            </h2>

            <p className="mt-8 leading-8 text-neutral-400">
              I am an Informatics Engineering student with hands-on experience
              in IT Support and Network Infrastructure. Passionate about solving
              technical challenges, learning new technologies, and building
              reliable IT systems.
              <br />
              <br />
              My long-term goal is to become an IT Governance, Risk & Compliance
              professional while continuously strengthening my expertise in
              networking, infrastructure, and enterprise technologies.
            </p>
          </div>
        </FadeUp>

        {/* RIGHT */}
        <FadeUp delay={0.2}>
          <div className="space-y-6">
            <AccordionCard title="Education" icon={<GraduationCap size={26} />}>
              <h4 className="font-semibold text-white">
                Bachelor&apos;s Degree in Informatics Engineering
              </h4>

              <p>Institut Teknologi dan Bisnis Swadharma</p>

              <p>2024 - Present</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#C8A96A]/20 px-3 py-1 text-sm text-[#C8A96A]">
                  Networking
                </span>

                <span className="rounded-full bg-[#C8A96A]/20 px-3 py-1 text-sm text-[#C8A96A]">
                  Database
                </span>

                <span className="rounded-full bg-[#C8A96A]/20 px-3 py-1 text-sm text-[#C8A96A]">
                  Information Security
                </span>

                <span className="rounded-full bg-[#C8A96A]/20 px-3 py-1 text-sm text-[#C8A96A]">
                  IT Governance
                </span>
              </div>
            </AccordionCard>

            <AccordionCard title="Experience" icon={<Briefcase size={26} />}>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-white">PT Protelindo</h4>

                  <p className="text-sm text-neutral-500">
                    Network Infrastructure Intern
                  </p>

                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    <li>Network Topology Deployment</li>
                    <li>Switch Mounting & Basic Configuration</li>
                    <li>Network Infrastructure Installation & Maintenance</li>
                    <li>Network Connectivity Testing & Troubleshooting</li>
                    <li>On-site Infrastructure Support</li>
                  </ul>
                </div>

                <hr className="border-neutral-700" />

                <div>
                  <h4 className="font-semibold text-white">
                    Computer Laboratory
                  </h4>

                  <p className="text-sm text-neutral-500">
                    Laboratory Technician
                  </p>

                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    <li>Hardware Troubleshooting</li>
                    <li>Windows Installation & Configuration</li>
                    <li>LAN Configuration</li>
                    <li>Student Technical Support</li>
                  </ul>
                </div>
              </div>
            </AccordionCard>

            <AccordionCard title="Career Goal" icon={<Target size={26} />}>
              <div className="space-y-4">
                <div className="rounded-xl border border-neutral-700 p-4">
                  IT Support
                </div>

                <div className="text-center text-[#C8A96A]">↓</div>

                <div className="rounded-xl border border-neutral-700 p-4">
                  IT Infrastructure Engineer
                </div>

                <div className="text-center text-[#C8A96A]">↓</div>

                <div className="rounded-xl border border-neutral-700 p-4">
                  Infrastructure Specialist
                </div>

                <div className="text-center text-[#C8A96A]">↓</div>

                <div className="rounded-xl border border-[#C8A96A] bg-[#C8A96A]/10 p-4 font-semibold text-[#C8A96A]">
                  IT Governance, Risk & Compliance
                </div>
              </div>
            </AccordionCard>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
