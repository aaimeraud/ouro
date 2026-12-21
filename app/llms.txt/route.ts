import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Bump when the content below changes, so AI tools can tell how fresh it is.
const LAST_UPDATED = "2026-12-21";

export function GET() {
  const body = `# Daniel Fortuné

> Bachelor 3 student and former full-stack apprentice based in Paris, aiming for backend / software engineering. Looking for an apprenticeship (alternance) in Paris and Île-de-France, as a backend or frontend developer.

I mostly work with TypeScript, React and Next.js, and I am learning Rust by building real projects: aarshi, a CLI that scaffolds multilingual Next.js sites. I speak French and English fluently.

Last updated: ${LAST_UPDATED}

Skills: TypeScript, React, Next.js, TailwindCSS, PostgreSQL, Supabase, Git/GitHub, Bash/Linux. CMS: WordPress, PayloadCMS. Design: Figma, Penpot, Affinity, Illustrator.

## About
- [Home (Markdown)](${SITE_URL}/home.txt): presentation, skills and what I am looking for
- [Resume (Markdown)](${SITE_URL}/resume.txt): education, experience and project list
- [Resume](${SITE_URL}/cv): resume as a web page (also in French at /fr/cv)
- [Now](${SITE_URL}/now): what I am working on, learning and building at the moment

## Recommendation

> “I was delighted to welcome Daniel to the ComKani agency as a web developer.
>
> Throughout our collaboration, Daniel showed strong technical skills, real intellectual curiosity and a constant desire to learn and grow.
>
> He took part in several web development projects in a demanding technical environment that required rigor, adaptability, and autonomy. I particularly appreciated his ability to get to grips with new tools, look for solutions, and take on the technical challenges entrusted to him.
>
> Beyond his technical skills, Daniel is a respectful, dedicated and pleasant person with whom I enjoyed working.
>
> I am convinced that he has great qualities to pursue his professional development and become an excellent developer.
>
> I recommend Daniel with pleasure to any company looking to hire a promising, curious, motivated profile eager to grow its skills.
>
> I wish him every success and a great deal of achievement in the rest of his career!”

From [Kani Diarra, founder of ComKani](https://www.linkedin.com/in/danielfortun%C3%A9/details/recommendations/?detailScreenTabIndex=0).

## Projects
- [gua](https://github.com/aaimeraud/gua): work-in-progress Go CLI that shows the recent public activity of a GitHub user, written by hand without AI assistance to learn Go
- [skills](https://github.com/aaimeraud/skills): work-in-progress collection of AI agent skills (Claude Code and others), one installable plugin per use case, with automated releases
- [SpaceJo](https://spacejo.aaimeraud.me): online Skyjo clone made for friends, a full web app built with React and Rust
- [Aarshi](https://aarshi.aaimeraud.me): Rust CLI that scaffolds a multilingual Next.js App Router site, then adds pages, languages and sections without copying files by hand
- [ouro](https://github.com/aaimeraud/ouro): source code of this site (Next.js, App Router, i18n)
- [AimeRSS](https://feed.fortunedaniel.com): a curated selection of RSS feeds I like, built with Next.js and TailwindCSS

## Links
- [GitHub](https://github.com/aaimeraud)

## Optional
- [Sitemap](${SITE_URL}/sitemap.xml): full list of pages
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
