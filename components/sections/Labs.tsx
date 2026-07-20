"use client";

import { labs } from "@/data/labs";
import LabCard from "@/components/labs/LabCard";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { useActiveSection } from "@/context/ActiveSectionContext";
export default function Labs() {
    const ref = useRef<HTMLDivElement>(null);

const isInView = useInView(ref, {
  once: false,
  amount: 0.2,
});

const { setActiveSection } = useActiveSection();

useEffect(() => {
  if (isInView) {
    setActiveSection("labs");
  }
}, [isInView, setActiveSection]);
  return (
    <section
      id="labs"
      ref={ref}
      className="py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A96A]">
          Practice
        </p>

        <h2 className="mt-4 text-5xl font-bold">
          Networking Labs
        </h2>

        <p className="mt-6 max-w-3xl text-neutral-400 leading-8">
          Hands-on networking laboratories focused on enterprise networking, system administration, and network security through practical implementation and continuous learning.
        </p>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {labs.map((lab) => (
            <LabCard
              key={lab.id}
              lab={lab}
            />
          ))}
        </div>

      </div>
    </section>
  );
}