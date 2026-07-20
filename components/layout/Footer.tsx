"use client";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const navigation = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Labs", href: "#labs" },
  { name: "Certificates", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <>
      <div className="h-px bg-gradient-to-r from-transparent via-[#C8A96A]/40 to-transparent" />

      <footer className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-3">
            {/* Brand */}
            <div>
              <h3 className="text-3xl font-bold tracking-tight">
                Farij Ashidiqi
                <span className="text-[#C8A96A]">.</span>
              </h3>

              <p className="mt-5 max-w-sm leading-7 text-neutral-400">
                Building secure, scalable, and reliable IT infrastructure
                through networking, system administration, and continuous
                learning.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-[#C8A96A]">
                Navigation
              </h4>

              <div className="space-y-3">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-2 text-neutral-400 transition-all duration-300 hover:translate-x-1 hover:text-[#C8A96A]"
                  >
                    <ArrowUpRight size={15} />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-[#C8A96A]">
                Connect
              </h4>

              <div className="space-y-3">
                <a
                  href="mailto:farijashidiqi@gmail.com"
                  className="flex items-center gap-3 text-neutral-400 transition-all duration-300 hover:translate-x-1 hover:text-[#C8A96A]"
                >
                  <Mail size={18} />
                  Email
                </a>

                <a
                  href="https://www.linkedin.com/in/farij-ashidiqi-it/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-400 transition-all duration-300 hover:translate-x-1 hover:text-[#C8A96A]"
                >
                  <FaLinkedin className="h-[18px] w-[18px]" />
                  LinkedIn
                </a>

                <a
                  href="https://github.com/FarijAsh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-400 transition-all duration-300 hover:translate-x-1 hover:text-[#C8A96A]"
                >
                  <FaGithub className="h-[18px] w-[18px]" />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-neutral-800 pt-8 text-sm text-neutral-500 md:flex-row">
            <p>
              © {new Date().getFullYear()} Farij Ashidiqi. All rights reserved.
            </p>

            <p className="text-center">
              Built with{" "}
              <span className="font-medium text-neutral-300">
                Next.js
              </span>
              ,{" "}
              <span className="font-medium text-neutral-300">
                TypeScript
              </span>{" "}
              &{" "}
              <span className="font-medium text-neutral-300">
                Tailwind CSS
              </span>
            </p>

            <Link
              href="#hero"
              className="flex items-center gap-2 text-neutral-400 transition-all duration-300 hover:-translate-y-1 hover:text-[#C8A96A]"
            >
              Back to Top

              <ArrowUpRight
                size={16}
                className="-rotate-45"
              />
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}