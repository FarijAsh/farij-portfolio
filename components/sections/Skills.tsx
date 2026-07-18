const skillCategories = [
  {
    title: "Networking",
    skills: ["Cisco", "MikroTik", "FortiGate", "TCP/IP"],
  },
  {
    title: "IT Governance",
    skills: ["COBIT 2019", "Risk Management"],
  },
  {
    title: "Systems",
    skills: ["Windows", "VMware"],
  },
  {
    title: "Professional Skills",
    skills: ["IT Support", "Troubleshooting", "Problem Solving"],
  },
  {
    title: "Tools",
    skills: ["Git", "Microsoft Excel", "Draw.io"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="mb-10 text-4xl font-bold">Skills</h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="rounded-2xl border border-neutral-800 bg-neutral-900/30 p-6"
          >
            <h3 className="mb-4 text-xl font-semibold text-[#C8A96A]">
              {category.title}
            </h3>

            <ul className="space-y-2 text-neutral-300">
              {category.skills.map((skill) => (
                <li key={skill}>• {skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}