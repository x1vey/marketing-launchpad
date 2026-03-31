import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const pillars = [
  { num: "01", title: "Monetize your message.", desc: "Turn your bold ideas and gutsy goals into a lucrative business you love.", icon: "✦" },
  { num: "02", title: "Get paid to write.", desc: "Master the marketing and messaging skills today's businesses need.", icon: "◆" },
  { num: "03", title: "Build your personal brand.", desc: "Create more trust, authority, and attention in an oversaturated world.", icon: "●" },
];

const AboutSection = () => {
  const { ref: topRef, visible: topVisible } = useScrollAnimation(0.2);
  const { ref: pillarsRef, visible: pillarsVisible } = useScrollAnimation(0.2);
  const { ref: bottomRef, visible: bottomVisible } = useScrollAnimation(0.2);

  return (
    <section id="about" className="bg-forest py-32 md:py-48 overflow-hidden relative border-t border-cream/5">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 grid lg:grid-cols-12 gap-10 relative z-10">

        {/* Top Text Content - Offset */}
        <div ref={topRef} className={`col-span-12 lg:col-span-8 lg:translate-x-12 transition-all duration-1000 ${topVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <p className="label-upper text-golden/80 mb-8 tracking-widest">Who We Are</p>
          <h2 className="font-display text-4xl sm:text-6xl text-cream leading-tight">
            YesMan Is Taking Back<br />
            <span className="text-highlight-rebel text-3xl sm:text-5xl lg:text-5xl ml-2 mb-4">The Internet</span>
          </h2>
          <p className="mt-8 text-cream/60 text-xl leading-relaxed font-light max-w-2xl">
            We are a crew of storytellers, messengers, and business owners on a mission —
            redefine modern <span className="font-rebel text-base text-cream underline decoration-golden/50 underline-offset-4">marketing</span> and build an empathy empire.
          </p>
          <a href="#" className="inline-block mt-10 label-upper text-golden border-b-2 border-golden/30 pb-1 hover:border-golden hover:pr-4 transition-all duration-300 group" style={{ fontSize: "12px" }}>
            Meet The Team <span className="group-hover:translate-x-2 inline-block transition-transform">→</span>
          </a>
        </div>

        {/* Pillars — Asymmetrical grid */}
        <div ref={pillarsRef} className="col-span-12 mt-24">
          <div className="grid sm:grid-cols-3 gap-0">
            {pillars.map((p, i) => (
              <div
                key={p.num}
                className={`p-12 sm:p-14 bg-[#1a3822]/90 border border-cream/5 hover:bg-[#1f4229] transition-all duration-700 group cursor-default shadow-sm hover:shadow-2xl relative rounded-[2rem]
                           ${i === 1 ? 'sm:-translate-y-8 z-10 scale-105' : i === 0 ? 'sm:translate-x-4' : 'sm:-translate-x-4'}
                           ${pillarsVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-golden text-2xl font-rebel">{p.icon}</span>
                  <span className="label-upper text-cream/30 text-xs">{p.num}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl text-cream leading-snug">
                  {p.title}
                </h3>
                <p className="mt-5 text-cream/50 text-base leading-relaxed font-light">{p.desc}</p>
                <div className="absolute inset-0 border-2 border-golden opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none rounded-[2rem]" />
              </div>
            ))}
          </div>
        </div>

        <div ref={bottomRef} className={`col-span-12 mt-32 text-center transition-all duration-1000 ${bottomVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="relative inline-block">
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl text-cream leading-[1.1]">
              De-Douchify The Internet
              <br />
              <span className="text-serif-accent text-golden italic relative z-10">One Real Word At A Time</span>
            </h2>
            <div className="absolute -top-10 -right-20 pointer-events-none -rotate-12 hidden md:block">
              <span className="font-rebel text-forest text-2xl bg-golden px-4 py-2 shadow-2xl">LOUDER!</span>
            </div>
          </div>
          <p className="mt-10 text-cream/60 text-lg max-w-2xl mx-auto leading-relaxed font-light">
            From side hustlers to full-time freedom seekers — YesMan spans all continents,
            cultures, and walks of life. We all speak the same language: <em className="text-cream/80 font-display">empathy.</em>
          </p>
          <p className="mt-10 label-upper text-golden/40 uppercase animate-bounce-slow" style={{ fontSize: "11px", letterSpacing: "0.3em" }}>
             You've found your people.
          </p>
        </div>
      </div>
      
      {/* Very faint background typography mask */}
      <div className="absolute bottom-[-10%] left-[-5%] text-cream/[0.02] font-display text-[20vw] leading-none pointer-events-none select-none italic whitespace-nowrap -rotate-[5deg]">
        EMPATHY
      </div>
    </section>
  );
};

export default AboutSection;
