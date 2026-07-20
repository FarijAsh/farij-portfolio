"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

import { useActiveSection } from "@/context/ActiveSectionContext";
import { contact } from "@/data/contact";
import ContactCard from "@/components/contact/ContactCard";

export default function Contact() {
  const { setActiveSection } = useActiveSection();

  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: false,
    amount: 0.5,
  });

  useEffect(() => {
    if (isInView) {
      setActiveSection("contact");
    }
  }, [isInView, setActiveSection]);

  return (
    <section ref={ref} id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm uppercase tracking-[0.3em] text-[#C8A96A]">
          Contact
        </p>

        <h2 className="mt-4 text-5xl font-bold">Let&apos;s Work Together</h2>

        <p className="mt-6 max-w-3xl leading-8 text-neutral-400">
          Feel free to reach out for IT infrastructure, networking, technical
          support, or collaboration opportunities.
        </p>

        <div className="mt-16">
          <ContactCard contact={contact} />
        </div>
      </div>
    </section>
  );
}
