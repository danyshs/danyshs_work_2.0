import React from "react";

const TitleText = ({
  activeChar,
  playSound,
}: {
  activeChar: string | null;
  playSound: (char: string) => void;
}) => {
  // "Researcher" stays: the eventual-PhD signal matters more than trendier words
  const text = "Tinkerer, AI Researcher & Avid Gamer";
  return (
    <blockquote
      className={[
        "text-xl md:text-4xl text-white/80 select-none",
        // the outline font needs a dark fill to stay readable on the blue gradient
        "font-outlinepx italic text-center relative z-10 text-slate-900",
        "break-inside-avoid-column md:mb-5",
      ].join(" ")}
    >
      {text.split("").map((char, index) => {
        if (["D", "S", "d", "s"].includes(char)) {
          const isHighlighted =
            (activeChar === "D" && (char === "D" || char === "d")) ||
            (activeChar === "S" && (char === "S" || char === "s"));

          return (
            <span
              key={index}
              className={`cursor-pointer transition duration-300 ${isHighlighted ? "text-cyan-900 duration-75" : ""
                } hover:text-cyan-900 hover:scale-110`}
              onClick={() => playSound(char)}
              title={`play ${char}`}
            >
              {char}
            </span>
          );
        } else if (char === "\n") {
          return <br key={index} />;
        } else {
          return char;
        }
      })}
    </blockquote>
  );
};

export default TitleText;
