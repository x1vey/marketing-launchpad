import { Button } from "@/components/ui/button";
import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";

const freebies = [
  {
    title: "99 Hot Hooks",
    highlight: "Template",
    description:
      "Get our favorite 99 fill-in-the-blank hooks for captions, headlines, subject lines, ads, and sales pages to grab attention fast and stop the scroll.",
  },
  {
    title: "Brand Voice",
    highlight: "Checklist",
    description:
      "Discover 11 core messaging elements that drive authority and loyalty, and how to create a standout brand voice that's unmistakably you.",
  },
  {
    title: "YesMan-Approved",
    highlight: "AI Shortcuts",
    description:
      "Get 94+ AI prompts, tips and tools to spark creative inspiration, streamline your workflow and save you hours.",
  },
];

const FreebiesSection = () => {
  const { ref: headRef, visible: headVisible } = useScrollAnimation();
  const { ref: cardsRef, visible: cardsVisible } = useScrollAnimation();

  return (
    <section id="freebies" className="bg-background py-16 sm:py-20 md:py-28">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div ref={headRef} className={`text-center mb-10 sm:mb-12 ${animClass(headVisible, "up")}`}>
          <h2 className="font-display text-3xl sm:text-4xl uppercase text-foreground mb-3 sm:mb-4">
            Freebies
          </h2>
          <p className="text-muted-foreground font-body text-sm sm:text-base max-w-lg mx-auto">
            Grab these free resources and level up your marketing game.
          </p>
        </div>

        <div ref={cardsRef} className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {freebies.map((f, i) => (
            <div
              key={f.title}
              className={`border-2 border-foreground p-6 sm:p-8 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group cursor-pointer ${
                animClass(cardsVisible, "up")
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <h3 className="font-display text-lg sm:text-xl uppercase">
                {f.title}{" "}
                <span className="font-script text-xl sm:text-2xl text-primary group-hover:text-primary-foreground transition-colors">
                  {f.highlight}
                </span>
              </h3>
              <p className="mt-3 font-body text-sm sm:text-base text-muted-foreground group-hover:text-primary-foreground/80 leading-relaxed transition-colors">
                {f.description}
              </p>
              <Button
                variant="outline"
                className="mt-5 sm:mt-6 border-2 border-foreground text-foreground group-hover:border-primary-foreground group-hover:text-primary-foreground font-display uppercase tracking-wider text-xs sm:text-sm"
              >
                Get It Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FreebiesSection;
