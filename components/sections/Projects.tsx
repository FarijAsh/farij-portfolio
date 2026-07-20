"use client";

import { useInView } from "framer-motion";
import { featuredProjects } from "@/data/featuredProjects";
import ProjectCard from "@/components/projects/ProjectCard";
import { useEffect, useRef } from "react";
import { useActiveSection } from "@/context/ActiveSectionContext";
export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: false,
    amount: 0.25,
  });
  const { setActiveSection } = useActiveSection();

  useEffect(() => {
    if (isInView) {
      setActiveSection("projects");
    }
  }, [isInView, setActiveSection]);

  return (
    <section id="projects" ref={ref} className="scroll-mt-28 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Portfolio
          </p>

          <h2 className="mb-5 text-4xl font-bold text-white md:text-5xl">
            Featured Projects
          </h2>

          <p className="max-w-3xl leading-8 text-gray-400">
            A collection of real-world infrastructure projects, internship
            experience, and enterprise networking implementations demonstrating
            practical skills in IT infrastructure, networking, and technical
            support.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
