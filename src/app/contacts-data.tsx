export interface ContactCard {
  href: string;
  imgsrc: string;
  hoverimgsrc: string;
  alt?: string;
  // screen readers and the link tooltip: the service, not the handle
  label: string;
}

export const my_contacts: ContactCard[] = [
  {
    href: "https://github.com/danyshs",
    imgsrc: "bg-lol_github",
    hoverimgsrc: "hover:bg-lol2_github",
    alt: "danyshs",
    label: "GitHub",
  },
  {
    href: "mailto:danysh.3197@gmail.com",
    imgsrc: "bg-lol_gmail",
    hoverimgsrc: "hover:bg-lol2_gmail",
    alt: "danysh.3197@gmail.com",
    label: "Email",
  },
  {
    href: "https://linkedin.com/in/danyshs",
    imgsrc: "bg-lol_linkedin",
    hoverimgsrc: "hover:bg-lol2_linkedin",
    alt: "danyshs",
    label: "LinkedIn",
  },
  {
    href: "https://twitter.com/DSCodes_",
    imgsrc: "bg-lol_twitterx",
    hoverimgsrc: "hover:bg-lol2_twitterx",
    alt: "DSCodes_",
    label: "Twitter/X",
  },
  {
    href: "https://www.youtube.com/channel/UCkChpzvZufaKbXfrHzfMZHQ",
    imgsrc: "bg-lol_youtube",
    hoverimgsrc: "hover:bg-lol2_youtube",
    alt: "DS Codes",
    label: "YouTube",
  },
];
