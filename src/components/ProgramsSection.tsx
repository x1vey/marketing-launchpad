import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";

const BG = "https://picsum.photos/seed/yesmanprograms/1920/1080";

const ProgramsSection = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="programs" className="relative py-32 md:py-48 bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${BG})` }} ref={ref}>
      <div className="absolute inset-0 bg-forest/80" />
      <div className={`relative max-w-4xl mx-auto px-6 sm:px-10 text-center ${animClass(visible, "up")}`}>
        <p className="label-upper text-golden/70 mb-6">Programs & Memberships</p>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-cream leading-tight">
          Explore The
          <br />
          <span className="text-serif-accent text-golden">YesMan Universe</span>
        </h2>
        <p className="mt-6 text-cream/50 text-base max-w-lg mx-auto leading-relaxed font-light">
          Where empathy meets strategy. Get the skills, tools and support you need
          to build a business that feeds your soul and funds your dream life.
        </p>
        <a
          href="#"
          className="btn-knock btn-knock-white mt-12 inline-flex"
        >
          Explore The YesMan Universe
        </a>
      </div>
    </section>
  );
};

export default ProgramsSection;
