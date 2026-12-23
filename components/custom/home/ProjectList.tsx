"use client";

import {
  tagGroups,
  tagStyles,
  type GroupedTag,
} from "@/components/custom/tag-styles";
import ActionButton from "@/components/custom/ActionButton";
import ScrollArea from "@/components/custom/ScrollArea";
import StatusChip from "@/components/custom/StatusChip";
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
import { Dialog } from "@base-ui/react/dialog";
import { cn } from "cn";
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";

type ProjectListProps = {
  projects: Project[];
  locale: Locale;
  /**
   * Replaces the short homepage text, e.g. with the CV's longer description and dates.
   * `details` replaces the sheet's text only and leaves the row as it is.
   */
  overrides?: Partial<
    Record<
      Project["slug"],
      { description?: string; details?: string; year?: string }
    >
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
  // Which way the content slides when switching: 1 = next (from the right), -1 = previous.
  const [direction, setDirection] = useState<1 | -1>(1);
  // Opening staggers the bento cells in; switching only slides the new content.
  const [staggered, setStaggered] = useState(true);
  const scroller = useRef<HTMLDivElement>(null);

  const open = (next: number) => {
    setShown(next);
    setIndex(next);
  };
  const step = (delta: number) => {
    setDirection(delta > 0 ? 1 : -1);
    setStaggered(false);
    open((shown + delta + projects.length) % projects.length);
    // The next project starts at its title, not where the last one was left.
    scroller.current?.scrollTo({ top: 0 });
  };

  const describe = (item: Project) =>
    overrides[item.slug]?.description ?? t.items[item.slug].description;
  const yearOf = (item: Project) => overrides[item.slug]?.year ?? item.year;

  // The arrow keys mirror the Previous / Next buttons at the bottom of the sheet.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const project = projects[shown];
  const description = overrides[project.slug]?.details ?? describe(project);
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
                    onClick={() => {
                      setStaggered(true);
                      open(position);
                    }}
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
          {/* A near full-screen panel, 24px in from every edge on phones (the
              page's own side gutter, so the two line up) and 16px from sm up,
              with the same rounded-lg radius as the site's cards. It slides in
              from the right; 100vw moves it fully past the viewport edge.
              The panel clips; the scroll area inside it scrolls everything, header
              included, when the window is too short, and hides the sideways slide
              of the switched content. */}
          <Dialog.Popup
            onKeyDown={onKeyDown}
            // Switching project removes the focused button and the panel gets the
            // focus: pass it on, or the up and down keys would scroll nothing.
            onFocus={(event) => {
              if (event.target === event.currentTarget)
                scroller.current?.focus({ preventScroll: true });
            }}
            className={cn(
              "border-line bg-paper text-ink fixed inset-6 z-50 flex flex-col overflow-hidden rounded-lg border shadow-xl shadow-black/5 outline-none sm:inset-y-4 sm:right-4 sm:left-[calc(50%+0.5rem)]",
              "motion-safe:ease-sheet motion-safe:transition-[transform,opacity] motion-safe:duration-[500ms] motion-safe:data-[ending-style]:translate-x-[100vw] motion-safe:data-[ending-style]:opacity-0 motion-safe:data-[starting-style]:translate-x-[100vw] motion-safe:data-[starting-style]:opacity-0",
            )}
          >
            {/* Out of the tab order: focus starts on the close button, and the keys scroll from there.
                The panel hands it the focus after a switch, so it is named after the project
                for screen readers to announce which one is now shown. */}
            <ScrollArea
              ref={scroller}
              className="flex-1"
              viewportClassName="outline-none"
              tabIndex={-1}
              role="group"
              aria-label={project.name}
            >
              <div className="text-ink-muted flex items-center justify-between px-6 pt-4 font-mono text-xs sm:px-10">
                <span>
                  {t.sheet.counter}{" "}
                  <span className="text-ink tabular-nums">
                    {pad(shown + 1)}
                  </span>{" "}
                  / {pad(projects.length)}
                </span>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Dialog.Close
                        aria-label={t.actions.close}
                        render={<ActionButton variant="icon" />}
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
                className={cn(
                  "animate-in fade-in-0 flex flex-1 flex-col gap-5 px-5 pt-6 pb-6 duration-300 [animation-timing-function:var(--ease-sheet)] sm:gap-4 sm:px-8 sm:pt-8 sm:pb-6",
                  // Opening: each block fades and rises in, 40ms apart
                  staggered &&
                    "motion-safe:[&>*]:animate-in motion-safe:[&>*]:fade-in-0 motion-safe:[&>*]:slide-in-from-bottom-2 motion-safe:[&>*]:duration-500 motion-safe:[&>*]:[animation-timing-function:var(--ease-sheet)] motion-safe:[&>*:nth-child(2)]:[animation-delay:40ms] motion-safe:[&>*:nth-child(3)]:[animation-delay:80ms] motion-safe:[&>*:nth-child(4)]:[animation-delay:120ms] motion-safe:[&>*:nth-child(5)]:[animation-delay:160ms] motion-safe:[&>*:nth-child(6)]:[animation-delay:200ms] motion-safe:[&>*:nth-child(7)]:[animation-delay:240ms]",
                  // Switching: the new content slides in from the side it comes from
                  !staggered &&
                    (direction > 0
                      ? "motion-safe:slide-in-from-right-4"
                      : "motion-safe:slide-in-from-left-4"),
                )}
              >
                <header className="flex flex-col gap-3">
                  {inProgress && (
                    <StatusChip>{t.tags[projectTags.wip]}</StatusChip>
                  )}
                  <Dialog.Title className="text-brand text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl">
                    {project.name}
                  </Dialog.Title>
                  <Dialog.Description className="text-ink max-w-[46ch] text-[17px] leading-relaxed sm:text-lg">
                    {description}
                  </Dialog.Description>
                </header>

                {project.previewImage && (
                  <div className="border-line bg-surface relative aspect-video overflow-hidden rounded-lg border">
                    <Image
                      src={project.previewImage}
                      alt={`${t.sheet.previewAlt} ${project.name}`}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}

                <dl className="grid grid-cols-2 gap-4">
                  <Meta label={t.sheet.type}>{t.kind[project.type]}</Meta>
                  <Meta label={t.sheet.year}>{yearOf(project)}</Meta>
                </dl>

                <aside className="border-line text-ink-muted border-l-2 pl-4 text-[15px] leading-relaxed">
                  <span className="text-ink-muted/80 mb-1 block font-mono text-[11px]">
                    {t.sheet.note}
                  </span>
                  {t.items[project.slug].tooltip}
                </aside>

                {groups.length > 0 && (
                  <dl className="border-line flex flex-col gap-3 border-t pt-4">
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
                )}

                {links.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <span className="text-ink-muted font-mono text-[11px]">
                      {t.sheet.links}
                    </span>
                    {links.map(({ href, label, Icon }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link border-line bg-surface hover:border-brand/30 hover:text-brand focus-visible:outline-brand flex items-center gap-3 rounded-lg border px-4 py-3 text-[15px] transition-[color,border-color,transform] duration-200 ease-out focus-visible:outline-2 motion-safe:active:scale-[0.98]"
                      >
                        <Icon className="size-4" />
                        {label}
                        <ArrowUpRight
                          className="ml-auto size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden
                        />
                      </a>
                    ))}
                  </div>
                )}

                {/* The sheet's only on-screen navigation: previous on the left, next on
                  the right. min-h-11 keeps each button 44px tall, a comfortable touch target. */}
                <nav className="border-line mt-auto flex items-center justify-between gap-4 border-t pt-4">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="group/prev text-ink hover:text-brand focus-visible:outline-brand flex min-h-11 cursor-pointer items-center gap-2 rounded-md text-[15px] font-medium transition-colors focus-visible:outline-2"
                  >
                    <ArrowLeft
                      className="text-ink-muted group-hover/prev:text-brand size-4 shrink-0 transition-transform group-hover/prev:-translate-x-1"
                      aria-hidden
                    />
                    {t.sheet.previous}
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="group/next text-ink hover:text-brand focus-visible:outline-brand flex min-h-11 cursor-pointer items-center gap-2 rounded-md text-[15px] font-medium transition-colors focus-visible:outline-2"
                  >
                    {t.sheet.next}
                    <ArrowRight
                      className="text-ink-muted group-hover/next:text-brand size-4 shrink-0 transition-transform group-hover/next:translate-x-1"
                      aria-hidden
                    />
                  </button>
                </nav>
              </article>
            </ScrollArea>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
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
