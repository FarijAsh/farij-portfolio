export default function HeroStats() {
  const stats = [
    {
      value: "2",
      label: "Featured Projects",
    },
    {
      value: "5",
      label: "Networking Labs",
    },
    {
      value: "100%",
      label: "Continuous Learning",
    },
  ];

  return (
    <div className="mt-14 grid max-w-lg grid-cols-3 gap-8">
      {stats.map((stat) => (
        <div key={stat.label}>
          <h3 className="text-3xl font-bold text-[#C8A96A]">
            {stat.value}
          </h3>

          <p className="mt-2 text-sm leading-6 text-neutral-400">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}