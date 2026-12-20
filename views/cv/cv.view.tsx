import ProjectList from "@/components/custom/home/ProjectList";
import PageShell, { Row } from "@/components/custom/PageShell";
import {
  SubpageNav,
  SubpageSection,
  subpageStyles as styles,
} from "@/components/custom/Subpage";
import { aaimeraud } from "@/lib/data/aaimeraud.data";
import { cv, type CvEntry } from "@/lib/data/cv.data";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { RESUME_PDF } from "@/lib/site";
import Footer from "@/views/homepage/sections/footer.section";
import { quietActionStyles } from "@/views/homepage/sections/about-actions/styles";
import { cn } from "@sglara/cn";
import { ArrowUpRight, FileDown } from "lucide-react";

type CvProps = {
  locale: Locale;
};

/** A job or a degree: title and dates, then the place, then the bullet points. */
const Entry = ({ entry, locale }: { entry: CvEntry; locale: Locale }) => (
  <li className={styles.item}>
    {/* Title then dates, always stacked: the column is too narrow to share a line */}
    <div className="flex flex-col gap-0.5">
      <h3 className="text-brand font-medium">{entry.title[locale]}</h3>
      {entry.period ? (
        <span className={cn(styles.meta, "shrink-0")}>
          {entry.period[locale]}
        </span>
      ) : null}
    </div>
    <p className={cn(styles.note, "text-sm")}>
      <span className="text-ink font-medium">{entry.org}</span>,{" "}
      {entry.place[locale]}
    </p>
    {entry.points ? (
      <ul className="mt-1 flex flex-col gap-1">
        {entry.points.map((point) => (
          <li
            key={point.en}
            className={cn(
              styles.note,
              // A small accent block, like a heatmap cell, centred on the first line.
              // print-color-adjust keeps it coloured when the CV is printed.
              "before:bg-heat flex gap-2.5 text-sm before:mt-[0.6em] before:size-1.5 before:shrink-0 before:rounded-[1.5px] before:content-[''] print:[print-color-adjust:exact]",
            )}
          >
            {point[locale]}
          </li>
        ))}
      </ul>
    ) : null}
  </li>
);

export default function CvPage({ locale }: CvProps) {
  const t = getDictionary(locale).cvPage;

  const homeProjects = cv.projects.flatMap((project) =>
    aaimeraud.projects.filter((p) => p.slug === project.slug),
  );
  const overrides = Object.fromEntries(
    cv.projects.map((project) => [
      project.slug,
      {
        description: project.description[locale],
        year: project.date?.[locale],
      },
    ]),
  );

  return (
    <PageShell>
      <Row>
        <SubpageNav locale={locale} path="/cv" backLabel={t.back}>
          <a
            href={RESUME_PDF}
            className={cn(quietActionStyles, "inline-flex items-center border")}
          >
            <FileDown className="size-4" aria-hidden />
            {t.download}
          </a>
        </SubpageNav>

        <header className="flex flex-col gap-2 pb-10">
          <h1 className={styles.h1}>{cv.name}</h1>
          <span className={styles.subtitle}>
            {cv.headline[locale]} · {cv.location[locale]}
          </span>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs">
            <li>
              <a
                href={`mailto:${cv.email}`}
                className="text-ink-muted hover:text-brand transition-colors"
              >
                {cv.email}
              </a>
            </li>
            {cv.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-muted hover:text-brand inline-flex items-center gap-0.5 transition-colors"
                >
                  {link.label}
                  <ArrowUpRight className="size-3 opacity-50" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </header>
      </Row>

      <SubpageSection title={t.sections.profile} list={false}>
        {/* One short paragraph per idea, with air between them */}
        <div className="text-ink flex flex-col gap-3 text-[15px] leading-relaxed">
          {cv.profile[locale].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </SubpageSection>

      <SubpageSection title={t.sections.skills} list={false}>
        <dl className="grid gap-x-6 gap-y-2 text-[15px] md:grid-cols-[max-content_1fr]">
          {cv.skills.map((skill) => (
            <div key={skill.label.en} className="contents">
              <dt className="text-ink font-medium">{skill.label[locale]}</dt>
              <dd className={cn(styles.note, "mb-2 text-sm md:mb-0")}>
                {skill.items[locale]}
              </dd>
            </div>
          ))}
        </dl>
      </SubpageSection>

      <SubpageSection title={t.sections.experience}>
        {cv.experience.map((entry) => (
          <Entry key={entry.title.en} entry={entry} locale={locale} />
        ))}
      </SubpageSection>

      <SubpageSection title={t.sections.education}>
        {cv.education.map((entry) => (
          <Entry key={entry.title.en} entry={entry} locale={locale} />
        ))}
      </SubpageSection>

      <SubpageSection title={t.sections.projects} list={false}>
        <ProjectList
          projects={homeProjects}
          locale={locale}
          overrides={overrides}
        />
      </SubpageSection>

      <Row>
        <Footer locale={locale} />
      </Row>
    </PageShell>
  );
}
