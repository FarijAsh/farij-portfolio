"use client";

import { experiences } from "@/data/experiences";
import ExperienceCard from "@/components/experience/ExperienceCard";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { useActiveSection } from "@/context/ActiveSectionContext";
export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: false,
    amount: 0.25,
  });
  const { setActiveSection } = useActiveSection();

  useEffect(() => {
    if (isInView) {
      setActiveSection("experience");
    }
  }, [isInView, setActiveSection]);
  return (
    <section id="experience" ref={ref} className="scroll-mt-28 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm uppercase tracking-[0.3em] text-[#C8A96A]">
          Career
        </p>

        <h2 className="mt-4 text-5xl font-bold">Experience</h2>

        <p className="mt-6 max-w-3xl text-neutral-400 leading-8">
          Professional experience, internship, and hands-on laboratory projects
          that have strengthened my expertise in IT infrastructure, networking,
          and technical support.
        </p>

        <div className="mt-16 space-y-8">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  );
}
