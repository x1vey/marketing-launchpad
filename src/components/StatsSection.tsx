import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";

const stats = [
  { value: "735K+", label: "Reach" },
  { value: "14M", label: "YouTube Views" },
  { value: "10,349", label: "Customers" },
  { value: "60+", label: "Countries" },
  { value: "99.4%", label: "Happiness Score" },
  { value: "10K+", label: "Learning Hours" },
];

const StatsSection = () => {
  const { ref, visible } = useScrollAnimation(0.2);

  return (
    <section className="bg-primary py-14 sm:py-16 md:py-20" ref={ref}>
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <p className={`font-display uppercase text-xs tracking-[0.3em] text-primary-foreground/70 text-center mb-8 sm:mb-10 ${animClass(visible, "fade")}`}>
          What We Do
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center group ${animClass(visible, "up")}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <p className="font-display text-2xl sm:text-3xl md:text-4xl text-primary-foreground group-hover:scale-110 transition-transform duration-300 inline-block">
                {stat.value}
              </p>
              <p className="mt-1 text-primary-foreground/80 font-body text-xs sm:text-sm uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
