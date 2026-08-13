import { useEffect, useRef } from "react";
import { LOOKS } from "../data/looks";
import { useReveal } from "../hooks/useReveal";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import CroppedImage from "./CroppedImage";

function RailStamp({ look, active, onClick }) {
  return (
    <button
      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 font-body text-lg cursor-pointer transition-all duration-200 shrink-0 ${
        active
          ? "border-hanko-bright text-paper bg-hanko-bright shadow-[0_0_0_3px_rgba(122,38,32,0.15)]"
          : "border-stone text-stone-dark bg-transparent hover:border-hanko-bright hover:text-hanko-bright hover:-translate-y-0.5"
      }`}
      onClick={onClick}
      aria-label={`Look ${look.n}, ${look.title}`}
      aria-pressed={active}
    >
      {look.n}
    </button>
  );
}

export default function Collection({ selectedIndex, onSelect }) {
  const sectionRef = useReveal({ y: 24 });
  const displayRef = useRef(null);
  const look = LOOKS[selectedIndex];

  useEffect(() => {
    if (!displayRef.current || prefersReducedMotion()) return;
    gsap.fromTo(
      displayRef.current.children,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
    );
  }, [selectedIndex]);

  return (
    <section id="collection" ref={sectionRef} className="py-24 px-[6vw] bg-paper text-ink">
      <p className="eyebrow text-center mb-3.5">Rewoven — Ten Looks</p>
      <h2 className="text-center font-display font-black uppercase text-[clamp(2rem,4vw,3rem)] mb-1.5">
        A Living Japanese Wardrobe
      </h2>
      <p className="text-center text-stone-dark font-utility text-[0.85rem] mb-12">
        Ten historical periods, translated into a contemporary wardrobe.
      </p>

      <div className="flex justify-center flex-wrap gap-2.5 max-w-3xl mx-auto mb-12">
        {LOOKS.map((l, i) => (
          <RailStamp
            key={l.n}
            look={l}
            active={i === selectedIndex}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>

      <div
        ref={displayRef}
        className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-8 md:gap-14 items-start"
      >
        <CroppedImage
          key={`img-${look.n}`}
          src={`/images/${look.image}`}
          alt={`Look ${look.n}, ${look.title} reinterpretation`}
          crop={look.crop}
        />
        <div key={`info-${look.n}`} className="pt-2">
          <p className="eyebrow mb-1.5">
            Look {look.n} — {look.era}
          </p>
          <h3 className="font-display font-black uppercase text-[clamp(1.6rem,2.6vw,2.1rem)] mb-6">
            {look.title}
          </h3>
          <p className="body-copy max-w-[48ch]">
            <span className="text-hanko-bright font-bold">{look.captionTitle}</span>{" "}
            {look.desc}
          </p>

          <div className="mt-10">
            <p className="eyebrow mb-1.5">Motifs &amp; References</p>
            <h4 className="font-display font-black uppercase text-base mb-4">
              Behind Look {look.n}
            </h4>
            <img
              src={`/images/${look.detail}`}
              alt={`Historical references and construction details behind Look ${look.n}, ${look.title}`}
              className="w-full h-auto border border-gold/25"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
