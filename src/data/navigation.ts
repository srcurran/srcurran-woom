export interface NavSection {
  id: string;
  label: string;
}

export const navSections: NavSection[] = [
  { id: "about", label: "About" },
  { id: "foyer", label: "Foyer" },
  { id: "side-projects", label: "Side Projects" },
  { id: "hawthorne", label: "Hawthorne" },
  { id: "app-omni", label: "App Omni" },
  { id: "neiman-marcus", label: "Neiman Marcus" },
  { id: "contact", label: "Contact" },
];

export interface MenuLink {
  label: string;
  href: string;
  /** Glides the deck to this section rather than jumping to the hash. */
  section?: string;
  /** Opens in a new tab. */
  external?: boolean;
}

export interface MenuGroup {
  heading: string;
  links: MenuLink[];
}

export const menuLinks: MenuLink[] = [
  { label: "Work", href: "/", section: "about" },
  { label: "Thoughts", href: "/blog/" },
  { label: "Contact", href: "/#contact", section: "contact" },
];

export const menuGroups: MenuGroup[] = [
  {
    heading: "Side projects",
    links: [
      { label: "MacThing", href: "/macthing/" },
      { label: "Ohsee QA", href: "https://www.npmjs.com/package/ohsee-qa", external: true },
    ],
  },
];
