import { socialLinks } from "./navigation";

/** Site wide identity, used by the <head> metadata and structured data. */
export const site = {
  name: "Louis Lasserre",
  title: "Louis Lasserre | Développeur full-stack à Bordeaux",
  description:
    "Développeur full-stack à Bordeaux, 4 ans d'expérience dans des entreprises en forte croissance. Découvrez mon approche, mes projets persos et mon parcours.",
  jobTitle: "Développeur full-stack",
  city: "Bordeaux",
  email: "louis.lasserre33@gmail.com",
  image: "/og.png",
  imageAlt: "Louis Lasserre, développeur full-stack à Bordeaux",
  themeColor: "#f5efe6",
  sameAs: [socialLinks.github, socialLinks.linkedin],
};
