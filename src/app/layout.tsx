import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import {
  fourbnt,
  computer_pixel_7,
  cube,
  kingdom_hearts_font,
  outline_pixel_7,
  outline_pixel_7_solid,
  spaider,
  cd_icons,
  minecraft,
  pixarrows,
  pixel_icons_compilation,
  spaiders,
} from "./fonts";

const inter = Inter({ subsets: ["latin"] });
const fontClasses = [
  inter.className,
  ...[
    fourbnt,
    computer_pixel_7,
    cube,
    kingdom_hearts_font,
    outline_pixel_7,
    outline_pixel_7_solid,
    spaider,
    cd_icons,
    minecraft,
    pixarrows,
    pixel_icons_compilation,
    spaiders,
  ].map((font) => font.variable),
].join(" ");

export const metadata: Metadata = {
  // og:image and friends resolve against this; without it every og:url is dead
  metadataBase: new URL("https://www.danyshs.work"),
  title: {
    default: "Danysh_S · The Cavern of Remembrance",
    template: "%s · Danysh_S",
  },
  description: "The Cavern of Remembrance",
  openGraph: {
    title: "Danysh_S · The Cavern of Remembrance",
    description: "The Cavern of Remembrance",
    images: ["/img/og.webp"],
  },
};

// the easter egg's real home: the very first node in <body>, so opening
// Inspect -> Elements lands on it immediately (keep the score in step with
// src/utils/melody.ts)
function CavernOfRemembrance() {
  return (
    <div hidden data-cavern-of-remembrance="READ-ME">
      Aha! I have found you in my Inspect Element / GitHub Repo
      <br />
      For you, I have prepared a treat.
      <br />
      On my website (assuming you don&apos;t have extensions hijacking your inputs)
      <br />
      1. Capitalization matters
      <br />
      2. Click anywhere on the website before inputting it
      <br />
      3. Instead of typing the letters, there&apos;s an accessibility alternative of
      clicking on the letters of my name instead! ^^
      <br />
      4. When characters have no spaces between them (like in the case of _S_),
      just press them all consecutively in one beat
      <br />
      Code:
      <br />
      n y a D
      <br />
      n y a D
      <br />
      s D S _S_
      <br />
      s D n h
      <br />
      With a 1 second delay between each note
      <br />
      This tune inspires you with the determination of a Keyblade Master
    </div>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={fontClasses}>
        <CavernOfRemembrance />
        {children}
      </body>
    </html>
  );
}
