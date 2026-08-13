import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";

export default function Hero() {
  const contentRef = useRef(null);

  useEffect(() => {
    if (!contentRef.current || prefersReducedMotion()) return;
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 1.1, ease: "power2.out" }
    );
  }, []);

  return (
    <section
      id="hero"
      className="relative h-[100svh] min-h-[560px] flex items-center justify-center overflow-hidden"
    >
      <img
        src="/images/budokan-1.jpg"
        alt="Nippon Budokan arena, reimagined as the Utsushi runway"
        className="absolute inset-0 w-full h-full object-cover [filter:saturate(0.9)_brightness(0.75)]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,18,18,0.55)_0%,rgba(18,18,18,0.25)_45%,rgba(18,18,18,0.75)_100%)]" />

      <div ref={contentRef} className="relative z-[2] text-center text-paper px-6">
        <p className="eyebrow text-gold">Debut Collection — Rewoven</p>
        <h1 className="font-display font-black text-[clamp(3.2rem,11vw,7.5rem)] tracking-[0.02em] mt-2">
          UTSUSHI
        </h1>
        <p className="font-body text-2xl sm:text-[1.6rem] mt-1 opacity-85">写し</p>
        <p className="font-body italic text-base sm:text-[1.05rem] mt-4 text-[#d8d3c6]">
          The past, in a new hand.
        </p>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[2] text-paper font-utility text-[0.68rem] tracking-[0.2em] uppercase opacity-65">
        Scroll — 続く
      </div>
    </section>
  );
}
