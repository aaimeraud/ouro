import { recommendation } from "@/lib/data/recommendations.data";
import { projectTags, projectTypes } from "@/lib/types/projects.types";
import type { Dictionary } from "./en";

/** French translation. Typed as `Dictionary`, so it must mirror en.ts exactly. */
export const fr: Dictionary = {
  meta: {
    title: "aaimeraud",
    description:
      "Daniel Fortuné (aaimeraud), développeur full-stack junior à Paris, en recherche d'une alternance. Je crée des sites avec Next.js, React et WordPress, et j'apprends chaque jour.",
  },
  language: {
    label: "Changer de langue",
    en: "English",
    fr: "Français",
  },
  profile: {
    portraitAlt: "Une photo de",
    portraitTooltip: "Ne te laisse pas trop distraire",
    nameTooltip: "Mais tu peux m'appeler",
    description: "En recherche d'une alternance en développement logiciel",
    jobTitle: "Développeur full-stack junior",
    openTo: "En recherche d'alternance",
  },
  theme: {
    toLight: "Passer en mode clair",
    toDark: "Passer en mode sombre",
  },
  activity: {
    title: "Activité",
    contributions: "contributions en un an",
    less: "Moins",
    more: "Plus",
    cell: {
      zero: "Aucune contribution le {date}",
      one: "1 contribution le {date}",
      many: "{count} contributions le {date}",
    },
    sample: "données d'exemple",
    lastWeeks: "{weeks} dernières semaines",
  },
  about: {
    highlight: "En constante évolution.",
    sectionTitle: "À propos",
    intro:
      "Je fais des sites web. J'apprends à créer des logiciels utiles et qui ont du sens, et j'essaie de m'améliorer chaque jour.",
    currently: "Je suis",
    role: "développeur full-stack junior à Paris,",
    jobTooltip: "ancien alternant chez",
    company: "une agence de communication parisienne",
    stack: "je travaille surtout avec WordPress et Next.js, et je recherche une alternance.",
    learning: "J'apprends aussi Python.",
    nowBefore: "Curieux de savoir ce que je fais en ce moment ? Va voir ma",
    nowLink: "page /now",
  },
  ai: {
    groupLabel: "Boutons liés à l'IA",
    resume: "Mon CV",
    resumeShort: "CV",
    askButton: "En savoir plus avec ChatGPT",
    askShort: "ChatGPT",
    askTooltipTitle: "Tu cherches à recruter ?",
    askTooltipBody: "Laisse l'IA te donner mes forces et faiblesses ^^",
  },
  socials: {
    twitter: "Je ne l'appellerais jamais X désolé",
    linkedin: "Euh, qui aime ce truc ?",
    email: "Tu veux m'embaucher ? ^^",
    github: "Je suis timide... laisse-moi ranger un peu",
  },
  projects: {
    title: "Projets",
    moreTooltip: "Il y en a d'autres en route !",
    actions: {
      viewSite: "Voir le site",
      viewRepo: "Voir le repo GitHub",
      close: "Fermer",
    },
    sheet: {
      counter: "Projet",
      previous: "Précédent",
      upNext: "Ensuite",
      note: "En aparté",
      type: "Type",
      year: "Année",
      stack: "Stack",
      domains: "Domaines",
      links: "Liens",
    },
    kind: {
      [projectTypes.website]: "Un site web",
      [projectTypes.design]: "Un projet de design",
      [projectTypes.cli]: "Un outil en ligne de commandes",
      [projectTypes.game]: "Un jeu",
      [projectTypes.app]: "Une application",
      [projectTypes.collection]: "Une collection",
    },
    tags: {
      [projectTags.uiUx]: "Design UI/UX",
      [projectTags.next]: "Next.js",
      [projectTags.react]: "React",
      [projectTags.tailwind]: "Tailwind CSS",
      [projectTags.php]: "PHP",
      [projectTags.content]: "Gestion de contenu",
      [projectTags.openSource]: "Open-Source",
      [projectTags.contribution]: "Contribution",
      [projectTags.wip]: "En cours",
      [projectTags.agentic]: "Coding Agentique",
      [projectTags.rust]: "Rust",
      [projectTags.tauri]: "Tauri",
      [projectTags.githubActions]: "GitHub Actions",
      [projectTags.go]: "Go",
    },
    items: {
      gua: {
        description:
          "Un outil en ligne de commandes qui affiche l'activité récente d'un utilisateur GitHub",
        tooltip:
          "J'apprends Go avec ce projet, et j'écris chaque ligne moi-même, sans IA !",
      },
      skills: {
        description:
          "Une collection de skills pour agents IA, classés par thème, chaque cas d'usage étant un plugin installable",
        tooltip: "Toujours en cours, j'ajoute des plugins au fur et à mesure",
      },
      spacejo: {
        description: "Un Skyjo en ligne pour mes amis",
        tooltip:
          "Je devais faire un site complet (db, frontend...) avec des agents IA.",
      },
      ouro: {
        description: "Ce site, tout simplement ^^",
        tooltip:
          "J'ai enfin fait ce quatrième redesign en presque une journée, après une longue période de procrastination...",
      },
      aimerss: {
        description: "Une sélection de flux RSS que j'aime",
        tooltip:
          "Celui-ci je l'ai fait en une soirée d'illumination, il faut que je travaille l'UI et j'ai plein d'idées de fonctionnalités à ajouter",
      },
      aarshi: {
        description:
          "Une CLI qui génère le squelette d'une app Next.js et simplifie mon expérience développeur",
        tooltip:
          "J'ai payé un mois d'API OpenCode, donc je me suis fait plaisir en la créant haha",
      },
    },
  },
  recommendations: {
    title: "Recommandations",
    role: "Fondatrice de ComKani",
    quote: recommendation.quoteFr,
  },
  nowPage: {
    meta: {
      title: "Now · aaimeraud",
      description:
        "Ce que fait Daniel Fortuné (aaimeraud) en ce moment : où il travaille, ce qu'il apprend et les projets sur lesquels il bosse.",
    },
    title: "Now",
    subtitle: "Ce que je fais en ce moment",
    back: "Retour à l'accueil",
    lastUpdated: "Mis à jour le",
    basedIn: "Basé à",
    at: "chez",
    since: "depuis",
    sections: {
      work: "Travail",
      learning: "Apprentissage",
      projects: "Projets en cours",
    },
    aboutBefore: "Ceci est une page now, une idée de",
    aboutAfter: ". Si tu as un site, tu devrais en faire une aussi.",
  },
  cvPage: {
    meta: {
      title: "CV · aaimeraud",
      description:
        "CV de Daniel Fortuné (aaimeraud), développeur full-stack junior à Paris : compétences, expérience, formation et projets.",
    },
    back: "Retour à l'accueil",
    download: "Télécharger en PDF",
    sections: {
      profile: "Profil",
      skills: "Compétences techniques",
      experience: "Expérience",
      education: "Formation",
      projects: "Projets",
    },
  },
  footer: {
    nohelloBefore: "S'il vous plaît lisez ceci avant de me contacter :",
    nohelloAfter:
      ". Je ne répondrai peut-être pas à ton message, ne le prends pas personnellement.",
    commitLabel: "Dernier commit",
    commitTitle: "Voir le dernier commit sur main",
    localTime: "Paris",
  },
};
