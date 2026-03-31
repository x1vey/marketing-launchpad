import { useState, useEffect } from "react";
import heroImg from "@/assets/hero-speaker.jpg";
import { ChevronDown } from "lucide-react";

const rotatingWords = ["Modern", "Real", "Meaningful", "Minty Fresh", "Rebellious", "Money-Making"];

const HeroSection = () => {
  const [currentWord, setCurrentWord] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Speaker on stage at marketing event"
          className="w-full h-full object-cover transition-transform ease-out"
          style={{
            transitionDuration: "8000ms",
            transform: mounted ? "scale(1)" : "scale(1.05)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-dark/60 via-surface-dark/40 to-surface-dark/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto w-full">
        {/* Rotating word */}
        <div
          className="h-12 sm:h-14 md:h-20 overflow-hidden mb-2 animate-hero-in"
          style={{ animationDelay: "0.1s", animationFillMode: "both" }}
        >
          <p
            key={currentWord}
            className="font-script text-3xl sm:text-4xl md:text-6xl text-secondary animate-slide-up-in"
          >
            {rotatingWords[currentWord]}
          </p>
        </div>

        <h1
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-[6.5rem] text-primary-foreground leading-[0.95] tracking-tight animate-hero-in"
          style={{ animationDelay: "0.25s", animationFillMode: "both" }}
        >
          Marketing For
          <br />
          Rad Humans.
        </h1>

        <p
          className="mt-6 md:mt-8 text-base sm:text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto font-body leading-relaxed animate-hero-in"
          style={{ animationDelay: "0.45s", animationFillMode: "both" }}
        >
          Defy the <em>bro status quo</em>—build a business that feeds your
          soul, fuels connection <em>and</em> funds your dream life.
        </p>

        {/* Scroll indicator */}
        <a
          href="#start"
          className="inline-flex items-center justify-center mt-10 md:mt-12 w-12 h-12 rounded-full border-2 border-primary-foreground/50 text-primary-foreground/70 hover:border-primary-foreground hover:text-primary-foreground transition-colors animate-bounce-slow animate-hero-in"
          style={{ animationDelay: "0.65s", animationFillMode: "both" }}
        >
          <ChevronDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
