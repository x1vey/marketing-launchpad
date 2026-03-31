import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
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
  const { ref, visible } = useScrollAnimation(0.2);
  const sectionRef = useRef<HTMLDivElement>(null);

  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <section id="posse-love" className="bg-forest py-32 md:py-48 overflow-hidden relative" ref={ref}>
      {/* Asymmetric Background Accents */}
      <div className={`absolute top-0 right-0 w-1/3 h-full bg-golden/5 -skew-x-12 transform origin-top transition-transform duration-1000 ${visible ? 'translate-x-0' : 'translate-x-full'}`} />
      <div className={`absolute bottom-[-100px] left-[-50px] font-rebel text-cream/[0.05] text-[15vw] leading-none -rotate-12 select-none`}>
         XOXO
      </div>

      <div className="max-w-5xl mx-auto px-6 sm:px-10 relative z-10">
        <div className={`flex flex-col md:flex-row items-center md:items-start gap-12 lg:gap-20 transition-all duration-1000 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          
          <div className="md:w-1/3">
             <p className="label-upper text-golden mb-6 tracking-[0.3em]">
               The Posse Love
             </p>
             
             <div className="reveal-container overflow-hidden">
               <h2 className={`font-display text-5xl md:text-7xl text-cream leading-none tracking-tighter transition-transform duration-1000 ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
                 Real
               </h2>
             </div>
             <div className="reveal-container overflow-hidden pl-4 block -mt-2 -mb-2">
               <h2 className={`text-golden font-rebel text-3xl md:text-5xl -rotate-3 transition-transform duration-1000 delay-150 ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
                 Souls.
               </h2>
             </div>
             <div className="reveal-container overflow-hidden">
               <h2 className={`font-display text-5xl md:text-7xl text-cream leading-none tracking-tighter transition-transform duration-1000 delay-300 ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
                 Real Results.
               </h2>
             </div>
             <div className="mt-12 hidden md:block">
                <Quote className="w-16 h-16 text-golden opacity-20" />
             </div>
          </div>

          <div className="md:w-2/3 relative">
            <div className={`relative bg-cream p-10 md:p-16 shadow-2xl rounded-[2rem] transition-all duration-1000 transform ${visible ? 'translate-x-0 rotate-1' : 'translate-x-32 rotate-3 hover:translate-x-0'}`}>
               <blockquote key={current} className="animate-fade-up relative">
                 <p className="text-xl md:text-3xl text-forest font-display italic leading-tight mb-8">
                   "{t.quote}"
                 </p>
                 <p className="text-forest/60 text-lg font-light leading-relaxed mb-10 max-w-xl">
                   {t.full}
                 </p>
                 <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-forest/10 pt-10">
                   <div>
                     <span className="font-rebel text-golden text-2xl uppercase tracking-widest block mb-1">
                       {t.name}
                     </span>
                     <span className="text-forest/40 label-upper text-[10px]">
                       {t.program}
                     </span>
                   </div>

                   {/* Navigation */}
                   <div className="flex items-center gap-4">
                     <button
                       onClick={prev}
                       className="w-12 h-12 border border-forest/15 text-forest/40 hover:bg-forest hover:text-cream flex items-center justify-center transition-all duration-300"
                     >
                       <ChevronLeft className="w-5 h-5" />
                     </button>
                     <button
                       onClick={next}
                       className="w-12 h-12 border border-forest/15 text-forest/40 hover:bg-forest hover:text-cream flex items-center justify-center transition-all duration-300"
                     >
                       <ChevronRight className="w-5 h-5" />
                     </button>
                   </div>
                 </footer>
               </blockquote>

               {/* Asymmetric indicator dots */}
               <div className="absolute right-[-15px] top-1/2 -translate-y-1/2 flex flex-col gap-3">
                 {testimonials.map((_, i) => (
                   <button
                     key={i}
                     onClick={() => setCurrent(i)}
                     className={`w-1.5 transition-all duration-500 rounded-full ${
                       i === current ? "bg-golden h-8 shadow-[0_0_10px_rgba(229,176,45,0.5)]" : "bg-forest/10 h-1.5"
                     }`}
                   />
                 ))}
               </div>
            </div>

            {/* Asymmetric offset block decorative */}
            <div className={`absolute -bottom-6 -left-6 w-full h-full border border-golden/30 rounded-[2rem] -z-10 transition-transform duration-1000 ${visible ? 'translate-x-0 translate-y-0' : 'translate-x-[20px] translate-y-[-20px]'}`} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
