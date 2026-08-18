export interface ExperienceEntry {
  period: string;
  company: string;
  role: string;
  description: string;
  responsibilities: string[];
  tech: string[];
}

export const experience: ExperienceEntry[] = [
  {
    period: "2026 — Aujourd'hui",
    company: "Fondadeur EduLink",
    role: "Fondateur & Lead Developer Full Stack",
    description:
      "EduLink est une plateforme SaaS de gestion scolaire que je conçois et développe pour répondre aux besoins des écoles privées. En tant que fondateur et Lead Developer, je travaille sur l'ensemble du produit, de la conception fonctionnelle et UX jusqu'au développement, à l'architecture, au déploiement et à l'amélioration continue de la plateforme.",
    responsibilities: [
      "[Conception et développement de fonctionnalités produit de bout en bout]",
      "[Collaboration avec les équipes design et produit sur les choix UX]",
      "[Maintenance et amélioration continue de l'architecture existante]",
    ],
    tech: ["Next.js", "TypeScript", "Laravel"],
  },
  {
    period: "2024 — 2026",
    company: "SGF SARL",
    role: "Lead Developer Full Stack",
    description:
      "Entreprise spécialisée dans la distribution et la vente d’hydrocarbures. Mon périmètre de responsabilité couvre principalement le développement et la maintenance des solutions informatiques internes, l’évolution des applications métier, la gestion des bases de données ainsi que l’amélioration et l’optimisation des outils numériques de l’entreprise",
    responsibilities: [
      "[Intégration d'interfaces à partir de maquettes Figma]",
      "[Mise en place d'un design system interne]",
      "[Optimisation des performances et de l'accessibilité]",
    ],
    tech: ["React", "Tailwind CSS", "REST API"],
  },
  {
    period: "2022 — 2024",
    company: "Etudiant en Genie Logiciel a IPD Thomas Sankara",
    role: "Formation en Génie Logiciel & Développement d’applications web et mobiles",
    description:
      "Étudiant à l’Institut Polytechnique de Dakar (IPD) Thomas Sankara, où j’ai développé mes compétences en développement logiciel à travers ma formation académique, des projets pratiques et des travaux en équipe.",
    responsibilities: [
      "[Apprentissage des fondamentaux du développement web moderne",
      "Réalisation de premiers projets concrets",
    ],
    tech: ["HTML", "CSS", "JavaScript", "PHP", "Laravel"],
  },
];
