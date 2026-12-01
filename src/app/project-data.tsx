export interface ProjectCard {
  href: string;
  imgsrc: string;
  hoverimgsrc: string;
  alt?: string;
  altdesc?: string;
  main?: boolean;
}

export interface Section {
  title: string;
  projects: ProjectCard[];
}

export const my_sections: Section[] = [
  {
    title: "Personal Projects",
    projects: [
      {
        href: "./projects/carty-phone-to-map",
        imgsrc: "bg-kh_pic",
        hoverimgsrc: "group-hover:bg-cyan-900 duration-500 bg-contain",
        alt: "Carty (phone to D&D map)",
        altdesc:
          "A walk-through video becomes an overhead tabletop map, fully offline. " +
          "Classical CV builds the geometry; on-device Gemma only files corrective commits.",
        main: true,
      },
      {
        href: "./projects/gmail_sorting",
        imgsrc: "bg-gmail_sorting bg-black",
        hoverimgsrc: "group-hover:bg-black/50 duration-500 bg-contain",
        alt: "gmail_sorting",
        altdesc:
          "Scans through every unique email address, allows you to tag them " +
          "and categorize them into folders",
        main: false,
      },
    ],
  },
  {
    title: "Generative AI",
    projects: [
      {
        href: "./projects/autonomous-agent-guardrails",
        imgsrc: "bg-kh_pic",
        hoverimgsrc: "group-hover:bg-cyan-900 duration-500 bg-contain",
        alt: "AI Agent Engineering & Tooling",
        altdesc:
          "End-to-end tooling and runtime harness for AI coding agents: batch trajectory analyzer, deterministic spend/turn guards, " +
          "custom Claude Code skills, antagonist/protagonist review protocols, and Tiger Style contract verification.",
        main: true,
      },
      {
        href: "https://github.com/A-Ricemusic/Developer-Week-Hackathon-2025-Caregiver",
        imgsrc: "bg-kh_pic",
        hoverimgsrc: "group-hover:bg-cyan-900 duration-500 bg-contain",
        alt: "CareGiver",
        altdesc:
          "DeveloperWeek 2025: 1st place in the Oracle and Pliops challenges. " +
          "A natural-language-to-SQL admin interface for an assisted living home, plus games, " +
          "telemetry and a private chatbot for residents. " +
          "Team project; much of it lives in Oracle APEX, outside the repo.",
        main: true,
      },
    ],
  },
  {
    title: "Game Dev",
    projects: [
      {
        href: "./projects/winlator-powervr-graphics",
        imgsrc: "bg-kh_pic",
        hoverimgsrc: "group-hover:bg-blue-800 duration-500 bg-contain",
        alt: "Winlator on Pixel (PowerVR graphics)",
        altdesc:
          "Running Mewgenics and Slay the Spire 2 on a Pixel's PowerVR GPU: Mesa 22.2.5 Zink patches, " +
          "Vortek Vulkan forwarding fixes, explorer.exe reconstruction, and a BC6H/BC7 CPU texture decoder.",
        main: true,
      },
      {
        href: "https://github.com/danyshs/DualSense-Probe-Android",
        imgsrc: "bg-kh_pic",
        hoverimgsrc: "group-hover:bg-blue-800 duration-500 bg-contain",
        alt: "DualSense Probe (PS5 controller)",
        altdesc:
          "A raw joy.cpl for Android: every trigger, gyro, touchpad and lightbar report read " +
          "directly over USB HID next to the Android APIs, plus the SELinux bug eating lightbar commands.",
        main: false,
      },
      {
        href: "./",
        imgsrc: "bg-danyshs_work",
        hoverimgsrc: "group-hover:bg-cyan-900 duration-500 bg-contain",
        alt: "danyshs_work",
        altdesc: "Recursion?",
        main: false,
      },
    ],
  },
  {
    title: "Research",
    projects: [
      {
        href: "./projects/symbolic-piano-continuation",
        imgsrc: "bg-kh_pic",
        hoverimgsrc: "group-hover:bg-blue-800 duration-500 bg-contain",
        alt: "A Traditional Approach to Symbolic Piano Continuation",
        altdesc:
          "MIREX 2025, co-author (EleutherAI SOAR). A 20M-parameter RWKV-7 that continues " +
          "piano pieces: tied a 39× larger 780M transformer and beat a 60× larger 1.2B one " +
          "in a double-blind listening test.",
        main: true,
      },
      {
        href: "https://arxiv.org/abs/2311.13494",
        imgsrc: "bg-kh_pic",
        hoverimgsrc: "group-hover:bg-blue-800 duration-500 bg-contain",
        alt: "A Comparative Analysis of Supportive Navigation on Movie Recommenders",
        altdesc:
          "An alternative Netflix-style interface that cuts down on endless scrolling, " +
          "with a user study (published as Danysh Syed).",
        main: false,
      },
    ],
  },
];
