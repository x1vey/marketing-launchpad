import founderImg from "@/assets/founder-portrait.jpg";
import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";

const tags = [
  "Youtuber",
  "Freelancer → Founder",
  "Former Creative Director",
  "#1 Most Popular Copywriter (2023)",
  "Game Changer Award (2024)",
  "International Speaker",
  "Adventure Seeker",
  "Dog Mama to Tater",
  "Wifey",
  "2022 Marketer of the Year",
  "Fashion Lover",
  "Rule-Breaker",
  "Featured on Forbes",
];

const FounderSection = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section className="bg-background py-16 sm:py-20 md:py-28" ref={ref}>
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-10 md:gap-16 lg:gap-20">
        {/* Image */}
        <div className={`w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-secondary flex-shrink-0 ${animClass(visible, "scale")}`}>
          <img
            src={founderImg}
            alt="John Doe, founder"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Content */}
        <div
          className={`text-center md:text-left ${animClass(visible, "left")}`}
          style={{ transitionDelay: visible ? "200ms" : "0ms" }}
        >
          <p className="font-display uppercase text-xs sm:text-sm tracking-[0.2em] text-muted-foreground mb-2">
            John Doe
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase text-foreground leading-tight">
            Meet Our Founder
          </h2>

          <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-5 sm:mt-6">
            {tags.map((tag, i) => (
              <span
                key={tag}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 border-2 border-foreground text-foreground font-body text-xs sm:text-sm font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-105 transition-all duration-200 cursor-default ${
                  animClass(visible, "up")
                }`}
                style={{ transitionDelay: `${300 + i * 50}ms` }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
