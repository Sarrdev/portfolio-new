export type ProjectSize = "xl" | "lg" | "md";
export type ProjectVisual = "dashboard" | "mobile" | "social" | "experimental";

export interface CaseStudyContent {
  role: string;
  duration: string;
  overview: string;
  problem: string;
  approach: string;
  uxThinking: string[];
  design: string[];
  development: string[];
  result: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  description: string;
  year: string;
  tech: string[];
  size: ProjectSize;
  visual: ProjectVisual;
  isCaseStudy: boolean;
  caseStudy?: CaseStudyContent;
  /** Capture produit réelle. À défaut, une composition abstraite est utilisée. */
  image?: ProjectImage;
}

export const projects: Project[] = [
  {
    slug: "edulink",
    name: "EduLink",
    category: "Plateforme SaaS de gestion scolaire",
    description:
      "Une plateforme unique pour piloter les inscriptions, les emplois du temps, les notes et la communication entre établissements, enseignants et familles.",
    year: "2026",
    tech: ["React.js", "Laravel", "TypeScript", "MySQL", "Tailwind CSS"],
    size: "xl",
    visual: "dashboard",
    isCaseStudy: true,
    image: {
      src: "/images/projects/edulink/edulink.png",
      alt: "Tableau de bord EduLink présentant les effectifs, le taux de présence et les moyennes par classe, avec les vues mobile et tablette de suivi pédagogique.",
    },
    caseStudy: {
      role: "Design produit & développement full stack",
      duration: "3 mois, 2026",
      overview:
        "EduLink est une plateforme SaaS pensée pour les établissements scolaires qui gèrent encore leurs inscriptions, notes et emplois du temps sur des supports séparés — tableurs, cahiers papier, groupes WhatsApp. L'objectif : réunir ces flux dans un seul outil, clair pour l'administration, les enseignants et les familles.",
      problem:
        "Chaque établissement partenaire utilisait en moyenne quatre outils différents pour gérer sa scolarité. Les données étaient dupliquées, les erreurs de saisie fréquentes, et les familles n'avaient aucune visibilité en temps réel sur le parcours de leurs enfants. Le vrai problème n'était pas technique : c'était l'absence d'un système d'information partagé et compréhensible par des profils non techniques.",
      approach:
        "Avant d'écrire la moindre ligne de code, j'ai cartographié les parcours de quatre profils utilisateurs (administration, enseignant, parent, élève) pour identifier les points de friction réels. Cette phase a fait apparaître que la gestion des emplois du temps et des notes devait rester séparée dans l'interface, mais connectée dans les données — une distinction qui a structuré toute l'architecture applicative.",
      uxThinking: [
        "Architecture de l'information organisée par rôle : chaque profil accède à un espace dédié avec un niveau de complexité adapté.",
        "Parcours d'inscription simplifié en 3 étapes maximum, avec sauvegarde automatique pour éviter la perte de saisie.",
        "Tableau de bord administrateur pensé comme une vue de synthèse, pas comme un simple export de données.",
        "Notifications contextuelles plutôt que génériques, pour limiter la fatigue informationnelle des familles.",
      ],
      design: [
        "Wireframes basse fidélité pour valider la hiérarchie de l'information avec les établissements pilotes.",
        "Système de composants réutilisables (tableaux, formulaires, cartes de statut) pour garantir une cohérence visuelle à grande échelle.",
        "Interface desktop pour l'administration et les enseignants, interface mobile-first pour les familles.",
      ],
      development: [
        "Frontend en React et TypeScript, avec Server Components pour limiter le JavaScript envoyé au client.",
        "API backend en Laravel exposant une couche REST typée, connectée à une base MySQL modélisée autour des entités établissement / classe / élève / évaluation.",
        "Authentification par rôle avec gestion fine des permissions selon le profil utilisateur.",
        "Interface stylée avec Tailwind CSS pour un développement rapide et cohérent avec le design system.",
      ],
      result:
        "Une école de près de 500 élèves utilise aujourd’hui EduLink pour centraliser sa gestion administrative, simplifier le suivi des élèves et fluidifier la communication avec les familles.",
    },
  },
  {
    slug: "khabane",
    name: "Khabane",
    category: "Gestion comptable & stock",
    description:
      "Khabane est une solution de gestion comptable et financière centralisant dépenses, recettes, trésorerie, banques, chèques, décaissements et suivi budgétaire.",
    year: "2025",
    tech: ["React", "Laravel", "MySQL"],
    size: "lg",
    visual: "mobile",
    isCaseStudy: true,
    image: {
      src: "/images/projects/khabane/khabane.png",
      alt: "Centre de contrôle Khabane affichant les articles suivis, les ruptures de stock et les mouvements d'entrepôt sur 7 jours.",
    },
    caseStudy: {
      role: "Développement full stack",
      duration: "[6 mois], 2025",
      overview:
        "Khabane est une application de gestion comptable et financière développée pour SGF SARL afin de centraliser ses opérations, suivre sa trésorerie et faciliter son pilotage financier au quotidien.",
      problem:
        "Chez SGF SARL, la gestion de nombreuses opérations comptables et financières nécessitait de centraliser les informations, de faciliter le suivi des dépenses, recettes et décaissements, et d'améliorer la visibilité sur la trésorerie. Cette organisation a fait naître le besoin d'un outil unique permettant de fiabiliser le suivi financier et de simplifier le travail quotidien.",
      approach:
        "L'approche adoptée pour développer Khabane a consisté à partir des besoins réels de SGF SARL et des difficultés rencontrées au quotidien. Les processus comptables et financiers ont d'abord été analysés afin d'identifier les tâches à automatiser et les informations à centraliser. L'application a ensuite été conçue de manière modulaire, avec une interface simple et adaptée aux utilisateurs, puis développée progressivement autour des fonctionnalités prioritaires : trésorerie, dépenses, recettes, banques, chèques, décaissements et suivi budgétaire.",
      uxThinking: [
        "La réflexion UX et produit a été centrée sur la simplicité d'utilisation et l'efficacité des opérations quotidiennes. L'objectif était de concevoir une interface permettant aux utilisateurs de retrouver rapidement les informations, d'effectuer les opérations avec un minimum d'étapes et de disposer d'une vision claire de la situation financière. Les parcours ont donc été pensés autour des tâches réelles des utilisateurs, avec une organisation par modules, des tableaux de suivi et des indicateurs facilitant la prise de décision.",
      ],
      design: [
        "Le design de Khabane a été pensé pour donner une expérience professionnelle, claire et fonctionnelle. L'interface privilégie une hiérarchie visuelle simple, une navigation structurée et des tableaux lisibles afin de faciliter la consultation des données comptables. Les couleurs, icônes, boutons et composants ont été utilisés de manière cohérente pour créer une interface moderne tout en restant adaptée à un outil de gestion utilisé quotidiennement.",
        "Composants de saisie optimisés pour la rapidité : recherche produit, quantités, validation en un minimum de gestes.",
      ],
      development: [
        "Frontend React js consommant une API Laravel dédiée à la gestion des stocks et transactions.",
        "Base de données MySQL modélisée autour des mouvements de stock et des écritures comptables simplifiées.",
      ],
      result:
        "Le développement de Khabane a permis à SGF SARL de disposer d'un outil centralisé pour gérer et suivre ses opérations comptables et financières. L'application offre une meilleure visibilité sur les flux financiers, facilite le suivi des dépenses, recettes et décaissements, et réduit la dépendance aux traitements manuels. Elle constitue ainsi une base plus structurée pour le pilotage financier et l'évolution future des besoins de l'entreprise.",
    },
  },
  {
    slug: "fondation-serigne-gueye",
    name: "Fondation Serigne Gueye",
    category: "Gestion d'activités sociales",
    description:
      "Plateforme de pilotage des programmes sociaux : suivi des bénéficiaires, des activités et des ressources allouées.",
    year: "2026",
    tech: ["React", "TypeScript", "MySQL"],
    size: "md",
    visual: "social",
    isCaseStudy: true,
    image: {
      src: "/images/projects/fondation/fondation_serigne_gueye.png",
      alt: "Identité visuelle de la Fondation Serigne Gueye, plateforme de solidarité — « Ensemble, semer l'espoir ».",
    },
    caseStudy: {
      role: "Développement frontend & intégration",
      duration: "5 mois, 2026",
      overview:
        "Une plateforme destinée à la fondation de mon ancien entreprise où j'avais servi pour structurer le suivi de ses programmes sociaux : bénéficiaires, activités menées sur le terrain, ressources mobilisées.",
      problem:
        "Le principal problème était la dispersion et le manque de centralisation dans la gestion des activités de la Fondation Serigne Gueye. Les demandes d’aide, les bénéficiaires, les dons, la Zakat et les activités sociales nécessitaient un suivi structuré, avec un besoin de mieux organiser les informations, faciliter leur consultation et assurer une meilleure traçabilité des actions de la fondation.",
      approach:
        "L'approche adoptée pour développer la plateforme de la Fondation Serigne Gueye a consisté à partir des besoins réels de la fondation et de ses différents acteurs. Les processus liés aux demandes d'aide, aux bénéficiaires, aux dons, à la Zakat et aux activités sociales ont d'abord été analysés afin d'identifier les informations à centraliser et les tâches à simplifier. La plateforme a ensuite été conçue de manière modulaire, avec une interface adaptée aux différents profils d'utilisateurs et un développement progressif des fonctionnalités prioritaires.",
      uxThinking: [
        "La réflexion UX et produit a été pensée autour de deux expériences distinctes : un site destiné aux demandeurs et bénéficiaires, et un back-office dédié aux administrateurs de la fondation. Le site public permet aux demandeurs d'effectuer leurs démarches et de suivre leurs demandes simplement, tandis que le back-office centralise la gestion des demandes, bénéficiaires, dons, Zakat et activités sociales. Cette séparation permet d'adapter chaque interface aux besoins de son utilisateur et de rendre les parcours plus simples, clairs et efficaces.",
      ],
      design: [
        "Le design de la plateforme de la Fondation Serigne Gueye a été pensé pour offrir une expérience moderne, sobre et accessible. L'interface privilégie une navigation claire, une hiérarchie visuelle cohérente et des tableaux de bord permettant de comprendre rapidement les activités et les données de la fondation. Les différents modules ont été organisés de façon intuitive afin que chaque profil puisse accéder facilement aux fonctionnalités qui lui sont destinées. L'objectif était de créer un outil professionnel, tout en conservant une interface simple et humaine, adaptée à la gestion d'actions sociales.",
      ],
      development: [
        "Frontend en React js et TypeScript, backend en Laravel, connecté à une base MySQL centralisant bénéficiaires, activités et ressources.",
      ],
      result:
        "Le développement de la plateforme a permis à la Fondation Serigne Gueye de disposer d'un espace centralisé pour organiser ses activités et gérer ses différentes opérations. Elle facilite le suivi des bénéficiaires, des demandes, des dons et des actions sociales, tout en offrant une meilleure visibilité sur les informations de la fondation. Le projet constitue également une base évolutive pour accompagner la digitalisation progressive de ses processus.",
    },
  },
  {
    slug: "projet-experimental",
    name: "[Projet expérimental]",
    category: "Prototype / concept",
    description:
      "Un espace d'exploration libre pour tester une idée d'interface ou un concept produit en dehors de toute contrainte client.",
    year: "2024",
    tech: ["Next.js", "TypeScript"],
    size: "md",
    visual: "experimental",
    isCaseStudy: false,
  },
];

export const featuredProjects = projects;
