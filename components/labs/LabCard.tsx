"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowUpRight, Server } from "lucide-react";
import { Lab } from "@/data/labs";
import SkillBadge from "@/components/ui/SkillBadge";

interface Props {
  lab: Lab;
}

export default function LabCard({ lab }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="
        group
        rounded-3xl
        border
        border-neutral-800
        bg-neutral-900/40
        p-8
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-[#C8A96A]/60
        hover:shadow-[0_25px_60px_rgba(200,169,106,0.15)]
      "
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full border border-[#C8A96A]/30 bg-[#C8A96A]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#C8A96A]">
          {lab.category}
        </span>

        <ArrowUpRight className="h-5 w-5 text-neutral-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#C8A96A]" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span
          className={`rounded-full border px-3 py-1 text-xs font-medium ${
            lab.status === "Completed"
              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
              : "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
          }`}
        >
          {lab.status}
        </span>

        <span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-400">
          {lab.difficulty}
        </span>
      </div>
      {/* Title */}
      <h3 className="mt-5 text-2xl font-bold transition-colors duration-300 group-hover:text-[#C8A96A]">
        {lab.title}
      </h3>

      {/* Overview */}
      <p className="mt-4 leading-7 text-neutral-400">{lab.overview}</p>

      {/* Environment */}
      <div className="mt-8">
        <div className="mb-3 flex items-center gap-2">
          <Server size={16} className="text-[#C8A96A]" />

          <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C8A96A]">
            Environment
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {lab.environment.map((env) => (
            <span
              key={env}
              className="rounded-full border border-[#C8A96A]/20 bg-[#C8A96A]/10 px-3 py-1 text-xs text-[#C8A96A]"
            >
              {env}
            </span>
          ))}
        </div>
      </div>

      {/* Technologies */}
      <div className="mt-8">
        <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#C8A96A]">
          Technologies
        </h4>

        <div className="flex flex-wrap gap-2">
          {lab.technologies.map((tech) => (
            <SkillBadge key={tech} label={tech} />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="my-8 border-t border-neutral-800" />

      {/* Achievements */}
      <div>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#C8A96A]">
          Achievements
        </h4>

        <div className="space-y-3">
          {lab.achievements.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-[#C8A96A]"
              />

              <p className="leading-7 text-neutral-300">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
