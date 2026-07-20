"use client";

import { motion } from "framer-motion";

interface SkillBadgeProps {
  label: string;
  delay?: number;
}

export default function SkillBadge({
  label,
  delay = 0,
}: SkillBadgeProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.4,
        delay,
      }}
      whileHover={{
        scale: 1.06,
        y: -2,
      }}
      className="
      cursor-default
      rounded-full
      border
      border-neutral-700
      bg-neutral-900
      px-4
      py-2
      text-sm
      text-neutral-300
      transition-all
      hover:border-[#C8A96A]
      hover:bg-[#C8A96A]/10
      hover:text-[#C8A96A]
      hover:shadow-lg
      hover:shadow-[#C8A96A]/20
      "
    >
      {label}
    </motion.div>
  );
}