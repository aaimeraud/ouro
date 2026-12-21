import ProjectList from "@/components/custom/home/ProjectList";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { aaimeraud } from "@/lib/data/aaimeraud.data";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import type { CSSProperties } from "react";

type ProjectsProps = {
  locale: Locale;
};

const Projects = ({ locale }: ProjectsProps) => {
  const projects = aaimeraud.projects;
  const { projects: t } = getDictionary(locale);

  return (
    <section
      style={{ "--enter": 3 } as CSSProperties}
      className="page-enter rule-top flex flex-col gap-3 py-10"
    >
      <div className="text-ink-muted flex items-baseline justify-between font-mono text-xs">
        <Tooltip>
          <TooltipTrigger render={<h2 className="w-fit">{t.title}</h2>} />
          <TooltipContent side="top" sideOffset={8}>
            {t.moreTooltip}
          </TooltipContent>
        </Tooltip>
        <span className="tabular-nums">{projects.length}</span>
      </div>

      <ProjectList projects={projects} locale={locale} />
    </section>
  );
};

export default Projects;
