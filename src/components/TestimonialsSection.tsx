import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const testimonials = [
  {
    quote: "I've landed dozens of clients, learned from countless experts, grown my business to multi-6-figures.",
    full: "In addition to becoming a better copywriter and marketer, I've developed a brand new mindset, elevated my processes, workshopped new strategies and set bigger goals than I ever thought possible.",
    name: "Kelsey",
    program: "Posse Eye",
  },
  {
    quote: "I have not seen ANYONE else invest so much time, energy, and empathy into helping people grow.",
    full: "Being a Posse-trained copywriter, part of almost all the courses, I couldn't expect less from this badass group and community, but this particular program blew my mind.",
    name: "Muskaan",
    program: "REIGN",
  },
  {
    quote: "It's pushed my monthly income above the $10K mark. If you follow the roadmap, you are pretty much guaranteed success.",
    full: "Before copywriting I was working as a peak performance coach online and in the gym. Since joining Spark, I've managed to land quite a few big retainer contracts.",
    name: "Lewis",
    program: "SPARK",
  },
  {
    quote: "One year ago, I thought I could only be a 'code and numbers' type of person... Now I get paid to write.",
    full: "Having built an extensive career in engineering, I thought I was crazy to join a program that seemed filled with people from business, writing, and marketing backgrounds.",
    name: "Faith",
    program: "Launch Pad",
  },
  {
    quote: "I feel like I've fast-tracked my career by about 5 years! The most supportive community on planet Earth.",
    full: "The resources, training, and support Alex provides are world-class and keep us at the cutting edge of what we do.",
    name: "Mel",
    program: "REIGN",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const { ref, visible } = useScrollAnimation();

  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <section id="posse-love" className="section-dark py-20 md:py-28" ref={ref}>
      <div className={`container max-w-4xl mx-auto px-6 text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <p className="font-display uppercase text-sm tracking-[0.2em] text-primary mb-3">
          Posse Love
        </p>
        <h2 className="font-display text-3xl md:text-4xl uppercase text-surface-dark-foreground mb-12">
          XOXO
        </h2>

        <div className="relative min-h-[250px] flex flex-col items-center justify-center">
          <blockquote
            key={current}
            className="animate-fade-up"
          >
            <p className="text-xl md:text-2xl text-surface-dark-foreground/90 font-body italic leading-relaxed">
              "{t.quote}"
            </p>
            <p className="mt-4 text-surface-dark-foreground/60 font-body text-base leading-relaxed max-w-2xl mx-auto">
              {t.full}
            </p>
            <footer className="mt-6">
              <span className="font-display text-lg text-primary uppercase">
                {t.name}
              </span>
              <span className="ml-3 text-surface-dark-foreground/50 font-body text-sm">
                {t.program}
              </span>
            </footer>
          </blockquote>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 border-2 border-surface-dark-foreground/30 text-surface-dark-foreground/60 hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-primary w-6" : "bg-surface-dark-foreground/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 border-2 border-surface-dark-foreground/30 text-surface-dark-foreground/60 hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
