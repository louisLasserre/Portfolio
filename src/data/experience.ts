export type Experience = {
  /** year the role ended, shown on the left of the timeline */
  year: string;
  company: string;
  duration: string;
  role: string;
};

/** Most recent first. */
export const experiences: Experience[] = [
  { year: "2026", company: "Yalink", duration: "3 ans", role: "Développeur full-stack" },
  { year: "2023", company: "Dots", duration: "1 an", role: "Développeur full-stack" },
  { year: "2022", company: "Kairos", duration: "4 mois", role: "Stage développeur créatif" },
];
