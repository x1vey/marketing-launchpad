import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const quizImg = "https://picsum.photos/seed/yesmanquiz/800/1000";

const QuizSection = () => {
  const { ref, visible } = useScrollAnimation(0.2);

  return (
    <section id="start" className="bg-[#1f4229] py-24 md:py-40 overflow-hidden relative" ref={ref}>
      {/* Asymmetric Decor */}
      <div className={`absolute top-0 right-0 w-2/3 h-full bg-forest -skew-x-12 transform origin-top transition-transform duration-1000 ${visible ? 'translate-x-[20%]' : 'translate-x-full'}`} />
      
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          
          {/* Text Content */}
          <div className={`transition-all duration-1000 stagger-1 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <p className="label-upper text-golden/80 mb-6 tracking-widest flex items-center gap-4">
              <span className="w-12 h-px bg-golden/50 block"></span>
              Start Here
            </p>
            
            <div className="reveal-container mb-4 overflow-hidden">
              <h2 className={`font-display text-4xl sm:text-5xl md:text-6xl text-cream leading-[1.1] transition-transform duration-1000 ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
                Get Your Guide to
              </h2>
            </div>
            <div className="reveal-container mb-8 overflow-hidden">
               <h2 className={`font-display text-4xl sm:text-5xl md:text-6xl text-cream leading-[1.1] transition-transform duration-1000 stagger-2 ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
                 <span className="font-rebel text-golden text-2xl sm:text-4xl inline-block -rotate-3 mr-4">the</span>
                 YesMan Universe.
               </h2>
            </div>

            <p className="text-cream/60 text-lg leading-relaxed font-light max-w-md animate-hero-in stagger-3">
              Not sure where to start? Take this 60-second quiz and we'll hook you up
              with a custom-tailored roadmap crafted <em className="text-golden font-display">just for you.</em>
            </p>
            
            <div className="mt-12 animate-hero-in stagger-4">
               <a href="#" className="btn-knock btn-knock-gold group relative overflow-hidden inline-flex items-center gap-4 px-8 py-5">
                  <span className="relative z-10 text-forest font-bold tracking-widest text-xs uppercase">Take The Free Quiz</span>
                  <div className="absolute inset-x-0 bottom-0 h-0.5 bg-forest group-hover:h-full transition-all duration-300 -z-0 opacity-10"></div>
                  <span className="relative z-10 text-forest">→</span >
               </a>
            </div>
          </div>

          {/* Image Content - Asymmetric */}
          <div className={`relative transition-all duration-1000 stagger-2 ${visible ? 'translate-x-0 opacity-100' : 'translate-x-32 opacity-0'}`}>
            <div className="relative overflow-hidden skew-y-2 hover:skew-y-0 transition-transform duration-1000 shadow-2xl rounded-[2rem]">
              <img
                src={quizImg}
                alt="Productivity"
                className="w-full aspect-square md:aspect-[4/5] object-cover scale-110 hover:scale-100 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-forest/20 mix-blend-multiply" />
            </div>
            
            {/* Edge accent */}
            <div className={`absolute -bottom-8 -left-8 w-48 h-48 border border-golden/30 rounded-[2rem] -z-10 transition-transform duration-1000 delay-300 ${visible ? 'translate-y-0 translate-x-0' : 'translate-y-10 -translate-x-10'}`} />
            <div className="absolute top-10 -right-6 font-rebel text-golden text-3xl rotate-12 drop-shadow-lg">
               Do It.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default QuizSection;
