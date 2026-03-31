import { useState } from "react";
import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const { ref, visible } = useScrollAnimation(0.25);

  return (
    <section className="bg-golden py-32 md:py-48 overflow-hidden relative" ref={ref}>
      {/* Decorative oversized background text - Asymmetrical reveal */}
      <div className={`absolute top-[-20%] left-[-10%] text-forest/[0.05] font-display text-[25vw] leading-none pointer-events-none select-none italic whitespace-nowrap rotate-[15deg] transition-all duration-1000 ${visible ? 'translate-x-0' : '-translate-x-32'}`}>
        LATEST
      </div>
      <div className={`absolute bottom-[-10%] right-[-10%] text-forest/[0.05] font-display text-[20vw] leading-none pointer-events-none select-none italic whitespace-nowrap -rotate-[10deg] transition-all duration-1000 ${visible ? 'translate-x-0' : 'translate-x-32'}`}>
        STRAIGHT
      </div>

      <div className={`max-w-4xl mx-auto px-6 sm:px-10 text-center relative z-10 transition-all duration-1000 transform ${visible ? 'scale-100 opacity-100' : 'scale-90 opacity-0 animate-pulse'}`}>
        <p className="label-upper text-forest/40 mb-8 tracking-[0.4em]">Stay In The Loop</p>
        <h2 className="font-display text-5xl sm:text-7xl md:text-8xl text-forest leading-[1.05] tracking-tight">
          Get My Emails —<br />
          <span className="text-highlight-rebel text-3xl sm:text-5xl md:text-6xl mt-2 block -rotate-2">Straight Up</span>
        </h2>
        <p className="mt-8 text-forest/60 text-xl leading-relaxed font-light max-w-lg mx-auto">
          Pure personality, proven strategies and real storytelling — delivered straight to your inbox.
        </p>

        <form className="mt-14 flex flex-col sm:flex-row gap-0 max-w-lg mx-auto bg-cream p-1 shadow-2xl rounded-full transition-all duration-500 hover:shadow-forest/10" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 px-8 py-5 bg-transparent text-forest text-lg placeholder:text-forest/30 focus:outline-none border-0 rounded-l-full"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          />
          <button
            type="submit"
            className="btn-knock btn-knock-green px-10 py-5 whitespace-nowrap text-xs font-bold tracking-widest uppercase transition-all duration-300 relative group overflow-hidden rounded-full"
          >
             <span className="relative z-10">Subscribe</span>
             <div className="absolute inset-x-0 bottom-0 h-0.5 bg-golden group-hover:h-full transition-all duration-300 -z-0 opacity-10" />
          </button>
        </form>

        <div className="mt-14 grid grid-cols-2 gap-8 text-left max-w-2xl mx-auto">
          <p className="text-forest/40 text-xs font-light italic border-l border-forest/10 pl-6 transform rotate-[-1deg]">
            "One of my fave things to do is read your emails" — Sheeraz
          </p>
          <p className="text-forest/40 text-xs font-light italic border-l border-forest/10 pl-6 transform rotate-[1deg]">
            "You bring sunshine and unicorns to my day!" — Sarah
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
