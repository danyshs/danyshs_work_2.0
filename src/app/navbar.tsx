"use client";
import { useEffect, useState } from "react";
import { my_contacts } from "./contacts-data";
import preloadImages from "../utils/preload-images";
import DanyshS from "../components/danysh-s";
import TitleText from "../components/title-text";
import { playKey, setUnlockListener } from "../utils/sound-utils";

export default function Navbar() {
  const [activeChar, setActiveChar] = useState<string | null>(null);
  const [keybladeMaster, setKeybladeMaster] = useState(false);
  const [riddleOpen, setRiddleOpen] = useState(false);

  useEffect(() => {
    preloadImages([
      "/img/lol2_gmail.webp",
      "/img/lol2_github.webp",
      "/img/lol2_linkedin.webp",
      "/img/lol2_twitterx.webp",
      "/img/lol2_youtube.webp",
    ]);

    // the F12 hello: inspectors get invited to play, not just told the piano exists
    console.info(
      "0.000000% // The Cavern remembers. " +
        "Tap the letters of Danysh_S or type the keyblade notes: n y a D ... " +
        "(full score inside Inspect -> Elements)"
    );

    const handleKeyPress = (event: KeyboardEvent) => playKey(event.key, setActiveChar);
    window.addEventListener("keydown", handleKeyPress);

    setUnlockListener(() => setKeybladeMaster(true));
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
      setUnlockListener(undefined);
    };
  }, []);

  useEffect(() => {
    if (activeChar === null) return;
    const timer = setTimeout(() => setActiveChar(null), 500); // highlight length
    return () => clearTimeout(timer);
  }, [activeChar]);

  const playChar = (char: string) => playKey(char, setActiveChar);

  return (
    <div
      className={[
        "relative w-full preload-hover-images",
        // the reward for playing the whole score: a soft crystal glow
        keybladeMaster ? "drop-shadow-[0_0_25px_rgba(103,232,249,0.65)]" : "",
      ].join(" ")}
    >
      <div className="absolute inset-0 bg-blue-400/50 h-full"></div>
      <div
        className={[
          "pt-2 w-full bg-gradient-to-b from-blue-300/75 to-blue-700",
          "md:rounded-t-full border-2 border-black space-x-2 relative flex",
          "flex-col md:items-center md:justify-between items-center z-10",
        ].join(" ")}
      >
        <div
          className={[
            "flex flex-col-reverse md:gap-y-0 gap-y-12 -mb-12 md:mb-0 md:flex-col",
            "items-center md:space-x-3",
          ].join(" ")}
        >
          <DanyshS
            activeChar={activeChar}
            playSound={playChar}
          />
          <TitleText
            activeChar={activeChar}
            playSound={playChar}
          />
        </div>
        <div className="flex mt-12 items-center justify-center space-x-5 z-10 md:space-x-10">
          {my_contacts.map((contact) => (
            <a key={contact.href} href={contact.href} aria-label={contact.label}>
              <div
                className={[
                  "ring-6 ring-blue-800/50 md:w-16 md:h-16 w-12 h-12 mt-2",
                  "hover:scale-125 hover:ring-6 transition duration-75 bg-cover",
                  contact.imgsrc,
                  contact.hoverimgsrc,
                ].join(" ")}
              />
            </a>
          ))}
          <button
            type="button"
            // Steins;Gate divergence, shown before the score is played;
            // KH players know a keyhole when they unlock one
            onClick={() => setRiddleOpen((open) => !open)}
            className="font-mono text-cyan-900 hover:text-purple-900 cursor-pointer select-none"
            title={keybladeMaster ? "Keyblade Master" : "divergence"}
          >
            {keybladeMaster ? "◎ keyblade unlocked" : "1.048596%"}
          </button>
        </div>
        {riddleOpen && (
          <div className="w-full text-center font-mono text-cyan-900 text-sm pb-1">
            four keys open the Cavern: n y a D ... (full score inside Inspect →
            Elements)
          </div>
        )}
        <div className="w-full mt-2 bg-blue-transparent backdrop-blur-2xl mb-2"></div>
      </div>
      <div className="w-full h-2 bg-blue-800"></div>
      <div className="w-full h-1 bg-blue-600/50"></div>
      <div className="w-full h-0.5 bg-blue-400/50"></div>
    </div>
  );
}
