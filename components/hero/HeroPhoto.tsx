import Image from "next/image";

export default function HeroPhoto() {
  return (
    <div className="flex justify-center">
      <div className="relative">

        {/* Glow */}
        <div className="absolute -inset-5 -z-10 rounded-[40px] bg-[#C8A96A]/10 blur-3xl" />

        {/* Card */}
        <div
          className="
            relative
            overflow-hidden
            rounded-3xl
            border
            border-neutral-800
            bg-neutral-900
            shadow-2xl
            transition-all
            duration-500
            hover:-translate-y-2
            hover:border-[#C8A96A]
            hover:shadow-[0_30px_80px_rgba(200,169,106,0.20)]
          "
        >
          <Image
            src="/images/profile/profile.png"
            alt="Portrait of Farij Ashidiqi, IT Infrastructure & Network Engineer"
            width={380}
            height={480}
            priority
            className="object-cover transition-transform duration-500 hover:scale-105"
          />

          {/* Gradient */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-6">

            <h3 className="text-xl font-semibold">
              Farij Ashidiqi
            </h3>

            <p className="mt-2 text-sm text-neutral-300">
              IT Infrastructure & Network Engineer
            </p>

            <p className="mt-1 text-xs tracking-wide text-neutral-400">
              Networking • Governance • Technical Support
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Open to Work
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}