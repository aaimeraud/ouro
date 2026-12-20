"use client";

import type { ComponentProps, ComponentType } from "react";

import { Github } from "@/components/icons/github";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { projectTags, type Project } from "@/lib/types/projects.types";
import { cn } from "cn";
import { ArrowUpRight, Globe } from "lucide-react";

type ProjectRowProps = {
  project: Project;
  locale: Locale;
} & ComponentProps<"li">;

/**
 * One project as a quiet row (name, description, year) that opens a dialog with
 * its links. Props are spread on the <li> so a Tooltip trigger can wrap it.
 */
export default function ProjectRow({
  project,
  locale,
  className,
  ...props
}: ProjectRowProps) {
  const t = getDictionary(locale).projects;
  const description = t.items[project.slug].description;
  const inProgress = project.tags.includes(projectTags.wip);
  const tags = project.tags.filter((tag) => tag !== projectTags.wip);

  const links: {
    href: string;
    label: string;
    Icon: ComponentType<{ className?: string }>;
  }[] = [];
  if (project.website)
    links.push({
      href: project.website.url,
      label: t.actions.viewSite,
      Icon: Globe,
    });
  if (project.repo)
    links.push({
      href: project.repo.url,
      label: t.actions.viewRepo,
      Icon: Github,
    });

  return (
    <li className={cn("-mx-3", className)} {...props}>
      <Dialog>
        <DialogTrigger
          className={cn(
            "group/row flex w-full cursor-pointer flex-col gap-0.5 rounded-md px-3 py-2.5 text-left transition-colors sm:flex-row sm:items-baseline sm:gap-3",
            "hover:bg-brand/[0.05] focus-visible:outline-brand focus-visible:outline-2",
          )}
        >
          <span className="flex shrink-0 items-baseline gap-2">
            <span className="text-brand text-[15px] font-medium">
              {project.name}
            </span>
            {inProgress && (
              <span className="text-info inline-flex items-center gap-1 font-mono text-[10px]">
                <span className="bg-info size-1.5 rounded-full" aria-hidden />
                {t.tags[projectTags.wip]}
              </span>
            )}
          </span>
          <span className="text-ink-muted min-w-0 flex-1 text-sm sm:truncate">
            {description}
          </span>
          <span className="text-ink-muted hidden shrink-0 font-mono text-xs tabular-nums sm:inline">
            {project.year}
          </span>
        </DialogTrigger>

        <DialogContent
          closeLabel={t.actions.close}
          className="border-line bg-surface text-ink border"
        >
          <DialogHeader>
            <DialogTitle className="text-brand">{project.name}</DialogTitle>
            <DialogDescription className="text-ink-muted">
              {description}
            </DialogDescription>
          </DialogHeader>

          <ul className="text-ink-muted flex flex-wrap gap-1.5 font-mono text-[11px]">
            <li className="border-line rounded border px-1.5 py-0.5">
              {t.kind[project.type]}
            </li>
            {tags.map((tag) => (
              <li
                key={tag}
                className="border-line rounded border px-1.5 py-0.5"
              >
                {t.tags[tag]}
              </li>
            ))}
            <li className="border-line rounded border px-1.5 py-0.5">
              {project.year}
            </li>
          </ul>

          <div className="flex flex-col gap-2">
            {links.map(({ href, label, Icon }) => (
              <DialogClose
                key={href}
                nativeButton={false}
                render={
                  <a
                    className="border-line hover:border-brand/30 hover:text-brand focus-visible:outline-brand flex w-full items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors focus-visible:outline-2"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Icon className="size-4" />
                <span>{label}</span>
                <ArrowUpRight className="ml-auto size-4" aria-hidden />
              </DialogClose>
            ))}
          </div>

          <DialogFooter className="border-line bg-paper/60">
            <DialogClose className="border-line bg-surface hover:text-brand h-8 rounded-md border px-3 text-[13px] transition-colors">
              {t.actions.close}
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </li>
  );
}
