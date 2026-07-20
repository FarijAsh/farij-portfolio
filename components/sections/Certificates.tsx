"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

import { useActiveSection } from "@/context/ActiveSectionContext";

import { certificates } from "@/data/certificates";
import CertificateCard from "@/components/certificates/CertificateCard";

export default function Certificates() {
  const { setActiveSection } = useActiveSection();

  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: false,
    amount: 0.25,
  });

  useEffect(() => {
    if (isInView) {
      setActiveSection("certifications");
    }
  }, [isInView, setActiveSection]);

  return (
    <section
      id="certifications"
      ref={ref}
      className="scroll-mt-28 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A96A]">
            Certifications
          </p>

          <h2 className="mb-5 text-4xl font-bold md:text-5xl">
            Professional Certification
          </h2>

          <p className="max-w-3xl leading-8 text-neutral-400">
            Industry-recognized certifications demonstrating competency in
            networking, IT infrastructure, and continuous professional
            development.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 lg:grid-cols-2">
          {certificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}