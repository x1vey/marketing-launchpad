import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";
import { ArrowUpRight } from "lucide-react";

const episodes = [
  { ep: "291", title: "10 Easy Instagram Reels You Can Make In Minutes", url: "https://youtu.be/YjpyWJns1o0" },
  { ep: "270", title: "Start Copywriting Without A Portfolio", url: "https://youtu.be/KeoP9sTszqo" },
  { ep: "288", title: "16 Genius Ways to Use ChatGPT", url: "https://youtu.be/QviLSqo8B5Q" },
  { ep: "196", title: "EVERYTHING You Need To Know About Marketing In 10 Minutes", url: "https://www.youtube.com/watch?v=O9j9aLo9waY" },
  { ep: "267", title: "Copywriting Exercises For Beginners", url: "https://www.youtube.com/watch?v=861yIbeJJsE" },
  { ep: "185", title: "How To Build An Email List From Scratch", url: "https://www.youtube.com/watch?v=FScLm84UDQ4" },
];

const YouTubeSection = () => {
  const { ref: headRef, visible: headVisible } = useScrollAnimation();
  const { ref: listRef, visible: listVisible } = useScrollAnimation();

  return (
    <section className="bg-sage py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div ref={headRef} className={`mb-12 ${animClass(headVisible, "up")}`}>
          <p className="label-upper text-forest/35 mb-5">Watch</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-forest">
            Top <span className="text-serif-accent text-golden">Episodes</span>
          </h2>
        </div>

        <div ref={listRef} className="divide-y divide-forest/8">
          {episodes.map((ep, i) => (
            <a
              key={ep.ep}
              href={ep.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center justify-between py-5 sm:py-6 hover:pl-4 transition-all duration-400 ${animClass(listVisible, "up")}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center gap-6">
                <span className="label-upper text-forest/20 w-10 shrink-0" style={{ fontSize: "10px" }}>#{ep.ep}</span>
                <span className="text-forest/55 group-hover:text-forest transition-colors font-light text-base">
                  {ep.title}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-4">
                <span className="hidden sm:block label-upper text-forest/20 group-hover:text-golden transition-colors" style={{ fontSize: "9px" }}>
                  Watch
                </span>
                <ArrowUpRight className="w-4 h-4 text-forest/15 group-hover:text-golden shrink-0 transition-colors" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YouTubeSection;
