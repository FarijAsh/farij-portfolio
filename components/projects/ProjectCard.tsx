"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDown,
  CheckCircle2,
  ArrowUpRight,
  FileText,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import SkillBadge from "@/components/ui/SkillBadge";
import { FeaturedProject } from "@/data/featuredProjects";

interface ProjectCardProps {
  project: FeaturedProject;
  index: number;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="
      group
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-md
        transition-all
        duration-500
        hover:border-[#C8A96A]/60
        hover:shadow-[0_20px_50px_rgba(200,169,106,0.15)]
      "
    >
      <button onClick={() => setOpen(!open)} className="w-full text-left">
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition duration-700 hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

          <div className="absolute left-6 top-6">
            <span className="rounded-full border border-[#C8A96A]/30 bg-[#C8A96A]/10 px-3 py-1 text-xs font-semibold text-[#C8A96A]">
              {project.category}
            </span>
          </div>
        </div>

        <div className="space-y-5 p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold transition group-hover:text-[#C8A96A]">
                {project.title}
              </h3>

              <p className="mt-4 leading-7 text-neutral-400">
                {project.overview}
              </p>
            </div>

            <motion.div
              animate={{
                rotate: open ? 180 : 0,
              }}
            >
              <ChevronDown className="text-[#C8A96A]" />
            </motion.div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <SkillBadge key={tech} label={tech} />
            ))}
          </div>
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.3,
            }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/10 p-8">
              {/* Role */}
              <div>
                <h4 className="font-semibold text-[#C8A96A]">My Role</h4>

                <p className="mt-3 text-neutral-300">{project.role}</p>
              </div>

              {/* Contributions */}
              <div className="mt-8">
                <h4 className="font-semibold text-[#C8A96A]">Contributions</h4>

                <div className="mt-4 space-y-3">
                  {project.contributions.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-1 text-[#C8A96A]" />

                      <span className="text-neutral-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lessons */}
              <div className="mt-8">
                <h4 className="font-semibold text-[#C8A96A]">
                  Lessons Learned
                </h4>

                <div className="mt-4 space-y-3">
                  {project.lessons.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-1 text-[#C8A96A]" />

                      <span className="text-neutral-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-10 flex flex-wrap gap-4 border-t border-white/10 pt-6">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 transition hover:border-[#C8A96A] hover:text-[#C8A96A]"
                >
                  View Details
                  <ArrowUpRight size={16} />
                </Link>

                {project.documentation && (
                  <Link
                    href={project.documentation}
                    target="_blank"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#C8A96A]/30 bg-[#C8A96A]/10 px-5 py-3 text-[#C8A96A] transition hover:bg-[#C8A96A]/20"
                  >
                    <FileText size={18} />
                    Documentation
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
