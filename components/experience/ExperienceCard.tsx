import { Experience } from "@/data/experiences";
import SkillBadge from "@/components/ui/SkillBadge";

interface Props {
  experience: Experience;
}

export default function ExperienceCard({
  experience,
}: Props) {
  return (
    <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-8 hover:border-[#C8A96A] transition">

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h3 className="text-2xl font-semibold">
            {experience.position}
          </h3>

          <p className="text-[#C8A96A]">
            {experience.company}
          </p>
        </div>

        <span className="text-sm text-neutral-400">
          {experience.period}
        </span>

      </div>

      <p className="mt-6 text-neutral-400 leading-7">
        {experience.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {experience.technologies.map((tech) => (
          <SkillBadge
            key={tech}
            label={tech}
          />
        ))}
      </div>

      <ul className="mt-8 list-disc space-y-2 pl-5">
        {experience.responsibilities.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

    </div>
  );
}