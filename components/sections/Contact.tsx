import {
  Mail,
  FolderGit2,
  Globe,
  Download,
  ArrowUpRight,
} from "lucide-react";
const contacts = [
  {
    title: "Email",
    value: "farijashidiqi@gmail.com",
    href: "mailto:farijashidiqi@gmail.com",
    icon: Mail,
  },
  {
    title: "GitHub",
    value: "github.com/FarijAsh",
    href: "https://github.com/FarijAsh",
    icon: FolderGit2,
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/in/farij-ashidiqi-it",
    href: "https://www.linkedin.com/in/farij-ashidiqi-it",
    icon: Globe,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="mb-14">
        <p className="mb-3 uppercase tracking-[0.3em] text-sm text-[#C8A96A]">
          Contact
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          Let's Work Together
        </h2>

        <p className="mt-4 max-w-2xl text-neutral-400">
          Feel free to reach out for opportunities, collaboration,
          or simply to connect.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {contacts.map((contact) => {
          const Icon = contact.icon;

          return (
            <a
              key={contact.title}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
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
                <Icon size={28} />
              </div>

              <h3 className="text-xl font-semibold">
                {contact.title}
              </h3>

              <p className="mt-3 text-neutral-400 break-all">
                {contact.value}
              </p>

              <div className="mt-6 flex items-center gap-2 font-medium text-[#C8A96A] transition group-hover:gap-4">
                Open
                <ArrowUpRight size={18} />
              </div>
            </a>
          );
        })}
      </div>

      <div className="mt-16 flex justify-center">
        <a
          href="/Farij_Ashidiqi_CV.pdf"
          download
          className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-[#C8A96A]
            px-7
            py-4
            font-semibold
            text-black
            transition
            hover:scale-105
          "
        >
          <Download size={18} />
          Download My CV
        </a>
      </div>
    </section>
  );
}