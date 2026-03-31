import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, animClass } from "@/hooks/use-scroll-animation";

const goals = [
  "Learn foundational copywriting/marketing skills",
  "Start my side hustle and find my first client",
  "Create consistent and predictable freelancing income",
  "Build my authority, audience and personal brand",
  "Grow my online business with strategic marketing",
];

const NewsletterSection = () => {
  const [selectedGoal, setSelectedGoal] = useState("");
  const { ref, visible } = useScrollAnimation();

  return (
    <section className="section-dark py-16 sm:py-20 md:py-28" ref={ref}>
      <div className={`container max-w-3xl mx-auto px-4 sm:px-6 text-center ${animClass(visible, "up")}`}>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl uppercase text-surface-dark-foreground leading-tight">
          Get My Emails —{" "}
          <span className="font-script text-3xl sm:text-4xl md:text-5xl text-secondary">Straight Up</span>
        </h2>
        <p className="mt-4 text-surface-dark-foreground/70 font-body text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
          Wake up your sleepy marketing with pure personality, proven strategies
          and sassy storytelling from Alex delivered straight to your inbox (and never written by AI).
        </p>

        {/* Goal selector */}
        <div className="mt-7 sm:mt-8 max-w-md mx-auto">
          <p className="text-surface-dark-foreground/60 font-body text-xs sm:text-sm mb-3 uppercase tracking-wider">
            What's your next big goal?
          </p>
          <div className="flex flex-col gap-2">
            {goals.map((goal) => (
              <button
                key={goal}
                onClick={() => setSelectedGoal(goal)}
                className={`text-left px-4 py-3 border-2 font-body text-xs sm:text-sm transition-all duration-200 hover:scale-[1.01] ${
                  selectedGoal === goal
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-surface-dark-foreground/20 text-surface-dark-foreground/70 hover:border-surface-dark-foreground/40"
                }`}
              >
                {goal}
              </button>
            ))}
          </div>
          <Button className="mt-5 sm:mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display uppercase tracking-wider px-8 py-5 sm:py-6 text-sm sm:text-base hover:scale-[1.02] transition-transform">
            Hit Me
          </Button>
        </div>

        <div className="mt-8 sm:mt-10 space-y-3">
          <blockquote className="text-surface-dark-foreground/50 font-body italic text-xs sm:text-sm">
            "One of my fave things to do is read your emails 😍😍" — Sheeraz
          </blockquote>
          <blockquote className="text-surface-dark-foreground/50 font-body italic text-xs sm:text-sm">
            "You guys bring sunshine, happiness, and freaking unicorns to my day!" — Sarah
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
