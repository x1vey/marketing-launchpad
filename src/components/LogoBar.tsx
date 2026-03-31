const logos = [
  "Forbes",
  "Foundr",
  "AdWorld",
  "Mindvalley",
  "StoryBrand",
  "DigitalMarketer",
];

const LogoBar = () => {
  return (
    <section className="section-highlight py-6 overflow-hidden">
      <div className="flex animate-scroll-left whitespace-nowrap">
        {[...logos, ...logos, ...logos].map((logo, i) => (
          <span
            key={i}
            className="inline-block mx-8 md:mx-12 text-highlight-foreground/70 font-display text-lg md:text-xl uppercase tracking-wider"
          >
            {logo}
          </span>
        ))}
      </div>
    </section>
  );
};

export default LogoBar;
