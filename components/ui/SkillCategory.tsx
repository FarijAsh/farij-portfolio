"use client";

import { ReactNode } from "react";
import FadeUp from "../animations/FadeUp";

interface SkillCategoryProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  delay?: number;
}

export default function SkillCategory({
  title,
  icon,
  children,
  delay = 0,
}: SkillCategoryProps) {
  return (
    <FadeUp delay={delay}>
      <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-8 transition-all duration-300 hover:border-[#C8A96A] hover:shadow-xl hover:shadow-[#C8A96A]/10">
        <div className="mb-6 flex items-center gap-3">
          <div className="text-[#C8A96A]">
            {icon}
          </div>

          <h3 className="text-2xl font-semibold">
            {title}
          </h3>
        </div>

        <div className="flex flex-wrap gap-3">
          {children}
        </div>
      </div>
    </FadeUp>
  );
}