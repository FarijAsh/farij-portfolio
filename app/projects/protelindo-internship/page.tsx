import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { getProjectBySlug } from "@/data/featuredProjects";

export default function ProtelindoInternshipPage() {
  const project = getProjectBySlug("protelindo-internship");

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0B0B0B] text-white">
        <h1 className="text-2xl font-bold">Project not found.</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B0B0B] text-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        {/* Back */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-neutral-400 transition hover:text-[#C8A96A]"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </Link>

        {/* Header */}
        <div className="mt-10">
          <span className="rounded-full border border-[#C8A96A]/30 bg-[#C8A96A]/10 px-4 py-1 text-sm font-medium text-[#C8A96A]">
            {project.category}
          </span>

          <h1 className="mt-6 text-4xl font-bold md:text-5xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-neutral-400">
            {project.overview}
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative mt-12 aspect-video overflow-hidden rounded-3xl border border-white/10">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            sizes="(max-width:1024px) 100vw, 1200px"
            className="object-cover"
          />
        </div>

        {/* Technologies */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold">Technologies</h2>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Contributions */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold">Key Contributions</h2>

          <ul className="mt-8 space-y-4 text-neutral-300">
            {project.contributions.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </section>

        {/* Lessons */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold">Lessons Learned</h2>

          <ul className="mt-8 space-y-4 text-neutral-300">
            {project.lessons.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </section>

        {/* Documentation */}
        {project.documentation && (
          <section className="mt-20 border-t border-white/10 pt-10">
            <h2 className="text-3xl font-bold">Documentation</h2>

            <p className="mt-4 max-w-3xl text-neutral-400">
              This internship report summarizes my responsibilities, learning
              experience, network documentation activities, and infrastructure
              tasks completed during my internship at PT Protelindo. Sensitive
              production information has been removed or anonymized in
              accordance with company confidentiality policies.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={project.documentation}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C8A96A] px-6 py-3 font-semibold text-black transition hover:opacity-90"
              >
                <FileText size={18} />
                Open Documentation
              </Link>

              <a
                href={project.documentation}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-[#C8A96A] px-6 py-3 text-[#C8A96A] transition hover:bg-[#C8A96A]/10"
              >
                Download PDF
              </a>
            </div>
          </section>
        )}
        <section className="mt-20 border-t border-white/10 pt-10">
          <h2 className="text-3xl font-bold">Confidentiality Notice</h2>

          <p className="mt-6 leading-8 text-neutral-400">
            To respect company confidentiality, production network topology,
            internal configurations, IP addressing, and other sensitive
            operational information have been omitted or anonymized. The
            documentation shared in this portfolio contains only materials that
            were approved for academic purposes and is intended solely to
            demonstrate my technical skills and internship experience.
          </p>
        </section>
      </div>
    </main>
  );
}
