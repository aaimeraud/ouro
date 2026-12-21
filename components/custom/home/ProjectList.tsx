"use client";

import {
  tagGroups,
  tagStyles,
  type GroupedTag,
} from "@/components/custom/tag-styles";
import TechTag from "@/components/custom/TechTag";
import { Github } from "@/components/icons/github";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { projectTags, type Project } from "@/lib/types/projects.types";
import { iconButtonStyles } from "@/views/homepage/sections/about-actions/styles";
import { Dialog } from "@base-ui/react/dialog";
import { cn } from "cn";
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe, X } from "lucide-react";
import Image from "next/image";
import { useState, type KeyboardEvent } from "react";

type ProjectListProps = {
  projects: Project[];
  locale: Locale;
  /** Replaces the short homepage text, e.g. with the CV's longer description and dates */
  overrides?: Partial<
    Record<Project["slug"], { description?: string; year?: string }>
  >;
};

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Project rows plus one large side sheet. The sheet is shared by every row, so
 * moving to the previous or next project only swaps its content.
 */
export default function ProjectList({
  projects,
  locale,
  overrides = {},
}: ProjectListProps) {
  const t = getDictionary(locale).projects;
  const [index, setIndex] = useState<number | null>(null);
  // Keeps the last project on screen while the sheet animates out.
  const [shown, setShown] = useState(0);

  const open = (next: number) => {
    setShown(next);
    setIndex(next);
  };
  const step = (delta: number) =>
    open((shown + delta + projects.length) % projects.length);

  const describe = (item: Project) =>
    overrides[item.slug]?.description ?? t.items[item.slug].description;
  const yearOf = (item: Project) => overrides[item.slug]?.year ?? item.year;

  // The arrow keys mirror the Previous / Up next buttons at the bottom of the sheet.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const project = projects[shown];
  const upNext = projects[(shown + 1) % projects.length];
  const previous = projects[(shown - 1 + projects.length) % projects.length];
  const description = describe(project);
  const inProgress = project.tags.includes(projectTags.wip);
  const tags = project.tags.filter(
    (tag): tag is GroupedTag => tag !== projectTags.wip,
  );
  const groups = tagGroups
    .map((group) => ({
      group,
      tags: tags.filter((tag) => tagStyles[tag].group === group),
    }))
    .filter((entry) => entry.tags.length > 0);
  const links = [
    project.website && {
      href: project.website.url,
      label: t.actions.viewSite,
      Icon: Globe,
    },
    project.repo && {
      href: project.repo.url,
      label: t.actions.viewRepo,
      Icon: Github,
    },
  ].filter((link) => !!link);

  return (
    <>
      <ul className="flex flex-col">
        {projects.map((item, position) => (
          <li key={item.slug} className="-mx-3">
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    type="button"
                    onClick={() => open(position)}
                    className="group/row hover:bg-brand/[0.05] focus-visible:outline-brand flex w-full cursor-pointer flex-col gap-0.5 rounded-md px-3 py-2.5 text-left transition-colors focus-visible:outline-2 sm:flex-row sm:items-baseline sm:gap-3"
                  />
                }
              >
                <span className="flex shrink-0 items-baseline gap-2">
                  <span className="text-brand text-[15px] font-medium">
                    {item.name}
                  </span>
                  {item.tags.includes(projectTags.wip) && (
                    <span className="text-info inline-flex items-center gap-1 font-mono text-[10px]">
                      <span
                        className="bg-info size-1.5 rounded-full"
                        aria-hidden
                      />
                      {t.tags[projectTags.wip]}
                    </span>
                  )}
                </span>
                <span className="text-ink-muted min-w-0 flex-1 text-sm sm:truncate">
                  {describe(item)}
                </span>
                {/* At rest the year sits at the row's right edge; on hover or
                    focus it slides left to make room for the arrow, which sits
                    on top of the freed space instead of taking layout room.
                    The left padding reserves the slide's distance, so the year
                    never reaches the description.
                    With reduced motion the row stays put: no slide, no arrow. */}
                <span className="text-ink-muted relative hidden shrink-0 pl-5 font-mono text-xs tabular-nums sm:block">
                  <span className="block duration-200 motion-safe:transition-transform motion-safe:group-hover/row:-translate-x-5 motion-safe:group-focus-visible/row:-translate-x-5">
                    {yearOf(item)}
                  </span>
                  <ArrowRight
                    className="absolute top-1/2 right-0 size-3 -translate-y-1/2 opacity-0 duration-200 motion-safe:translate-x-1 motion-safe:transition-[opacity,translate] motion-safe:group-hover/row:translate-x-0 motion-safe:group-hover/row:opacity-100 motion-safe:group-focus-visible/row:translate-x-0 motion-safe:group-focus-visible/row:opacity-100"
                    aria-hidden
                  />
                </span>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={6} className="text-center">
                {t.items[item.slug].tooltip}
              </TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>

      <Dialog.Root
        open={index !== null}
        onOpenChange={(isOpen) => !isOpen && setIndex(null)}
      >
        <Dialog.Portal>
          {/* Only mounted while open. It also stops taking clicks as soon as it starts fading out. */}
          <Dialog.Backdrop className="bg-ink/25 fixed inset-0 z-50 backdrop-blur-[2px] data-[ending-style]:pointer-events-none motion-safe:transition-opacity motion-safe:duration-300 motion-safe:data-[ending-style]:opacity-0 motion-safe:data-[starting-style]:opacity-0 dark:bg-black/50" />
          {/* A near full-screen panel, 8px in from every edge on phones and 16px
              from sm up, with the same
              rounded-lg radius as the site's cards. It slides in from the right;
              100vw moves it fully past the viewport edge. */}
          <Dialog.Popup
            onKeyDown={onKeyDown}
            className={cn(
              "border-line bg-paper text-ink fixed inset-2 z-50 flex flex-col overflow-y-auto rounded-lg border shadow-xl shadow-black/5 outline-none sm:inset-4 sm:overflow-hidden",
              "motion-safe:transition-transform motion-safe:duration-[400ms] motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)] motion-safe:data-[ending-style]:translate-x-[100vw] motion-safe:data-[starting-style]:translate-x-[100vw]",
            )}
          >
            <div className="text-ink-muted flex items-center justify-between px-6 pt-4 font-mono text-xs sm:px-10">
              <span>
                {t.sheet.counter}{" "}
                <span className="text-ink tabular-nums">{pad(shown + 1)}</span>{" "}
                / {pad(projects.length)}
              </span>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Dialog.Close
                      aria-label={t.actions.close}
                      className={iconButtonStyles}
                    />
                  }
                >
                  <X className="size-4" aria-hidden />
                </TooltipTrigger>
                <TooltipContent side="bottom" sideOffset={6}>
                  {t.actions.close}
                </TooltipContent>
              </Tooltip>
            </div>

            {/* Keyed by project so the content fades in again on every change */}
            <article
              key={project.slug}
              className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 flex min-h-0 flex-1 flex-col gap-4 px-4 pt-4 pb-6 duration-300 sm:gap-2 sm:px-8 sm:pt-5 sm:pb-4"
            >
              {/* Bento grid: one column on phones, two from sm up. Blocks with no
                  content are not rendered, so no empty cell is left behind. */}
              <div className="grid grid-cols-1 gap-3 sm:grid-flow-dense sm:grid-cols-2 sm:gap-2">
                <BentoCell className="sm:col-span-2">
                  {inProgress && (
                    <span className="bg-info/10 text-info inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[11px]">
                      <span
                        className="bg-info size-1.5 rounded-full"
                        aria-hidden
                      />
                      {t.tags[projectTags.wip]}
                    </span>
                  )}
                  <Dialog.Title className="text-brand text-4xl leading-[1.1] font-semibold tracking-tight">
                    {project.name}
                  </Dialog.Title>
                </BentoCell>

                <BentoCell className="sm:col-span-2">
                  <Dialog.Description className="text-ink max-w-[46ch] text-[17px] leading-relaxed sm:text-base">
                    {description}
                  </Dialog.Description>
                </BentoCell>

                {project.previewImage && (
                  <div className="border-line bg-surface relative min-h-40 overflow-hidden rounded-lg border sm:row-span-2">
                    <Image
                      src={project.previewImage}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 300px, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}

                <BentoCell>
                  <dl className="flex flex-col gap-3">
                    <Meta label={t.sheet.type}>{t.kind[project.type]}</Meta>
                    <Meta label={t.sheet.year}>{yearOf(project)}</Meta>
                  </dl>
                </BentoCell>

                <BentoCell>
                  <aside className="text-ink-muted text-[15px] leading-relaxed">
                    <span className="text-ink-muted/80 mb-1 block font-mono text-[11px]">
                      {t.sheet.note}
                    </span>
                    {t.items[project.slug].tooltip}
                  </aside>
                </BentoCell>

                {groups.length > 0 && (
                  <BentoCell className="sm:col-span-2">
                    <dl className="flex flex-col gap-3">
                      {groups.map(({ group, tags }) => (
                        <Meta key={group} label={t.sheet[group]}>
                          <span className="flex flex-wrap gap-1.5">
                            {tags.map((tag) => (
                              <TechTag
                                key={tag}
                                label={t.tags[tag]}
                                color={tagStyles[tag].color}
                                Icon={tagStyles[tag].Icon}
                              />
                            ))}
                          </span>
                        </Meta>
                      ))}
                    </dl>
                  </BentoCell>
                )}

                {links.length > 0 && (
                  <BentoCell className="sm:col-span-2">
                    <span className="text-ink-muted font-mono text-[11px]">
                      {t.sheet.links}
                    </span>
                    {links.map(({ href, label, Icon }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link border-line bg-paper hover:border-brand/30 hover:text-brand focus-visible:outline-brand flex items-center gap-3 rounded-lg border px-4 py-3.5 text-[15px] transition-colors focus-visible:outline-2"
                      >
                        <Icon className="size-4" />
                        {label}
                        <ArrowUpRight
                          className="ml-auto size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden
                        />
                      </a>
                    ))}
                  </BentoCell>
                )}
              </div>

              {/* The sheet's only on-screen navigation: previous on the left, next on the right */}
              <nav className="border-line mt-auto grid grid-cols-2 gap-4 border-t pt-6 sm:pt-4">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="group/prev focus-visible:outline-brand flex items-end gap-3 text-left focus-visible:outline-2"
                >
                  <ArrowLeft className="text-ink-muted group-hover/prev:text-brand mb-1.5 size-5 shrink-0 transition-transform group-hover/prev:-translate-x-1" />
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="text-ink-muted font-mono text-[11px]">
                      {t.sheet.previous}
                    </span>
                    <span className="text-ink group-hover/prev:text-brand truncate text-2xl font-semibold tracking-tight transition-colors">
                      {previous.name}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="group/next focus-visible:outline-brand flex items-end justify-end gap-3 text-right focus-visible:outline-2"
                >
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="text-ink-muted font-mono text-[11px]">
                      {t.sheet.upNext}
                    </span>
                    <span className="text-ink group-hover/next:text-brand truncate text-2xl font-semibold tracking-tight transition-colors">
                      {upNext.name}
                    </span>
                  </span>
                  <ArrowRight className="text-ink-muted group-hover/next:text-brand mb-1.5 size-5 shrink-0 transition-transform group-hover/next:translate-x-1" />
                </button>
              </nav>
            </article>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

/** One bento cell: a rounded card on the site's surface colour, using the card radius. */
function BentoCell({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "border-line bg-surface flex flex-col gap-3 rounded-lg border p-4 sm:gap-2 sm:p-3",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Meta({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-ink-muted font-mono text-[11px]">{label}</dt>
      <dd className="text-ink text-[15px]">{children}</dd>
    </div>
  );
}
