import { useScrollAnimation } from "@/hooks/use-scroll-animation";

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
    <section className="bg-golden py-20 sm:py-28 relative overflow-hidden" ref={ref}>
      {/* Decorative text */}
      <div className="absolute top-[-50%] left-[-5%] text-forest/[0.05] font-display text-[25vw] leading-none pointer-events-none select-none italic whitespace-nowrap -rotate-[5deg]" />

      <div className={`max-w-[1400px] mx-auto px-6 sm:px-10 relative z-10 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <p className="label-upper text-forest/50 text-center mb-16 tracking-[0.3em]">
          By The Numbers
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-10 gap-y-16">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-700 delay-[${i * 100}ms] ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              <p className="font-display text-4xl sm:text-5xl lg:text-5xl text-forest font-bold" style={{ letterSpacing: "-0.04em" }}>
                {stat.value}
              </p>
              <p className="mt-4 label-upper text-forest/60 tracking-widest" style={{ fontSize: "10px" }}>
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
