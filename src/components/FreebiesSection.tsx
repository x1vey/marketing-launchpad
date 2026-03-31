import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";

const freebies = [
  {
    title: "99 Hot Hooks",
    highlight: "Template",
    description:
      "Get our favorite 99 fill-in-the-blank hooks for captions, headlines, subject lines, ads, and sales pages to grab attention fast and stop the scroll.",
    img: "https://picsum.photos/seed/yesmanfree1/600/400",
  },
  {
    title: "Brand Voice",
    highlight: "Checklist",
    description:
      "Discover 11 core messaging elements that drive authority and loyalty, and how to create a standout brand voice that's unmistakably you.",
    img: "https://picsum.photos/seed/yesmanfree2/600/400",
  },
  {
    title: "YesMan-Approved",
    highlight: "AI Shortcuts",
    description:
      "Get 94+ AI prompts, tips and tools to spark creative inspiration, streamline your workflow and save you hours.",
    img: "https://picsum.photos/seed/yesmanfree3/600/400",
  },
];

const FreebiesSection = () => {
  const { ref: headRef, visible: headVisible } = useScrollAnimation();
  const { ref: cardsRef, visible: cardsVisible } = useScrollAnimation();

  return (
    <section id="freebies" className="bg-cream py-24 sm:py-28 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div ref={headRef} className={`text-center mb-14 sm:mb-16 ${animClass(headVisible, "up")}`}>
          <p className="label-upper text-forest/35 mb-5">Free Resources</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-forest mb-4">
            Freebies
          </h2>
          <p className="text-forest/45 text-base max-w-lg mx-auto font-light">
            Grab these free resources and level up your marketing game.
          </p>
        </div>

        <div ref={cardsRef} className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {freebies.map((f, i) => (
            <div
              key={f.title}
              className={`group cursor-pointer ${animClass(cardsVisible, "up")}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Image */}
              <div className="overflow-hidden mb-5 rounded-3xl">
                <img
                  src={f.img}
                  alt={f.title}
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Content */}
              <h3 className="font-display text-lg sm:text-xl text-forest">
                {f.title}{" "}
                <span className="text-serif-accent text-golden">
                  {f.highlight}
                </span>
              </h3>
              <p className="mt-3 text-forest/45 text-sm leading-relaxed font-light">
                {f.description}
              </p>
              <a
                href="#"
                className="inline-block mt-5 label-upper text-forest border-b border-forest pb-1 hover:text-golden hover:border-golden transition-colors duration-300"
                style={{ fontSize: "10px" }}
              >
                Get It Free →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FreebiesSection;
