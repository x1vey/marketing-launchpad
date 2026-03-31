import { Button } from "@/components/ui/button";
import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";
import yellowBg from "@/assets/yellow-bg.jpg";

const HireSection = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section
      id="hire"
      className="relative py-16 sm:py-20 md:py-28 bg-cover bg-center"
      style={{ backgroundImage: `url(${yellowBg})` }}
      ref={ref}
    >
      <div className={`container max-w-4xl mx-auto px-4 sm:px-6 text-center ${animClass(visible, "up")}`}>
        <h2 className="font-display text-2xl sm:text-3xl md:text-5xl uppercase text-highlight-foreground leading-tight">
          Hire A YesMan-Trained
          <br />
          <span className="font-script text-3xl sm:text-4xl md:text-6xl">Marketer</span>
        </h2>
        <p className="mt-4 sm:mt-6 text-highlight-foreground/80 font-body text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Planning a launch? Need a messaging makeover? Want to level up your content strategy?
          Post your job inside our private community of <strong>YesMan-trained copywriters, marketers,
          and content strategists</strong> who actually give a sh*t about you, your customers
          and your results.
        </p>
        <Button className="mt-7 sm:mt-8 bg-surface-dark text-surface-dark-foreground hover:bg-surface-dark/80 font-display uppercase tracking-wider px-8 sm:px-10 py-5 sm:py-6 text-sm sm:text-base hover:scale-105 transition-transform">
          Hire The Team
        </Button>
      </div>
    </section>
  );
};

export default HireSection;
