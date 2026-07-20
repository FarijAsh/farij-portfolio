import FadeUp from "@/components/animations/FadeUp";
import HeroContent from "@/components/hero/HeroContent";
import HeroPhoto from "@/components/hero/HeroPhoto";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#C8A96A]/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-20 px-6 pt-20 lg:grid-cols-2 lg:px-8">

        <FadeUp>
          <HeroContent />
        </FadeUp>

        <FadeUp delay={0.2}>
          <HeroPhoto />
        </FadeUp>

      </div>
    </section>
  );
}