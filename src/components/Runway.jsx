import { useReveal } from "../hooks/useReveal";
import Hanko from "./Hanko";

const NODES = [
  {
    mark: "道",
    title: "Tradition",
    body: "Built to promote Japan's traditional budō, the Budokan represents discipline, heritage, and the preservation of Japanese cultural identity.",
  },
  {
    mark: "変",
    title: "Evolution",
    body: "The Beatles' controversial 1966 concerts here challenged the idea of the arena as a space reserved for Japanese martial arts — a meeting point between tradition and Western popular culture.",
  },
  {
    mark: "今",
    title: "Modernity",
    body: "The Budokan evolved from a martial arts arena into a global cultural stage — proof that tradition can adapt without disappearing.",
  },
];

export default function Runway() {
  const ref = useReveal({ y: 28, stagger: 0.1 });

  return (
    <section id="runway" ref={ref} data-reveal-group className="py-24 px-[6vw] bg-ink text-paper">
      <p className="eyebrow center text-center mb-3.5" data-reveal-item>
        The Runway
      </p>
      <h2
        className="text-center font-display font-black uppercase text-[clamp(2.2rem,4.5vw,3.4rem)] mb-1.5"
        data-reveal-item
      >
        Nippon Budokan
      </h2>
      <p
        className="text-center text-stone font-utility text-[0.85rem] mb-14 tracking-wide"
        data-reveal-item
      >
        Chiyoda, Tokyo — reimagined as the Rewoven runway
      </p>

      <div
        className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-10 max-w-5xl mx-auto mb-16"
        data-reveal-item
      >
        <div className="hidden md:block absolute top-[26px] left-[8%] right-[8%] h-px bg-gold/40" />
        {NODES.map((node) => (
          <div key={node.title} className="text-center relative">
            <Hanko size={54}>{node.mark}</Hanko>
            <h3 className="text-lg mt-4 mb-2.5">{node.title}</h3>
            <p className="font-utility text-[0.85rem] text-[#b8b3a6] max-w-[30ch] mx-auto">
              {node.body}
            </p>
          </div>
        ))}
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-6 max-w-6xl mx-auto mb-10"
        data-reveal-item
      >
        <img
          src="/images/budokan-2.jpg"
          alt="Budokan reimagined as a runway, aerial view"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <img
          src="/images/runway-walk.jpg"
          alt="Look 01 walking the Budokan runway"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <p
        className="text-center max-w-[60ch] mx-auto text-[#b8b3a6] italic text-[0.95rem]"
        data-reveal-item
      >
        Reimagined as a contemporary fashion runway, the Nippon Budokan brings our
        collection's central idea to life: Japanese tradition is not fixed in the
        past, but continuously reinterpreted through new cultural influences and
        forms of expression.
      </p>
    </section>
  );
}
