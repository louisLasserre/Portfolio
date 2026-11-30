import Accessibility from "../components/drawings/Accessibility.astro";
import Ecoconception from "../components/drawings/Ecoconception.astro";
import Maintenabilite from "../components/drawings/Maintenabilite.astro";

export const principles = [
  {
    title: "L'éco-conception",
    description:
      "Des sites légers et rapides, qui consomment moins et chargent vite, même sur une mauvaise connexion.",
    Drawing: Ecoconception,
  },
  {
    title: "L'accessibilité",
    description:
      "Certifié Opquast, je conçois des sites utilisables par tous, sur tous les appareils.",
    Drawing: Accessibility,
  },
  {
    title: "La maintenabilité",
    description:
      "Un code clair et durable, pour que le produit puisse évoluer sereinement au fil des années.",
    Drawing: Maintenabilite,
  },
];
