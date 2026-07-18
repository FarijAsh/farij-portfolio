import { Award, Calendar, ShieldCheck } from "lucide-react";

export default function Certificates() {
  return (
    <section
      id="certifications"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="mb-14">
        <p className="mb-3 uppercase tracking-[0.3em] text-sm text-[#C8A96A]">
          Certification
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          Professional Certification
        </h2>

        <p className="mt-4 max-w-2xl text-neutral-400">
          Industry-recognized certification demonstrating competency
          in computer networking fundamentals.
        </p>
      </div>

      <div
        className="
        rounded-3xl
        border
        border-neutral-800
        bg-neutral-900/40
        p-8
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-[#C8A96A]
        hover:shadow-[0_20px_60px_rgba(200,169,106,0.15)]
      "
      >
        <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8A96A]/10 text-[#C8A96A]">
          <Award size={32} />
        </div>

        <h3 className="text-2xl font-semibold">
          Computer and Network Engineering Qualification II
        </h3>

        <p className="mt-2 text-neutral-400">
          National Professional Certification Agency (BNSP)
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[#C8A96A]">
              <Calendar size={18} />
              <span className="font-medium">Issued</span>
            </div>

            <p className="text-neutral-300">
              20 June 2024
            </p>
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2 text-[#C8A96A]">
              <Calendar size={18} />
              <span className="font-medium">Valid Until</span>
            </div>

            <p className="text-neutral-300">
              20 June 2027
            </p>
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2 text-[#C8A96A]">
              <ShieldCheck size={18} />
              <span className="font-medium">Status</span>
            </div>

            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-400">
              Active
            </span>
          </div>
        </div>

        <div className="mt-10">
          <h4 className="mb-4 font-semibold">
            Competencies
          </h4>

          <div className="flex flex-wrap gap-3">
            {[
              "Network Topology",
              "IP Addressing",
              "Switch Configuration",
              "Routing",
              "Wireless Network",
              "Network Security",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-neutral-700 px-3 py-2 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}