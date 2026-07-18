import {
  GraduationCap,
  Briefcase,
  Target,
} from "lucide-react";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-16 lg:grid-cols-2">

        {/* LEFT */}

        <div>
          <p className="mb-3 uppercase tracking-[0.3em] text-sm text-[#C8A96A]">
            About Me
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Building a Career in
            <span className="text-[#C8A96A]">
              {" "}IT Infrastructure
            </span>
          </h2>

          <p className="mt-8 leading-8 text-neutral-400">
            I am an Informatics Engineering student with hands-on
            experience in IT Support and Network Infrastructure.
            I enjoy solving technical problems, learning new
            technologies, and building reliable IT systems.

            <br />
            <br />

            My long-term career goal is to grow into an
            IT Governance, Risk & Compliance professional while
            strengthening my technical foundation in
            networking and infrastructure.
          </p>
        </div>

        {/* RIGHT */}

        <div className="space-y-6">

          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-6 transition hover:border-[#C8A96A]">

            <div className="mb-4 flex items-center gap-3">
              <GraduationCap
                className="text-[#C8A96A]"
                size={26}
              />

              <h3 className="text-xl font-semibold">
                Education
              </h3>
            </div>

            <p className="text-neutral-400">
              Bachelor's Degree in Informatics Engineering
            </p>

          </div>

          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-6 transition hover:border-[#C8A96A]">

            <div className="mb-4 flex items-center gap-3">
              <Briefcase
                className="text-[#C8A96A]"
                size={26}
              />

              <h3 className="text-xl font-semibold">
                Experience
              </h3>
            </div>

            <p className="text-neutral-400">
              IT Support, Network Infrastructure,
              Inventory System Development,
              Governance Documentation.
            </p>

          </div>

          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-6 transition hover:border-[#C8A96A]">

            <div className="mb-4 flex items-center gap-3">
              <Target
                className="text-[#C8A96A]"
                size={26}
              />

              <h3 className="text-xl font-semibold">
                Career Goal
              </h3>
            </div>

            <p className="text-neutral-400">
              IT Infrastructure →
              IT Governance, Risk &
              Compliance (GRC)
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}