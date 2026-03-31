import founderImg from "@/assets/founder-portrait.jpg";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";

const QuizSection = () => {
  const { ref: imgRef, visible: imgVisible } = useScrollAnimation();
  const { ref: textRef, visible: textVisible } = useScrollAnimation();

  return (
    <section id="start" className="section-highlight py-16 sm:py-20 md:py-28">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-10 md:gap-12">
        {/* Portrait */}
        <div
          ref={imgRef}
          className={`w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-surface-dark flex-shrink-0 ${animClass(imgVisible, "scale")}`}
        >
          <img
            src={founderImg}
            alt="Founder portrait"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Text */}
        <div ref={textRef} className={`text-center md:text-left ${animClass(textVisible, "left")}`} style={{ transitionDelay: textVisible ? "150ms" : "0ms" }}>
          <p className="font-display uppercase text-xs sm:text-sm tracking-[0.2em] text-highlight-foreground/60 mb-3">
            Start here
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl uppercase text-highlight-foreground leading-tight">
            Get Your Guide to the YesMan Universe
          </h2>
          <p className="mt-4 text-highlight-foreground/80 font-body text-base sm:text-lg max-w-xl leading-relaxed">
            Want to start your copywriting side hustle from scratch? Level up
            your marketing skills? Not sure where to start? Take this
            30-second quiz and we'll hook you up with hand-picked resources
            that are <em>perfect for you.</em>
          </p>
          <Button
            className="mt-5 sm:mt-6 bg-surface-dark text-surface-dark-foreground hover:bg-surface-dark/80 font-display uppercase tracking-wider px-7 sm:px-8 py-5 sm:py-6 text-sm sm:text-base hover:scale-105 transition-transform"
          >
            Take The Free Quiz
          </Button>
        </div>
      </div>
    </section>
  );
};

export default QuizSection;
