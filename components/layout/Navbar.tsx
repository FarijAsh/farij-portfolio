"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { navigation } from "@/data/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { activeSection } = useActiveSection();

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-neutral-800 bg-[#0B0B0C]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#"
          className="text-xl font-bold tracking-wide text-white transition hover:text-[#C8A96A]"
        >
          Farij Ashidiqi<span className="text-[#C8A96A]">.</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <li key={item.section}>
              <a
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-sm transition duration-300 ${
                  activeSection === item.section
                    ? "text-[#C8A96A]"
                    : "text-neutral-300 hover:text-[#C8A96A]"
                }`}
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white md:hidden"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-neutral-800 bg-[#0B0B0C] md:hidden">
          <ul className="flex flex-col gap-5 p-6">
            {navigation.map((item) => (
              <li key={item.section}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`transition duration-300 ${
                    activeSection === item.section
                      ? "text-[#C8A96A]"
                      : "text-neutral-300 hover:text-[#C8A96A]"
                  }`}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}