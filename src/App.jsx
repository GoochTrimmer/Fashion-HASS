import { useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import SplitSection from "./components/SplitSection";
import Runway from "./components/Runway";
import Collection from "./components/Collection";
import Closing from "./components/Closing";
import Footer from "./components/Footer";
import { LOOKS } from "./data/looks";

export default function App() {
  const [selectedLookIndex, setSelectedLookIndex] = useState(0);

  return (
    <>
      <Nav />
      <Hero />

      <SplitSection
        id="background"
        dark
        eyebrow="Brand Background"
        heading={
          <>
            Not costume.
            <br />
            Not heritage.
            <br />
            Just clothes.
          </>
        }
        paragraphs={[
          <>
            <em>Utsushi</em> pushes back against the assumption that Western
            dress is fashion's neutral baseline.
          </>,
          "Western fashion has historically been treated as the default modern wardrobe. We ask what happens when Japanese fashion history is treated not as heritage costume, but as a living design vocabulary for contemporary everyday clothing — worn to class, worn to work, worn like it was never foreign to begin with.",
        ]}
        image="look-05.jpg"
        imageAlt="Look 05, Edo period reinterpretation"
        imageCrop={LOOKS[4].crop}
      />

      <SplitSection
        id="philosophy"
        reverse
        eyebrow="Philosophy"
        heading="Built to be worn, not framed."
        paragraphs={[
          "People assume Western fashion moves forward and everything else just gets preserved. Utsushi doesn't think that's true.",
          "Heian layering, sumi-e's negative space, Edo's iki — its quiet, hidden-luxury restraint — we treat these as ideas to build with, not old things to protect. Each collection takes one and makes something you'd actually wear, not something you'd frame.",
        ]}
        image="look-04.jpg"
        imageAlt="Look 04, Azuchi-Momoyama kintsugi reinterpretation"
        imageCrop={LOOKS[3].crop}
      />

      <Runway />

      <Collection selectedIndex={selectedLookIndex} onSelect={setSelectedLookIndex} />

      <Closing />
      <Footer />
    </>
  );
}
