export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Comprendre",
    description: "Comprendre le problème métier avant d'écrire la moindre ligne de code.",
  },
  {
    index: "02",
    title: "Structurer",
    description: "Définir l'architecture, le modèle de données et le parcours utilisateur.",
  },
  {
    index: "03",
    title: "Concevoir",
    description: "Wireframes, interface, composants et comportement responsive.",
  },
  {
    index: "04",
    title: "Construire",
    description: "Développement, tests, optimisation des performances et déploiement.",
  },
];
