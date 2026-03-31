import { useEffect, useRef, useState } from "react";

export type AnimationDirection = "up" | "down" | "left" | "right" | "scale" | "fade";

export const useScrollAnimation = (threshold = 0.12) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
};

/** Returns a className string for scroll-triggered entrance animations.
 *  Pass delay as an inline style transitionDelay on the element itself. */
export const animClass = (
  visible: boolean,
  direction: AnimationDirection = "up",
): string => {
  const base = "transition-all duration-700 ease-out";

  const hidden: Record<AnimationDirection, string> = {
    up: "opacity-0 translate-y-10",
    down: "opacity-0 -translate-y-10",
    left: "opacity-0 translate-x-10",
    right: "opacity-0 -translate-x-10",
    scale: "opacity-0 scale-90",
    fade: "opacity-0",
  };

  return `${base} ${visible ? "opacity-100 translate-x-0 translate-y-0 scale-100" : hidden[direction]}`;
};
