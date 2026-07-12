export default function Skills() {
  const skills = [
    "Cisco",
    "MikroTik",
    "FortiGate",
    "Networking",
    "Excel",
    "COBIT 2019",
    "SQL",
    "Java",
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="mb-10 text-4xl font-bold">Skills</h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="rounded-xl border border-neutral-800 p-6 text-center"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}