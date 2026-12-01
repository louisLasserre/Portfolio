export type Link = {
  label: string;
  href: string;
  external?: boolean;
};

/** Section anchors, shared by the header nav, the footer and in-page links. */
export const sections = {
  approach: "mon-approche",
  projects: "projets-persos",
  about: "a-propos",
  contact: "me-contacter",
} as const;

export const headerLinks: Link[] = [
  { label: "work", href: `/#${sections.projects}` },
  { label: "about", href: `/#${sections.about}` },
  { label: "contact", href: `/#${sections.contact}` },
];

export const footerColumns: { title: string; links: Link[] }[] = [
  {
    title: "Plan du site",
    links: [
      { label: "Mon approche", href: `/#${sections.approach}` },
      { label: "Projets", href: `/#${sections.projects}` },
      { label: "À propos", href: `/#${sections.about}` },
      { label: "Contact", href: `/#${sections.contact}` },
    ],
  },
  {
    title: "Informations",
    links: [{ label: "Mentions légales", href: "/legals/" }],
  },
];

export const socialLinks = {
  github: "https://github.com/louisLasserre",
  linkedin: "https://www.linkedin.com/in/louis-lasserre-0a8308222/",
};
