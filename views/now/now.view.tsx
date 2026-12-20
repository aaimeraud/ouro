import PageShell, { Row } from "@/components/custom/PageShell";
import {
  MaybeLink,
  SubpageNav,
  SubpageSection,
  subpageStyles as styles,
} from "@/components/custom/Subpage";
import { aaimeraud } from "@/lib/data/aaimeraud.data";
import { now } from "@/lib/data/now.data";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import Footer from "@/views/homepage/sections/footer.section";
import { cn } from "@sglara/cn";

type NowProps = {
  locale: Locale;
};

/** Turns "2026-11-04" into a date written the way each locale reads it. */
const formatDate = (date: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));

export default function NowPage({ locale }: NowProps) {
  const t = getDictionary(locale).nowPage;
  const projectUrl = (slug?: string) => {
    const project = aaimeraud.projects.find((p) => p.slug === slug);
    return project?.website?.url ?? project?.repo?.url;
  };

  return (
    <PageShell>
      <Row>
        <SubpageNav locale={locale} path="/now" backLabel={t.back} />
        <header className="flex flex-col gap-2 pb-10">
          <h1 className={styles.h1}>{t.title}</h1>
          <span className={styles.subtitle}>{t.subtitle}</span>
          <p className={cn(styles.meta, "mt-2")}>
            {t.lastUpdated}{" "}
            <time dateTime={now.lastUpdated}>
              {formatDate(now.lastUpdated, locale)}
            </time>
            {" · "}
            {t.basedIn} {now.location[locale]}
          </p>
        </header>
      </Row>

      <SubpageSection title={t.sections.work}>
        {now.work.map((job) => (
          <li key={job.role.en} className={styles.item}>
            <p>
              <span className="font-medium">{job.role[locale]}</span>{" "}
              <MaybeLink url={job.url}>{job.place[locale]}</MaybeLink>
              {job.since ? (
                <span className={styles.note}>
                  {" "}
                  ({t.since} {job.since})
                </span>
              ) : null}
            </p>
            {job.note ? (
              <p className={cn(styles.note, "text-sm")}>{job.note[locale]}</p>
            ) : null}
          </li>
        ))}
      </SubpageSection>

      <SubpageSection title={t.sections.learning}>
        {now.learning.map((item) => (
          <li
            key={item.topic}
            className={cn(
              styles.item,
              "flex-row flex-wrap items-baseline gap-x-3",
            )}
          >
            <span className="text-brand font-medium">{item.topic}</span>
            {item.note ? (
              <span className={cn(styles.note, "text-sm")}>
                {item.note[locale]}
              </span>
            ) : null}
          </li>
        ))}
      </SubpageSection>

      <SubpageSection title={t.sections.projects}>
        {now.projects.map((project) => (
          <li
            key={project.name}
            className={cn(
              styles.item,
              "sm:flex-row sm:items-baseline sm:gap-3",
            )}
          >
            <MaybeLink url={project.url ?? projectUrl(project.slug)}>
              {project.name}
            </MaybeLink>
            <span className={cn(styles.note, "text-sm")}>
              {project.note[locale]}
            </span>
          </li>
        ))}
      </SubpageSection>

      <Row>
        <p className="rule-top text-ink-muted py-8 text-sm leading-relaxed">
          {t.aboutBefore}{" "}
          <a
            href="https://nownownow.com/about"
            className="decoration-ink-muted/40 hover:text-brand underline underline-offset-2 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Derek Sivers
          </a>
          {t.aboutAfter}
        </p>
      </Row>

      <Row>
        <Footer locale={locale} />
      </Row>
    </PageShell>
  );
}
