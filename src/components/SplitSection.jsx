import { useReveal } from "../hooks/useReveal";
import CroppedImage from "./CroppedImage";

export default function SplitSection({
  id,
  dark = false,
  reverse = false,
  eyebrow,
  heading,
  paragraphs,
  image,
  imageAlt,
  imageCrop,
}) {
  const ref = useReveal({ y: 28, stagger: 0.12 });

  return (
    <section
      id={id}
      ref={ref}
      data-reveal-group
      className={`py-24 px-[6vw] ${dark ? "bg-ink text-paper" : "bg-paper text-ink"}`}
    >
      <div
        className={`max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center ${
          reverse ? "md:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div data-reveal-item>
          <p className="eyebrow mb-3.5">{eyebrow}</p>
          <h2 className="font-display font-black uppercase text-[clamp(1.8rem,3.4vw,2.6rem)] mb-5 leading-[1.05]">
            {heading}
          </h2>
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className={`body-copy mb-5 ${dark ? "text-[#d8d3c6]" : "text-ink-soft"}`}
            >
              {p}
            </p>
          ))}
        </div>
        <div data-reveal-item>
          <CroppedImage
            src={`/images/${image}`}
            alt={imageAlt}
            crop={imageCrop}
            className="border border-gold/35"
          />
        </div>
      </div>
    </section>
  );
}
