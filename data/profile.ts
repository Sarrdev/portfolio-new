// Toutes les informations personnelles du portfolio sont centralisées ici.
// Remplacez les valeurs entre crochets par vos propres informations.

export const profile = {
  name: "Mamadou Sarr",
  initials: "Mamadou Sarr",
  role: "Développeur Full Stack",
  location: "Dakar, Sénégal",
  availability: "Disponible pour projets d'applications web",
  status: "Disponible pour de nouveaux projets à partir de maintenant",
  experienceYears: "2",
  focus: "Frontend / Backend / Full Stack / Produit",
 

  stack: ["React","Next.js", "TypeScript", "Laravel", "Tailwind CSS"],

  resume: {
    url: "/cv/CV_Mamadou_Sarr.pdf",
    filename: "CV_Mamadou_Sarr.pdf",
  },

  hero: {
    label: "DISPONIBLE POUR PROJETS SÉLECTIONNÉS",
    title: "Je conçois et développe des produits web utiles, rapides et bien pensés.",
    description:
      "Développeur Full Stack passionné par la conception d'interfaces modernes et la création d'applications web capables de résoudre de vrais problèmes métier.",
    scrollLabel: "FAITES DÉFILER",
  },

  about: {
    eyebrow: "À propos",
    title: "Un développeur qui pense produit.",
    paragraphs: [
      "Je suis développeur full stack et je conçois des solutions SaaS pour répondre à des problèmes concrets du quotidien. J'aime transformer un besoin réel en produit simple, utile et accessible. C'est cette volonté de créer des outils qui ont un impact concret qui m'a poussé à choisir le développement logiciel comme métier.",
      "À l'origine, j'étais étudiant en commerce international, mais ma passion pour le développement web m'a progressivement poussé à changer de voie. Mon passage à l'Institut Polytechnique de Dakar Thomas Sankara a été une étape importante de mon parcours. J'y ai notamment travaillé sur un projet de système de préinscription en ligne pour l'école, une expérience marquante qui m'a permis de mettre mes compétences en pratique et de faire partie des lauréats du projet.",
      "J'aborde chaque projet en cherchant d'abord à comprendre le problème avant de penser à la solution technique. J'accorde une grande importance à la simplicité, à la clarté et à l'utilité : une bonne application doit résoudre un vrai besoin, être agréable à utiliser et rester facile à faire évoluer. Je privilégie également la rigueur dans le développement et le souci du détail, car ce sont souvent les petits choix qui font la différence dans l'expérience finale.",
    ],
  },

  socials: {
    email: "sarrmamadou658@gmail.com",
    linkedin: "https://www.linkedin.com/in/mamadou-sarr-713b73286/",
    github: "https://github.com/Sarrdev?tab=repositories",
    whatsapp: "+221 78 454 55 95",
  },

  outsideCode: {
    eyebrow: "En dehors du code",
    title: "Ce qui nourrit le travail, en dehors de l'écran.",
    paragraphs: [
      "Je m'intéresse particulièrement à la technologie, à la conception de produits numériques et à tout ce qui permet de transformer une idée en solution concrète. J'aime aussi découvrir de nouvelles façons de concevoir des interfaces et d'améliorer l'expérience utilisateur.",
      "Je travaille en essayant de rester organisé et concentré sur l'objectif principal du projet. Je commence par comprendre le besoin, je découpe le problème en étapes et j'avance progressivement, en testant et en améliorant au fur et à mesure. Cette méthode m'aide à garder un développement rigoureux tout en restant flexible face aux réalités du projet.",
      "Ce qui m'inspire surtout, ce sont les produits numériques qui réussissent à rendre une tâche complexe simple et naturelle. Je porte une attention particulière aux interfaces bien pensées, où chaque élément a une fonction claire et où le design accompagne réellement l'utilisateur plutôt que de simplement chercher à être esthétique",
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "Un problème qui mérite d'être résolu ?",
    subtitle: "Construisons quelque chose d'utile.",
    description:
      "Toujours ouvert à discuter d'un projet, d'une idée en construction, ou simplement d'un problème produit intéressant à résoudre.",
  },
} as const;
