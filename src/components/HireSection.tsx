import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";

const BG = "https://picsum.photos/seed/yesmanhire/1920/1080";

const HireSection = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="hire" className="relative py-32 md:py-48 bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${BG})` }} ref={ref}>
      <div className="absolute inset-0 bg-forest/85" />
      <div className={`relative max-w-4xl mx-auto px-6 sm:px-10 text-center ${animClass(visible, "up")}`}>
        <p className="label-upper text-golden/60 mb-6">Work With Us</p>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-cream leading-tight">
          Hire A YesMan-Trained
          <br />
          <span className="text-serif-accent text-golden">Marketer</span>
        </h2>
        <p className="mt-6 text-cream/50 text-base max-w-lg mx-auto leading-relaxed font-light">
          Post your job inside our private community of copywriters, marketers,
          and content strategists who actually care about your results.
        </p>
        <a
          href="#"
          className="btn-knock btn-knock-gold mt-12 inline-flex"
        >
          Hire The Team
        </a>
      </div>
    </section>
  );
};

export default HireSection;
