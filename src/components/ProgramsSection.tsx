import { Button } from "@/components/ui/button";
import yellowBg from "@/assets/yellow-bg.jpg";
import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";

const ProgramsSection = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section
      id="programs"
      className="relative py-16 sm:py-20 md:py-28 bg-cover bg-center"
      style={{ backgroundImage: `url(${yellowBg})` }}
      ref={ref}
    >
      <div className={`container max-w-4xl mx-auto px-4 sm:px-6 text-center ${animClass(visible, "up")}`}>
        <p className="font-display uppercase text-xs sm:text-sm tracking-[0.2em] text-highlight-foreground/60 mb-3">
          Programs & Memberships
        </p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase text-highlight-foreground leading-tight">
          Explore The
          <br />
          YesMan Universe
        </h2>
        <p className="mt-4 sm:mt-6 text-highlight-foreground/80 font-body text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Our programs and mentorship experiences are where empathy meets
          strategy. Get the skills, tools and support you need to build a
          business that feeds your soul, fuels connection and funds your dream life.
        </p>
        <Button className="mt-7 sm:mt-8 bg-surface-dark text-surface-dark-foreground hover:bg-surface-dark/80 font-display uppercase tracking-wider px-8 sm:px-10 py-5 sm:py-6 text-sm sm:text-base hover:scale-105 transition-transform">
          Explore The YesMan Universe
        </Button>
      </div>
    </section>
  );
};

export default ProgramsSection;
