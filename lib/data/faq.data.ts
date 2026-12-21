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
  title: { en: "About Me", fr: "À propos" },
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
        en: "What is Daniel looking for right now?",
        fr: "Qu'est-ce que Daniel cherche en ce moment ?",
      },
      answer: {
        en: "An apprenticeship in front-end, back-end or full-stack development, in Paris or the Île-de-France region. The rhythm: 3 weeks at the company, 1 week at school. Available right away.",
        fr: "Une alternance en développement front-end, back-end ou full-stack, à Paris ou en Île-de-France. Le rythme : 3 semaines en entreprise, 1 semaine à l'école. Disponible tout de suite.",
      },
    },
    {
      question: {
        en: "Has Daniel already worked at a company?",
        fr: "Est-ce que Daniel a déjà travaillé en entreprise ?",
      },
      answer: {
        en: "Yes, at ComKani in Paris, from April to November 2026: first an internship, then an apprenticeship. On the program: rebuilding an architecture firm's WordPress site, creating a taxi company's site with Next.js and PayloadCMS, and working on a SaaS MVP with Next.js and Supabase.",
        fr: "Oui, chez ComKani, à Paris, d'avril à novembre 2026 : d'abord un stage, puis une alternance. Au programme : refaire le site WordPress d'un cabinet d'architecture, créer celui d'une société de taxi avec Next.js et PayloadCMS, et travailler sur le MVP d'un SaaS avec Next.js et Supabase.",
      },
    },
    {
      question: {
        en: "What does Daniel code with?",
        fr: "Avec quoi Daniel code ?",
      },
      answer: {
        en: "Mostly TypeScript, React and Next.js, with Tailwind CSS. For data: PostgreSQL and Supabase. For websites you manage yourself: WordPress and PayloadCMS. And some knowledge of PHP, Java and C++. Right now, Daniel is learning Go by building [gua](https://github.com/aaimeraud/gua).",
        fr: "Surtout TypeScript, React et Next.js, avec Tailwind CSS. Pour les données : PostgreSQL et Supabase. Pour les sites à gérer soi-même : WordPress et PayloadCMS. Et quelques notions de PHP, Java et C++. En ce moment, Daniel apprend Go en construisant [gua](https://github.com/aaimeraud/gua).",
      },
    },
    {
      question: {
        en: "Which project should I look at first?",
        fr: "Quel projet regarder en premier ?",
      },
      answer: {
        en: "[spacejo](https://github.com/aaimeraud/spacejo), to see what developing with AI can do. And [gua](https://github.com/aaimeraud/gua), to practise and get familiar with the language by developing without AI.",
        fr: "[spacejo](https://github.com/aaimeraud/spacejo), pour voir ce que le développement avec l'IA peut donner. Et [gua](https://github.com/aaimeraud/gua), pour s'entraîner et se familiariser avec le langage en développant sans IA.",
      },
    },
    {
      question: {
        en: "Does Daniel code with AI?",
        fr: "Est-ce que Daniel code avec l'IA ?",
      },
      answer: {
        en: "Yes, he adapts to his time: he is learning to prototype and design programs and apps with AI. But he does not plan to rely on it entirely — understanding what he is doing matters to him.",
        fr: "Oui, il s'adapte à son temps : il apprend à prototyper et à concevoir des programmes et des applications avec l'IA. Mais il ne compte pas s'y reposer entièrement — comprendre ce qu'il fait compte pour lui.",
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
    {
      question: {
        en: "What do employers say about Daniel?",
        fr: "Que disent les employeurs de Daniel ?",
      },
      answer: {
        en: "Kani Diarra, founder of ComKani, in a [recommendation](https://www.linkedin.com/in/danielfortun%C3%A9/details/recommendations/?detailScreenTabIndex=0): “Daniel showed strong technical skills, real intellectual curiosity and a constant desire to learn and grow.” “Daniel is a respectful, dedicated and pleasant person with whom I enjoyed working.”",
        fr: "Kani Diarra, fondatrice de ComKani, dans une [recommandation](https://www.linkedin.com/in/danielfortun%C3%A9/details/recommendations/?detailScreenTabIndex=0) : « Daniel a su démontrer de solides compétences techniques, une réelle curiosité intellectuelle et une volonté constante d’apprendre et de progresser. » « Daniel est une personne respectueuse, investie et agréable avec laquelle j’ai pris plaisir à travailler. »",
      },
    },
  ] satisfies FaqItem[],
};
