import type { Localized } from "../i18n/config";
import { cv } from "./cv.data";

type FaqItem = {
  question: Localized;
  /** Plain text. Write a link as [text](url) */
  answer: Localized;
};

const email = `[${cv.email}](mailto:${cv.email})`;

/**
 * Every text of the homepage chat, told by aaimebot, who talks about Daniel in
 * the third person.
 *
 * To add a question, add an object to `items`: the chat picks it up on its own.
 * Order matters: the first questions open the chat, and after an answer the
 * chat suggests the ones that come next in the list.
 */
export const faq = {
  /** Who answers */
  bot: "aaimebot",
  title: { en: "Questions", fr: "Questions" },
  reset: { en: "Start over", fr: "Recommencer" },
  /** Read by screen readers before each of the visitor's messages */
  you: { en: "You", fr: "Toi" },
  greeting: {
    en: "Hi, I'm aaimebot. Ask me a question about Daniel.",
    fr: "Salut, moi c'est aaimebot. Pose-moi une question sur Daniel.",
  },
  /** Replaces the suggestions once every question has been asked */
  done: {
    en: `That's all I know. For the rest, write to Daniel: ${email}`,
    fr: `Tu as fait le tour. Pour le reste, écris à Daniel : ${email}`,
  },

  items: [
    {
      question: {
        en: "What is Daniel looking for?",
        fr: "Daniel cherche quoi en ce moment ?",
      },
      answer: {
        en: "An apprenticeship in full-stack development, in Paris or the Île-de-France region. The rhythm: 3 weeks at the company, 1 week at school. He's available immediately.",
        fr: "Une alternance en développement full-stack, à Paris ou en Île-de-France. Le rythme : 3 semaines en entreprise, 1 semaine à l'école. Il est disponible immédiatement.",
      },
    },
    {
      question: {
        en: "Has he worked at a company before?",
        fr: "Il a déjà travaillé en entreprise ?",
      },
      answer: {
        en: "Yes, at ComKani in Paris, from April to November 2026: an internship, then an apprenticeship. He rebuilt an architecture firm's WordPress site, built a taxi company's site with Next.js and PayloadCMS, and worked on a SaaS MVP with Supabase.",
        fr: "Oui, chez ComKani à Paris, d'avril à novembre 2026 : un stage, puis une alternance. Il a refait le site WordPress d'un cabinet d'architecture, créé celui d'une société de taxi avec Next.js et PayloadCMS, et travaillé sur le MVP d'un SaaS avec Supabase.",
      },
    },
    {
      question: {
        en: "What does he code with?",
        fr: "Il code avec quoi ?",
      },
      answer: {
        en: "Mostly TypeScript, React and Next.js, with Tailwind CSS. For data, PostgreSQL and Supabase. For CMSs, WordPress and PayloadCMS. He also knows some PHP, Java and C++.",
        fr: "Surtout TypeScript, React et Next.js, avec Tailwind CSS. Côté données, PostgreSQL et Supabase. Côté CMS, WordPress et PayloadCMS. Il a aussi des notions de PHP, Java et C++.",
      },
    },
    {
      question: {
        en: "What is he learning right now?",
        fr: "Il apprend quoi en ce moment ?",
      },
      answer: {
        en: "Rust and Go, to understand how things work under the hood. He's also following CS50, Harvard's introduction to computer science, and learning SQL and Python.",
        fr: "Rust et Go, pour comprendre ce qui se passe sous le capot. Il suit aussi CS50, le cours d'introduction à l'informatique de Harvard, et apprend SQL et Python.",
      },
    },
    {
      question: {
        en: "How do I contact him?",
        fr: "Comment je le contacte ?",
      },
      answer: {
        en: `By email: ${email}. Get straight to the point in your first message, no need to wait for a reply to a plain "hello" (see [nohello.net](https://nohello.net)).`,
        fr: `Par email : ${email}. Va droit au but dès le premier message, sans attendre une réponse à un simple « bonjour » (voir [nohello.net](https://nohello.net)).`,
      },
    },
  ] satisfies FaqItem[],
};
