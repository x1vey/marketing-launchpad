import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const rotatingWords = ["Bold", "Real", "Fearless", "Human", "Rebellious", "Unstoppable"];

const HERO_IMG = "https://picsum.photos/seed/yesmanhero/1200/1500";

const HeroSection = () => {
  const [currentWord, setCurrentWord] = useState(0);
  const { ref, visible } = useScrollAnimation(0.05);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={ref} className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-forest pt-24 pb-16 lg:pt-32 lg:pb-0">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Text Content - Spans 7 columns on large screens */}
        <div className="relative z-20 col-span-12 lg:col-span-7 order-2 lg:order-1 mt-8 lg:mt-0">
          <div className="h-6 overflow-hidden mb-8 animate-hero-in stagger-1">
            <p key={currentWord} className="label-upper text-cream/60 animate-slide-up-in">
              {rotatingWords[currentWord]}
            </p>
          </div>

          <div className="relative">
            {/* Share Reveal Heading */}
            <div className="reveal-container block">
              <h1 className={`font-display text-5xl sm:text-7xl md:text-8xl text-cream leading-[1.05] ${visible ? 'animate-mask-reveal' : 'opacity-0'}`}>
                Marketing For
              </h1>
            </div>
            <br />
            <div className="reveal-container block -mt-2">
              <h1 className={`font-display text-5xl sm:text-7xl md:text-8xl text-cream leading-[1.05] ${visible ? 'animate-mask-reveal stagger-2' : 'opacity-0'}`}>
                <span className="text-highlight-rebel text-3xl sm:text-5xl md:text-6xl mr-4 translate-y-[-5px]">Rad</span>
                Humans<span className="text-golden font-display">.</span>
              </h1>
            </div>
          </div>

          <p
            className="mt-10 text-cream/70 text-lg sm:text-xl max-w-md font-light leading-relaxed animate-hero-in stagger-3"
          >
            <span className="text-cream font-rebel text-sm mr-2 underline decoration-golden/80 decoration-2">Defy</span> 
            the status quo — build a business that feeds your soul,
            fuels connection and funds your dream life.
          </p>

          <div className="flex flex-wrap items-center gap-6 mt-12 animate-hero-in stagger-4">
            <a href="#start" className="btn-knock btn-knock-gold group relative overflow-hidden">
               <span className="relative z-10 text-forest font-bold">Get Started</span>
               <div className="absolute inset-x-0 bottom-0 h-0.5 bg-forest group-hover:h-full transition-all duration-300 -z-0 opacity-10"></div>
            </a>
            <a href="#about" className="btn-knock btn-knock-white hover:translate-x-2 transition-transform duration-300">
              Learn More →
            </a>
          </div>

          <a
            href="#start"
            className="hidden lg:inline-flex absolute -bottom-20 left-0 items-center gap-2 text-cream/50 text-xs uppercase tracking-[0.15em] hover:text-cream transition-colors animate-bounce-slow"
          >
            <ChevronDown className="w-4 h-4" />
            Scroll to explore
          </a>
        </div>

        {/* Hero Image - Spans 5 columns, Asymmetrical positioning */}
        <div className="relative col-span-12 lg:col-span-5 order-1 lg:order-2">
          <div className={`relative transition-all duration-1000 ease-out z-10 ${visible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
            <div className="relative overflow-hidden shadow-2xl skew-y-2 hover:skew-y-0 transition-transform duration-700 rounded-[2rem]">
              <img
                src={HERO_IMG}
                alt="Dynamic marketing team"
                className="w-full aspect-[4/5] object-cover scale-110 hover:scale-100 transition-transform duration-1000"
              />
            </div>
            
            {/* Trust badge with asymmetric position - moved outside overflow-hidden */}
            <div className="absolute bottom-10 -left-6 bg-cream p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500 shadow-xl z-30 hidden sm:block rounded-xl border border-cream/50">
              <p className="label-upper text-forest/60 mb-1" style={{ fontSize: "9px" }}>Impact</p>
              <p className="font-rebel text-golden text-xl sm:text-2xl">10.3K+</p>
              <p className="font-display text-sm text-forest mt-1 italic">Rad Members</p>
            </div>


            {/* Asymmetrical decorative background elements */}
            <div className="absolute -bottom-8 -right-8 w-full h-full border-2 border-sage/30 -z-10 translate-x-4 translate-y-4 hidden sm:block" />
            <div className="absolute top-1/2 -right-4 w-16 h-16 bg-golden rounded-full -z-10 mix-blend-overlay animate-pulse hidden sm:block" />
          </div>
        </div>
      </div>
      
      {/* Background oversized text for extra asymmetry */}
      <div className="absolute top-[30%] right-[-5%] text-cream/[0.03] font-display text-[20vw] leading-none pointer-events-none select-none italic whitespace-nowrap">
        REBELLIOUS
      </div>
    </section>
  );
};

export default HeroSection;
