import { site } from "./meta";

export const footerContent = {
  heading: "Reach out",
  location: "Based in Portland, Maine 🦞",
  photo: {
    src: "/work/peace-out.jpg",
    alt: "Sean throwing up a peace sign in the snow",
    /** Vertical crop anchor, 0 = top edge, 1 = bottom edge. */
    focusY: 0.8,
  },
} as const;

export interface FooterLink {
  label: string;
  href: string;
}

export interface ContactLink {
  label: string;
  href: string;
  /** Opens in a new tab (off-site links, not mailto/tel). */
  external?: boolean;
}

export const contactLinks: ContactLink[] = [
  { label: "srcurran@gmail.com", href: `mailto:${site.email}` },
  { label: "207-572-0916", href: "tel:+12075720916" },
  { label: "linkedin.com/in/srcurran", href: "https://www.linkedin.com/in/srcurran", external: true },
  { label: "github.com/srcurran (personal)", href: "https://github.com/srcurran", external: true },
];
