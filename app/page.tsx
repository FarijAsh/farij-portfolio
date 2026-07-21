import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Labs from "@/components/sections/Labs";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Certificates from "@/components/sections/Certificates";
import Contact from "@/components/sections/Contact";
import { ActiveSectionProvider } from "@/context/ActiveSectionContext";
import Experience from "@/components/sections/Experience";

export default function Home() {
  return (
  <ActiveSectionProvider>
    <main className="bg-[#0B0B0C] text-white">
      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Experience />
      
      <Projects />

      <Labs />

      <Certificates />

      <Contact />

      <Footer />
    </main>
  </ActiveSectionProvider>
);
}