import Image from "next/image";
import {
  Download,
  ArrowRight,
  ShieldCheck,
  Network,
  Laptop,
  BadgeCheck,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#C8A96A]/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-20 px-6 pt-20 lg:grid-cols-2 lg:px-8">

        {/* Left */}
        <div>
          <p className="mb-6 uppercase tracking-[0.35em] text-sm text-[#C8A96A]">
            IT Infrastructure • Network • GRC
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Farij
            <br />
            Ashidiqi
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-400">
            Building secure, reliable and well-governed IT systems
            through networking, infrastructure and governance.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/Farij_Ashidiqi_CV.pdf"
              download
              className="flex items-center gap-2 rounded-xl bg-[#C8A96A] px-6 py-3 font-semibold text-black transition hover:scale-105"
            >
              <Download size={18} />
              Download CV
            </a>

            <a
              href="#projects"
              className="flex items-center gap-2 rounded-xl border border-neutral-700 px-6 py-3 transition hover:border-[#C8A96A] hover:text-[#C8A96A]"
            >
              View Projects
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Tech Badges */}
          <div className="mt-10 flex flex-wrap gap-3">

            <span className="flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-sm">
              <Laptop size={16} />
              IT Support
            </span>

            <span className="flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-sm">
              <Network size={16} />
              Networking
            </span>

            <span className="flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-sm">
              <ShieldCheck size={16} />
              FortiGate
            </span>

            <span className="flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-sm">
              <BadgeCheck size={16} />
              COBIT 2019
            </span>

          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center">

          <div className="relative overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900 shadow-2xl">

            <Image
              src="/images/profile.png"
              alt="Farij Ashidiqi"
              width={380}
              height={480}
              className="object-cover"
              priority
            />

            <div className="absolute bottom-0 w-full bg-gradient-to-t from-black via-black/60 to-transparent p-6">

              <h3 className="text-xl font-semibold">
                Farij Ashidiqi
              </h3>

              <p className="mt-1 text-sm text-neutral-300">
                IT Infrastructure & GRC
              </p>

              <div className="mt-4 inline-flex rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-400">
                ● Available for Opportunities
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}