"use client";
import { useEffect, useState } from "react";
import { phraseNoteFor } from "../utils/melody";

// the three hats, one at a time: fade out, swap, fade in
const PHRASES = ["Tinkerer", "AI Researcher", "Avid Gamer"] as const;
const CYCLE_MS = 3400; // one full beat per phrase
const FADE_MS = 700; // keep in step with the duration-700 class below

const TitleText = ({
  activeChar,
  playSound,
}: {
  activeChar: string | null;
  playSound: (char: string) => void;
}) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let swapId: ReturnType<typeof setTimeout> | undefined;
    const cycle = setInterval(() => {
      setVisible(false);
      // swap the phrase under the covers, then fade it back in
      swapId = setTimeout(() => {
        setPhraseIndex((index) => (index + 1) % PHRASES.length);
        setVisible(true);
      }, FADE_MS);
    }, CYCLE_MS);
    return () => {
      clearInterval(cycle);
      if (swapId !== undefined) clearTimeout(swapId);
    };
  }, []);

  const phrase = PHRASES[phraseIndex % PHRASES.length] ?? "Tinkerer";

  return (
    <blockquote
      className={[
        "text-xl md:text-4xl text-white/80 select-none",
        // the outline font needs a dark fill to stay readable on the blue gradient
        "font-outlinepx italic text-center relative z-10 text-slate-900",
        "break-inside-avoid-column md:mb-5",
        // fade timing matches FADE_MS above
        `transition-opacity duration-[700ms] ${visible ? "opacity-100" : "opacity-0"}`,
      ].join(" ")}
    >
      {phrase.split("").map((char, index) => {
        // phrase letters play case-insensitively (they render in caps);
        // the resolved note, not the display char, is what sounds and glows
        const note = phraseNoteFor(char);
        return note !== null ? (
          // a button, not a bare span: the easter egg's own hint promises a
          // click/keyboard alternative, which needs focusable semantics
          <button
            type="button"
            key={index}
            className={`italic bg-transparent border-0 p-0 inline cursor-pointer transition duration-300 ${activeChar === note ? "text-cyan-900 duration-75" : ""
              } hover:text-cyan-900 hover:scale-110`}
            onClick={() => playSound(note)}
            aria-label={`play ${note}`}
          >
            {char}
          </button>
        ) : (
          <span key={index}>{char}</span>
        );
      })}
    </blockquote>
  );
};

export default TitleText;
