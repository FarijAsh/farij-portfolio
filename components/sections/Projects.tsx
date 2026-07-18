import { ArrowRight, FolderGit2 } from "lucide-react";

const projects = [
  {
    title: "COBIT 2019 Governance Assessment",
    description:
      "IT governance analysis using the COBIT 2019 framework based on organizational case studies and documentation.",
    technologies: ["COBIT 2019", "Documentation", "Microsoft Word"],
  },

  {
    title: "FortiGate Security Lab",
    description:
      "Personal lab for learning FortiGate deployment and firewall configuration using VMware.",
    technologies: ["FortiGate", "VMware"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14">
        <p className="mb-3 uppercase tracking-[0.3em] text-sm text-[#C8A96A]">
          Portfolio
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          Featured Projects
        </h2>

        <p className="mt-4 max-w-2xl text-neutral-400">
          Selected projects demonstrating my experience in IT Infrastructure,
          Networking, Security, and IT Governance.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.title}
            className="
              group
              flex
              flex-col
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
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C8A96A]/10 text-[#C8A96A]">
              <FolderGit2 size={28} />
            </div>

            <h3 className="text-2xl font-semibold leading-snug">
              {project.title}
            </h3>

            <p className="mt-4 flex-1 leading-7 text-neutral-400">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="
                    rounded-full
                    border
                    border-neutral-700
                    px-3
                    py-1
                    text-xs
                    font-medium
                    text-neutral-300
                  "
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              className="
                mt-8
                flex
                items-center
                gap-2
                font-medium
                text-[#C8A96A]
                transition
                group-hover:gap-4
              "
            >
              View Details
              <ArrowRight size={18} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}