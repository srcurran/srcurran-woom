export interface BlogLink {
  label: string;
  href: string;
}

export const blogNav: BlogLink[] = [
  { label: "Work", href: "/" },
];

export const blogIndex = {
  title: "Thoughts",
  description: "Writing by Sean Curran.",
};

export const blogBackLink: BlogLink = { label: "All Thoughts", href: "/blog/" };

export const blogMoreHeading = "Read more";

export const blogCrosspost = { lead: "Also posted on", label: "LinkedIn" };
