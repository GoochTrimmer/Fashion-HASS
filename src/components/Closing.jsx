import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

export default function Closing() {
  const ref = useReveal({ y: 24 });
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setNote("You're on the list. We'll be in touch before the drop.");
    setEmail("");
  };

  return (
    <section id="closing" ref={ref} className="py-24 px-[6vw] bg-ink text-paper text-center">
      <p className="eyebrow text-center mb-3.5">Rewoven — Debut, 2026</p>
      <h2 className="font-body italic normal-case font-normal text-[clamp(1.3rem,2.6vw,1.9rem)] max-w-3xl mx-auto mb-14 leading-[1.5] text-[#ece7db]">
        "The collection moves from heritage, to hybridity, to possibility — a
        future where Japanese fashion is not defined in relation to the West,
        but contributes its own vocabulary to global fashion."
      </h2>

      <div className="max-w-xl mx-auto">
        <p className="font-utility text-sm text-[#b8b3a6] mb-5">
          Be first to hear when Rewoven releases.
        </p>
        <form onSubmit={handleSubmit} className="flex justify-center gap-3 flex-wrap">
          <input
            type="email"
            required
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="font-utility px-4 py-3 border border-stone bg-transparent text-paper rounded-sm min-w-[260px] placeholder:text-[#7a7568] focus:outline-none focus:border-gold"
          />
          <button
            type="submit"
            className="font-utility text-xs tracking-[0.1em] uppercase bg-gold text-ink border-none px-6 py-3 rounded-sm cursor-pointer hover:bg-gold/90 transition-colors"
          >
            Notify me
          </button>
        </form>
        <p className="mt-4 italic min-h-[1.2em]">{note}</p>
      </div>
    </section>
  );
}
