export interface BlogLink {
  label: string;
  href: string;
}

export const blogNav: BlogLink[] = [
  { label: "Thoughts", href: "/blog/" },
  { label: "Actions", href: "/" },
];

export const blogIndex = {
  title: "Thoughts",
  description: "Writing by Sean Curran.",
};

export const blogFooter = {
  lead: "Designing and building products end to end.",
  link: { label: "See my work", href: "/" } satisfies BlogLink,
};
