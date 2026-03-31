const logos = ["Forbes", "Foundr", "AdWorld", "Mindvalley", "StoryBrand", "DigitalMarketer"];

const LogoBar = () => {
  return (
    <section className="bg-forest py-4 overflow-hidden marquee-container">
      <div className="flex animate-scroll-left whitespace-nowrap">
        {[...logos, ...logos, ...logos].map((logo, i) => (
          <span key={i} className="inline-flex items-center mx-12 gap-2">
            <span className="w-1.5 h-1.5 bg-golden rounded-full" />
            <span className="text-cream/30 text-[10px] uppercase tracking-[0.25em] font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              {logo}
            </span>
          </span>
        ))}
      </div>
    </section>
  );
};

export default LogoBar;
