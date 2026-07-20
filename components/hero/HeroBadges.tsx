import {
  ShieldCheck,
  Network,
  Server,
  BadgeCheck,
} from "lucide-react";

const badges = [
  {
    icon: Network,
    label: "Networking",
  },
  {
    icon: Server,
    label: "MikroTik",
  },
  {
    icon: ShieldCheck,
    label: "FortiGate",
  },
  {
    icon: BadgeCheck,
    label: "COBIT 2019",
  },
];

export default function HeroBadges() {
  return (
    <div className="mt-12 flex flex-wrap gap-3">
      {badges.map((badge) => {
        const Icon = badge.icon;

        return (
          <span
            key={badge.label}
            className="
              flex
              items-center
              gap-2
              rounded-full
              border
              border-neutral-700
              bg-neutral-900/40
              px-4
              py-2
              text-sm
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#C8A96A]
              hover:bg-[#C8A96A]/10
              hover:text-[#C8A96A]
            "
          >
            <Icon size={16} />
            {badge.label}
          </span>
        );
      })}
    </div>
  );
}