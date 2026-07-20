import { Download, ArrowRight } from "lucide-react";

import HeroStats from "./HeroStats";
import HeroBadges from "./HeroBadges";

export default function HeroContent() {
  return (
    <div>
      {/* Status */}
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"></span>
        Open to Work
      </div>

      {/* Subtitle */}
      <p className="mt-8 mb-6 uppercase tracking-[0.35em] text-sm text-[#C8A96A]">
        IT Infrastructure • Networking • IT Support
      </p>

      {/* Name */}
      <h1 className="text-5xl font-bold leading-tight md:text-7xl">
        Farij
        <br />
        Ashidiqi
      </h1>

      {/* Position */}
      <h2 className="mt-4 text-2xl font-semibold text-[#C8A96A]">
        IT Infrastructure & Network Engineer
      </h2>

      {/* Description */}
      <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-400">
        Passionate about building secure, reliable, and scalable IT
        infrastructure through networking and technical support. Dedicated to
        continuously learning and applying enterprise technologies to deliver
        efficient and reliable IT solutions.
      </p>

      {/* Buttons */}
      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="/Farij_Ashidiqi_CV.pdf"
          download
          className="flex items-center gap-2 rounded-xl bg-[#C8A96A] px-6 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_35px_rgba(200,169,106,0.35)]"
        >
          <Download size={18} />
          Download CV
        </a>

        <a
          href="#projects"
          className="flex items-center gap-2 rounded-xl border border-neutral-700 px-6 py-3 transition-all duration-300 hover:border-[#C8A96A] hover:text-[#C8A96A]"
        >
          View Projects
          <ArrowRight size={18} />
        </a>
      </div>

      {/* Statistics */}
      <HeroStats />

      {/* Technology */}
      <HeroBadges />
    </div>
  );
}
