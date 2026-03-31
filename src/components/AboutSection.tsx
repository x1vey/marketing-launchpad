import { Button } from "@/components/ui/button";
import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";

const pillars = [
  {
    title: "Monetize your message.",
    description:
      "Turn your big heart, bold ideas and gutsy goals into a lucrative business you love and a life you never want to escape.",
  },
  {
    title: "Get paid to write.",
    description:
      "Master the marketing and messaging skills today's businesses need and today's audiences crave.",
  },
  {
    title: "Build your personal brand.",
    description:
      "Create more trust, authority, and attention in an oversaturated, highly skeptical online world.",
  },
];

const AboutSection = () => {
  const { ref: topRef, visible: topVisible } = useScrollAnimation();
  const { ref: pillarsRef, visible: pillarsVisible } = useScrollAnimation();
  const { ref: bottomRef, visible: bottomVisible } = useScrollAnimation();

  return (
    <section id="about" className="section-dark py-16 sm:py-20 md:py-28">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top intro */}
        <div ref={topRef} className={animClass(topVisible, "up")}>
          <p className="font-display uppercase text-xs sm:text-sm tracking-[0.2em] text-primary mb-3">
            Who We Are
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase text-surface-dark-foreground leading-tight max-w-3xl">
            YesMan Is Taking Back The Internet
          </h2>
          <p className="mt-4 sm:mt-6 text-surface-dark-foreground/80 font-body text-base sm:text-lg max-w-2xl leading-relaxed">
            We are the raddest, <em>baddest</em> crew of storytellers, messengers,
            and business owners on the planet. Our mission? De-douchify the internet, redefine modern
            marketing, and build an <em>empathy</em> empire.
          </p>
          <Button
            variant="outline"
            className="mt-5 sm:mt-6 border-2 border-surface-dark-foreground text-surface-dark-foreground hover:bg-surface-dark-foreground hover:text-surface-dark font-display uppercase tracking-wider px-6 sm:px-8 py-5 sm:py-6 text-sm hover:scale-105 transition-transform"
          >
            Meet The Team
          </Button>
        </div>

        {/* Pillars */}
        <div ref={pillarsRef} className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8 mt-12 sm:mt-16">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className={`border-2 border-surface-dark-foreground/20 p-6 sm:p-8 hover:border-primary hover:bg-primary/10 hover:-translate-y-1 transition-all duration-500 ${
                animClass(pillarsVisible, "up")
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <h3 className="font-display text-lg sm:text-xl uppercase text-surface-dark-foreground">
                {p.title}
              </h3>
              <p className="mt-3 text-surface-dark-foreground/70 font-body text-sm sm:text-base leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>

        {/* De-Douchify CTA */}
        <div ref={bottomRef} className={`mt-16 sm:mt-20 text-center ${animClass(bottomVisible, "up")}`}>
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl uppercase text-surface-dark-foreground leading-tight">
            De-Douchify The Internet
            <br />
            <span className="text-script font-script text-3xl sm:text-4xl md:text-5xl text-secondary">One Real Word At A Time</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-surface-dark-foreground/70 font-body text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            From side hustlers to full-time freedom seekers, business owners, marketers, digital
            nomads, parents, and activists, YesMan spans all continents, cultures, industries, and
            walks of life… But we all speak the same language: <em>empathy.</em>
          </p>
          <p className="mt-4 text-surface-dark-foreground/70 font-body text-base sm:text-lg max-w-2xl mx-auto">
            If you want to defy the bro status quo and build a business with marketing that feels
            good and <em>does</em> good, you're one of us.
          </p>
          <p className="mt-5 sm:mt-6 font-display text-lg sm:text-xl text-primary uppercase">
            You've found your people.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
