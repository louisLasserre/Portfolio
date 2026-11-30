export type Project = {
  img: { src: string; width: number; height: number };
  title: string;
  lead: string;
  stack?: string[];
  url: string;
  githubUrl?: string;
  /** grid placement, md and up (on mobile every project is full width) */
  layout: string;
  /** parallax speed, see src/scripts/effects/parallax.ts */
  parallax: number;
};

export const projects: Project[] = [
  {
    img: { src: "/images/projects/atelier.webp", width: 1600, height: 932 },
    title: "Atelier",
    lead: "Une plateforme où l'on crée son site en discutant avec une IA : aperçu en direct, édition à plusieurs dans le même aperçu, et mise en ligne en un clic.",
    stack: ["React", "TanStack Start", "Go", "Docker", "Claude Code"],
    url: "https://atelier.louislasserre.fr",
    layout: "md:col-span-7",
    parallax: -0.04,
  },
  {
    img: { src: "/images/projects/anais.webp", width: 600, height: 310 },
    title: "Portfolio Brand & UX/UI designer",
    lead: "Intégration de maquettes avec des animations au scroll.",
    url: "https://anais-portfolio.vercel.app/",
    githubUrl: "https://github.com/louisLasserre/Ana-sPortfolio.git",
    layout: "md:col-start-9 md:col-span-4 md:mt-56",
    parallax: 0.06,
  },
  {
    img: { src: "/images/projects/musee.webp", width: 763, height: 550 },
    title: "Expo musée des Beaux-Arts",
    lead: "Jeu interactif réalisé en équipe de cinq pour le musée des Beaux-Arts de Bordeaux.",
    url: "https://embrouille-au-musee.netlify.app/",
    layout: "md:col-start-2 md:col-span-4 md:-mt-8",
    parallax: 0.03,
  },
  {
    img: { src: "/images/projects/exoape-one.webp", width: 375, height: 363 },
    title: "Reproduction Exo Ape",
    lead: "Reproduction d'un site primé sur Awwwards, mon premier projet créatif.",
    url: "https://louis-exoape.netlify.app/",
    layout: "md:col-start-9 md:col-span-3 md:mt-40",
    parallax: -0.05,
  },
];
