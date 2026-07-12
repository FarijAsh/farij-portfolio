export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-neutral-800 bg-[#0B0B0C]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <h1 className="text-xl font-bold tracking-wide text-white">
          Farij<span className="text-[#C8A96A]">.</span>
        </h1>

        <ul className="hidden gap-8 text-sm text-neutral-300 md:flex">
          <li className="cursor-pointer transition duration-300 hover:text-[#C8A96A]">
            About
          </li>

          <li className="cursor-pointer transition duration-300 hover:text-[#C8A96A]">
            Skills
          </li>

          <li className="cursor-pointer transition duration-300 hover:text-[#C8A96A]">
            Projects
          </li>

          <li className="cursor-pointer transition duration-300 hover:text-[#C8A96A]">
            Certificates
          </li>

          <li className="cursor-pointer transition duration-300 hover:text-[#C8A96A]">
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
}