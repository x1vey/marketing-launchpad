import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const founderImg = "https://picsum.photos/seed/yesmanfounder/800/1000";

const tags = [
  "Youtuber 🎥", "Freelancer → Founder", "Former Creative Director",
  "#1 Most Popular Copywriter (2023)", "Game Changer Award (2024)",
  "International Speaker", "2022 Marketer of the Year",
  "Fashion Lover", "Rule-Breaker 🤘", "Featured on Forbes",
];

const FounderSection = () => {
  const { ref, visible } = useScrollAnimation(0.2);

  return (
    <section className="bg-cream py-32 md:py-48 overflow-hidden" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        {/* Image - Asymmetric offset and skew */}
        <div className={`relative transition-all duration-1000 ease-out z-20 ${visible ? 'translate-x-0 opacity-100 rotate-0 scale-100' : '-translate-x-32 opacity-0 -rotate-3 scale-95'}`}>
          <div className="relative group perspective-1000">
            <img
              src={founderImg}
              alt="John Doe, founder"
              className="w-full aspect-[4/5] md:aspect-[3/4] object-cover shadow-3xl grayscale hover:grayscale-0 transition-all duration-1000 group-hover:-rotate-1 group-hover:scale-[1.02] rounded-[2rem]"
            />
            {/* Asymmetric overlay border */}
            <div className={`absolute -inset-4 border-2 border-golden rounded-[2rem] -z-10 transition-transform duration-1000 ${visible ? 'translate-x-8 translate-y-8' : 'translate-x-0 translate-y-0'}`} />
            
            {/* Rebellious sticker/label */}
            <div className="absolute bottom-10 right-[-20px] bg-forest text-golden px-6 py-3 font-rebel text-xl rotate-12 shadow-2xl z-30 opacity-90">
              EST. 2018
            </div>
            
            {/* Visual depth element */}
            <div className="absolute top-1/3 -left-10 w-24 h-2 bg-golden/20 -z-10" />
          </div>
        </div>

        {/* Text Content - Reveal sequence */}
        <div className={`relative transition-all duration-1000 stagger-2 ${visible ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-20 opacity-0 scale-95'}`}>
          <div className="relative">
             <div className="reveal-container mb-6 overflow-hidden">
                <p className={`label-upper text-forest/35 transition-transform duration-700 ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
                   John Doe — Founder
                </p>
             </div>
             
             <h2 className="font-display text-4xl sm:text-7xl text-forest leading-[1.05] tracking-tight">
                Meet the<br />
                <span className="text-highlight-rebel text-3xl sm:text-5xl mt-[-10px] transform -rotate-2">Radically Real</span><br />
                Founder
             </h2>
          </div>

          <p className="mt-10 text-forest/50 text-xl leading-relaxed font-light max-w-lg">
            Industry-leading copywriter, award-winning marketer, and the force behind YesMan.
            On a mission to de-douchify the internet — <span className="font-rebel text-base text-forest underline decoration-sage/100 decoration-8 underline-offset-[-2px] inline-block">one real word</span> at a time.
          </p>

          <div className="flex flex-wrap gap-3 mt-12">
            {tags.map((tag, i) => (
              <span
                key={tag}
                className={`px-5 py-3 border border-forest/10 text-forest/50 text-xs hover:border-forest/40 hover:text-forest transition-all duration-300 cursor-default bg-white/40 backdrop-blur-sm shadow-sm rounded-full
                           ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${i * 70 + 400}ms`, fontFamily: "'DM Sans', sans-serif" }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-16 animate-hero-in stagger-4">
            <a href="#" className="btn-knock btn-knock-outline relative overflow-hidden group">
               <span className="relative z-10">Read the Manifesto →</span>
               <div className="absolute inset-x-0 bottom-0 h-0.5 bg-forest group-hover:h-full transition-all duration-300 -z-0 opacity-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
