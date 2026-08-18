export interface SkillGroup {
  index: string;
  title: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    index: "01",
    title: "Produit & UX",
    items: [
      "Architecture de l'information",
      "Design d'interfaces",
      "Design responsive",
      "Parcours utilisateur",
    ],
  },
  {
    index: "02",
    title: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    index: "03",
    title: "Backend",
    items: ["Laravel", "REST API", "Authentification", "Logique métier"],
  },
  {
    index: "04",
    title: "Données",
    items: ["MySQL", "Architecture de bases de données", "Modélisation des données"],
  },
  {
    index: "05",
    title: "Outils",
    items: ["Git", "Figma", "GitHub", "Vercel"],
  },
  {
    index: "06",
    title: "Méthode",
    items: ["Agile", "Scrum", "Trello", "Jira"],
  },
];

export const technologies = [
  "NEXT.JS",
  "REACT",
  "TYPESCRIPT",
  "LARAVEL",
  "MYSQL",
  "TAILWIND",
  "GIT",
  "FIGMA",
];
