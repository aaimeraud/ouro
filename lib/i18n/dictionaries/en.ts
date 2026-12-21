import { projectTags, projectTypes } from "@/lib/types/projects.types";

/**
 * Source dictionary (default locale). Every other dictionary is typed as
 * `Dictionary`, so TypeScript reports any key missing from a translation.
 * Project and social keys mirror the slugs/labels used in lib/data.
 */
export const en = {
  meta: {
    title: "aaimeraud",
    description:
      "Daniel Fortuné (aaimeraud), junior full-stack developer in Paris, looking for an apprenticeship. I make websites with Next.js, React & WordPress and keep learning every day.",
  },
  language: {
    label: "Change language",
    en: "English",
    fr: "Français",
  },
  profile: {
    portraitAlt: "A photo of",
    portraitTooltip: "Don't get too distracted now",
    nameTooltip: "But you can call me",
    description: "Looking for an apprenticeship in software development",
    jobTitle: "Junior Full-Stack Developer",
    openTo: "Looking for an apprenticeship",
  },
  theme: {
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
  activity: {
    title: "Activity",
    contributions: "contributions this year",
    less: "Less",
    more: "More",
    cell: {
      zero: "No contributions on {date}",
      one: "1 contribution on {date}",
      many: "{count} contributions on {date}",
    },
    sample: "sample data",
    lastWeeks: "last {weeks} weeks",
  },
  about: {
    highlight: "Constantly growing.",
    sectionTitle: "About",
    intro:
      "I make websites. I'm learning to make useful and meaningful software, and I'm trying to get better at it every day.",
    currently: "I'm a",
    role: "junior full-stack developer in Paris,",
    jobTooltip: "former apprentice at",
    company: "a Parisian communication agency",
    stack: "mostly working with WordPress and Next.js, and looking for an apprenticeship.",
    learning: "Also learning Python.",
    nowBefore: "Curious about what I'm up to right now? See my",
    nowLink: "/now page",
  },
  ai: {
    groupLabel: "AI related button group",
    resume: "My resume",
    resumeShort: "CV",
    askButton: "Ask ChatGPT about me",
    askShort: "ChatGPT",
    askTooltipTitle: "Looking to hire ?",
    askTooltipBody: "Let AI tell you my strengths & weaknesses ^^",
  },
  socials: {
    twitter: "I'll never call it X sorry",
    linkedin: "Ughh who likes this one ?",
    email: "Wanna hire ? ^^",
    github: "I'm getting shy... let me tidy up a bit",
  },
  projects: {
    title: "Projects",
    moreTooltip: "There's more on the way !",
    actions: {
      viewSite: "Visit the site",
      viewRepo: "See the repo",
      close: "Close",
    },
    sheet: {
      counter: "Project",
      previous: "Previous",
      upNext: "Up next",
      note: "Side note",
      type: "Type",
      year: "Year",
      stack: "Stack",
      domains: "Domains",
      links: "Links",
    },
    kind: {
      [projectTypes.website]: "This one's a website",
      [projectTypes.design]: "This one's a design project",
      [projectTypes.cli]: "This one's a CLI tool",
      [projectTypes.game]: "This one's a game",
      [projectTypes.app]: "This one's a desktop application",
      [projectTypes.collection]: "This one's a collection",
    },
    tags: {
      [projectTags.uiUx]: "UI/UX Design",
      [projectTags.next]: "Next.js",
      [projectTags.react]: "React",
      [projectTags.tailwind]: "Tailwind CSS",
      [projectTags.php]: "PHP",
      [projectTags.content]: "Content Management",
      [projectTags.openSource]: "Open-Source",
      [projectTags.contribution]: "Contribution",
      [projectTags.wip]: "Work in Progress",
      [projectTags.agentic]: "Agentic Coding",
      [projectTags.tauri]: "Tauri",
      [projectTags.rust]: "Rust",
      [projectTags.githubActions]: "GitHub Actions",
      [projectTags.go]: "Go",
    },
    items: {
      gua: {
        description: "A CLI tool that shows the recent activity of a GitHub user",
        tooltip:
          "I'm learning Go with this one, and I'm writing every line myself, no AI allowed !",
      },
      skills: {
        description:
          "A collection of AI agent skills, grouped by theme, each use case an installable plugin",
        tooltip: "Still a work in progress, I'm adding plugins as I go",
      },
      spacejo: {
        description: "A Skyjo clone for my friends and I",
        tooltip:
          "I had to make a full web app with AI at school so I made this ! They were all so happy haha !",
      },
      ouro: {
        description: "This very website ^^",
        tooltip:
          "I've finally made this fourth redesign in almost a day after a long time of procrastination...",
      },
      aimerss: {
        description: "A selection of RSS feeds I like",
        tooltip: "One-shotted this one, I have to work on the UI I know lol...",
      },
      aarshi: {
        description:
          "A CLI that scaffolds a Next.js app and simplifies my developer experience",
        tooltip:
          "I paid for a month of OpenCode API access, so I had a bit of fun making this haha",
      },
    },
  },
  recommendations: {
    title: "Recommendations",
    role: "Founder of ComKani",
    // English translation of the French quote in lib/data/recommendations.data.ts
    quote: [
      "I was delighted to welcome Daniel to the ComKani agency as a web developer.",
      "Throughout our collaboration, Daniel showed strong technical skills, real intellectual curiosity, and a constant willingness to learn and improve.",
      "He took part in several web development projects in a demanding technical environment that required rigor, adaptability, and autonomy. I particularly appreciated his ability to get to grips with new tools, look for solutions, and take on the technical challenges entrusted to him.",
      "Beyond his technical skills, Daniel is respectful, committed, and pleasant to work with, and I truly enjoyed working with him.",
      "I am convinced that he has great qualities to pursue his professional development and become an excellent developer.",
      "I recommend Daniel with pleasure to any company looking to hire a promising, curious, motivated profile eager to grow its skills.",
      "I wish him every success and a great deal of achievement in the rest of his career!",
    ],
  },
  nowPage: {
    meta: {
      title: "Now · aaimeraud",
      description:
        "What Daniel Fortuné (aaimeraud) is doing right now: where he works, what he's learning and the projects he's building.",
    },
    title: "Now",
    subtitle: "What I'm up to at the moment",
    back: "Back home",
    lastUpdated: "Last updated",
    basedIn: "Based in",
    at: "at",
    since: "since",
    sections: {
      work: "Work",
      learning: "Learning",
      projects: "Building",
    },
    aboutBefore: "This is a now page, an idea from",
    aboutAfter: ". If you have a site, you should make one too.",
  },
  cvPage: {
    meta: {
      title: "Resume · aaimeraud",
      description:
        "Resume of Daniel Fortuné (aaimeraud), junior full-stack developer in Paris: skills, experience, education and projects.",
    },
    back: "Back home",
    download: "Download as PDF",
    sections: {
      profile: "Profile",
      skills: "Technical skills",
      experience: "Experience",
      education: "Education",
      projects: "Projects",
    },
  },
  footer: {
    nohelloBefore: "Please read this before contacting me:",
    nohelloAfter:
      ". I may not respond to your message, please don't take it personally.",
    commitLabel: "Last commit",
    commitTitle: "See the latest commit on main",
    localTime: "Paris",
  },
};

export type Dictionary = typeof en;
