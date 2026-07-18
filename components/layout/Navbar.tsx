export default function Navbar() {
  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-neutral-800 bg-[#0B0B0C]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#"
          className="text-xl font-bold tracking-wide text-white transition hover:text-[#C8A96A]"
        >
          Farij<span className="text-[#C8A96A]">.</span>
        </a>

        {/* Menu */}
        <ul className="hidden items-center gap-8 md:flex">
          <li>
            <a
              href="#about"
              className="text-sm text-neutral-300 transition duration-300 hover:text-[#C8A96A]"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="text-sm text-neutral-300 transition duration-300 hover:text-[#C8A96A]"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="text-sm text-neutral-300 transition duration-300 hover:text-[#C8A96A]"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#certifications"
              className="text-sm text-neutral-300 transition duration-300 hover:text-[#C8A96A]"
            >
              Certifications
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="text-sm text-neutral-300 transition duration-300 hover:text-[#C8A96A]"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}