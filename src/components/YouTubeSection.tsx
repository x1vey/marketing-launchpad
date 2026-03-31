import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";
import { Play } from "lucide-react";

const episodes = [
  { ep: "EP #291", title: "10 Easy Instagram Reels You Can Make In Minutes", url: "https://youtu.be/YjpyWJns1o0" },
  { ep: "EP #270", title: "Start Copywriting Without A Portfolio", url: "https://youtu.be/KeoP9sTszqo" },
  { ep: "EP #288", title: "16 Genius Ways to Use ChatGPT (That Don't Involve Writing)", url: "https://youtu.be/QviLSqo8B5Q" },
  { ep: "EP #196", title: "EVERYTHING You Need To Know About Marketing In 10 Minutes", url: "https://www.youtube.com/watch?v=O9j9aLo9waY" },
  { ep: "EP #267", title: "Copywriting Exercises For Beginners", url: "https://www.youtube.com/watch?v=861yIbeJJsE" },
  { ep: "EP #185", title: "How To Build An Email List From Scratch", url: "https://www.youtube.com/watch?v=FScLm84UDQ4" },
];

const YouTubeSection = () => {
  const { ref: headRef, visible: headVisible } = useScrollAnimation();
  const { ref: gridRef, visible: gridVisible } = useScrollAnimation();

  return (
    <section className="section-dark py-16 sm:py-20 md:py-28">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div ref={headRef} className={`text-center mb-10 sm:mb-12 ${animClass(headVisible, "up")}`}>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl uppercase text-surface-dark-foreground">
            Top Episodes
          </h2>
        </div>

        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {episodes.map((ep, i) => (
            <a
              key={ep.ep}
              href={ep.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-start gap-3 sm:gap-4 p-4 sm:p-5 border border-surface-dark-foreground/10 hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-0.5 transition-all duration-300 ${
                animClass(gridVisible, "up")
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <div>
                <span className="font-display text-xs text-primary uppercase tracking-wider">
                  {ep.ep}
                </span>
                <p className="mt-1 font-body text-xs sm:text-sm text-surface-dark-foreground/80 group-hover:text-surface-dark-foreground transition-colors leading-snug">
                  {ep.title}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Scrolling WATCH ME ticker */}
        <div className="mt-10 sm:mt-12 overflow-hidden">
          <div className="flex animate-scroll-left whitespace-nowrap">
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className="inline-block mx-6 text-primary/40 font-display text-xs sm:text-sm uppercase tracking-[0.3em]"
              >
                Watch Me •
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default YouTubeSection;
