import ActionButton from "@/components/custom/ActionButton";
import CvCollapsibleRow from "@/components/custom/cv/CvCollapsibleRow";
import CvEntryItem from "@/components/custom/cv/CvEntryItem";
import SkillTags from "@/components/custom/cv/SkillTags";
import ProjectList from "@/components/custom/home/ProjectList";
import PageShell from "@/components/custom/PageShell";
import {
  SubpageNav,
  SubpageSection,
  subpageStyles as styles,
} from "@/components/custom/Subpage";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { aaimeraud } from "@/lib/data/aaimeraud.data";
import { cv } from "@/lib/data/cv.data";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { RESUME_PDF } from "@/lib/site";
import Footer from "@/views/homepage/sections/footer.section";
import { cn } from "cn";
import { ArrowUpRight, FileDown } from "lucide-react";

type CvProps = {
  locale: Locale;
};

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
      <SubpageNav locale={locale} path="/cv" backLabel={t.back}>
        <Tooltip>
          <TooltipTrigger
            render={
              <ActionButton
                variant="icon"
                render={<a href={RESUME_PDF} />}
                aria-label={t.download}
              />
            }
          >
            <FileDown className="size-4" aria-hidden />
          </TooltipTrigger>
          <TooltipContent side="bottom" sideOffset={6}>
            {t.download}
          </TooltipContent>
        </Tooltip>
      </SubpageNav>

      <header className="page-enter flex flex-col gap-2 pb-10">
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

      <SubpageSection title={t.sections.profile} list={false} enter={1}>
        {/* One short paragraph per idea, with air between them */}
        <div className="text-ink flex flex-col gap-3 text-[15px] leading-relaxed">
          {cv.profile[locale].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </SubpageSection>

      <SubpageSection title={t.sections.skills} list={false} enter={2}>
        {/* Tighter than the entry lists: these rows are only a word or two */}
        <ul className="flex flex-col gap-1">
          {cv.skills.map((skill, index) => (
            <CvCollapsibleRow
              key={skill.label.en}
              summary={
                <span className="text-brand min-w-0 flex-1 text-[15px] font-medium">
                  {skill.label[locale]}
                </span>
              }
              // Languages and frameworks: what a recruiter looks for first
              defaultOpen={index < 2}
            >
              <div className={cn(styles.note, "text-sm")}>
                <SkillTags text={skill.items[locale]} />
              </div>
            </CvCollapsibleRow>
          ))}
        </ul>
      </SubpageSection>

      <SubpageSection title={t.sections.experience} enter={3}>
        {cv.experience.map((entry, index) => (
          <CvEntryItem
            key={entry.title.en}
            entry={entry}
            locale={locale}
            defaultOpen={index === 0}
          />
        ))}
      </SubpageSection>

      <SubpageSection title={t.sections.education} enter={4}>
        {cv.education.map((entry, index) => (
          <CvEntryItem
            key={entry.title.en}
            entry={entry}
            locale={locale}
            defaultOpen={index === 0}
          />
        ))}
      </SubpageSection>

      <SubpageSection title={t.sections.projects} list={false} enter={5}>
        <ProjectList
          projects={homeProjects}
          locale={locale}
          overrides={overrides}
        />
      </SubpageSection>

      <Footer locale={locale} />
    </PageShell>
  );
}
