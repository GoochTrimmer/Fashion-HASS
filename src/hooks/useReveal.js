import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";

/**
 * Fades/slides a section's children in as it enters the viewport.
 * One orchestrated reveal per section, not per-element decoration.
 */
export function useReveal({ y = 24, duration = 0.9, stagger = 0, start = "top 78%" } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    const targets = ref.current.hasAttribute("data-reveal-group")
      ? ref.current.querySelectorAll("[data-reveal-item]")
      : ref.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ref.current,
            start,
            toggleActions: "play none none reverse",
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [y, duration, stagger, start]);

  return ref;
}
