import Link from "next/link";

interface WorkLink {
  href: string;
  name: string;
  summary: string;
}

// keep in step with the visible cards in project-data.tsx
const WORK_LINKS: WorkLink[] = [
  {
    href: "./projects/winlator-powervr-graphics",
    name: "Winlator on Pixel (PowerVR graphics)",
    summary:
      "Mesa Zink patches, Vulkan forwarding fixes and a USB controller pass-through to run " +
      "Mewgenics and Slay the Spire 2 on a Pixel's PowerVR GPU",
  },
  {
    href: "./projects/carty-phone-to-map",
    name: "Carty (phone to D&D map)",
    summary:
      "a walk-through video becomes an overhead tabletop map, fully offline: classical CV " +
      "builds the geometry, a local Gemma only files corrective commits",
  },
  {
    href: "https://github.com/danyshs/DualSense-Probe-Android",
    name: "DualSense Probe (PS5 controller)",
    summary:
      "every trigger, gyro, touchpad and lightbar report read directly over USB HID next to " +
      "the Android APIs, plus the SELinux bug that eats lightbar commands",
  },
  {
    href: "./projects/symbolic-piano-continuation",
    name: "A Traditional Approach to Symbolic Piano Continuation",
    summary:
      "MIREX 2025: a 20M-parameter RWKV-7 trained from scratch that tied a 39× larger " +
      "transformer in a double-blind listening test (co-author)",
  },
  {
    href: "https://github.com/danyshs/agent-kit",
    name: "Agent Guardrails & Eval Tooling",
    summary:
      "hooks and eval harnesses that keep coding agents honest: spend caps that refuse a bad " +
      "plan, evals graded on tool-call traces, gates that fail on a skipped test",
  },
];

export default function BlogSection() {
  return (
    <>
      <div className="text-4xl text-center text-cyan-900 font-outlinepx bg-black w-full p-2">
        Hi I&apos;m Danysh.
      </div>
      <div className="w-full flex justify-center">
        <div
          className={[
            "bg-gradient-to-b from-black/25 to-black/75",
            "w-full max-w-4xl px-6 md:px-16 py-6 break-words",
          ].join(" ")}
        >
          <div className="text-3xl md:text-4xl text-white font-comp_pixel space-y-3">
            <p>
              I build the tools, weird hardware bridges, and tabletop helpers I
              wish existed, usually fueled by videogames, small local models,
              and stubborn curiosity.
            </p>
            <p>
              I dream of a world where we use Generative AI in an ethical and sustainable way.
            </p>
            <p>
              <span className="text-purple-900">So far, I&apos;ve worked on:</span>
            </p>
            <div className="pl-3 space-y-1">
              {WORK_LINKS.map((work) => (
                <div key={work.href}>
                  *{" "}
                  <a href={work.href}>
                    <span className="text-green-900 hover:underline">{work.name}</span>
                  </a>{" "}
                  - {work.summary}
                </div>
              ))}
            </div>
            <p>
              I write about all this on my{" "}
              <Link href="/blog">
                <span className="text-green-900 hover:underline">dev diary</span>
              </Link>
              , and the full archive lives on{" "}
              <Link href="/projects">
                <span className="text-green-900 hover:underline">/projects</span>
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
