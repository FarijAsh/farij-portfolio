export default function Projects() {
  const projects = [
    "COBIT 2019 Analysis",
    "FortiGate Lab",
    "Cisco Networking",
    "Excel Dashboard",
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="mb-10 text-4xl font-bold">Projects</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (    
          <div
            key={project}
            className="rounded-xl border border-neutral-800 p-8"
          >
            <h3 className="text-2xl font-semibold">{project}</h3>

            <p className="mt-4 text-neutral-400">
              Project description will be added later.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}