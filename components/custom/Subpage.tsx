import PageControls from "@/components/custom/PageControls";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { pagePath, type Locale } from "@/lib/i18n/config";
import { iconButtonStyles } from "@/views/homepage/sections/about-actions/styles";
import { cn } from "@sglara/cn";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/** Building blocks shared by the sub-pages (/now, /cv), in the homepage's look. */
export const subpageStyles = {
  h1: cn("text-4xl leading-tight font-semibold tracking-tight text-brand"),
  subtitle: cn("text-[15px] text-ink-muted"),
  meta: cn("font-mono text-xs text-ink-muted"),
  label: cn("font-mono text-xs text-ink-muted"),
  item: cn("flex flex-col gap-0.5 text-[15px] leading-relaxed text-ink"),
  note: cn("text-ink-muted"),
  link: cn(
    "inline-flex items-center gap-0.5 font-medium text-brand underline decoration-brand/25 underline-offset-4 transition-colors",
    "hover:decoration-brand",
  ),
};

/** "Back home" on the left; extra actions, the language and the theme on the right. */
export const SubpageNav = ({
  locale,
  path,
  backLabel,
  children,
}: {
  locale: Locale;
  /** This page's path, e.g. "/now", so the language switcher stays on it */
  path: string;
  backLabel: string;
  children?: ReactNode;
}) => (
  <nav className="flex items-center justify-between gap-3 pt-10 pb-12 print:hidden">
    <Tooltip>
      <TooltipTrigger
        render={
          <Link
            href={pagePath(locale)}
            // Icon only, so the label moves to the accessible name
            aria-label={backLabel}
            className={iconButtonStyles}
          />
        }
      >
        <ArrowLeft className="size-4" aria-hidden />
      </TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={6}>
        {backLabel}
      </TooltipContent>
    </Tooltip>
    <PageControls locale={locale} path={path}>
      {children}
    </PageControls>
  </nav>
);

/** A ruled band with a small mono label; `list` wraps the children in a <ul>. */
export const SubpageSection = ({
  title,
  list = true,
  enter = 0,
  children,
}: {
  title: string;
  list?: boolean;
  /** Place in the arrival sequence, see .page-enter in core.css */
  enter?: number;
  children: ReactNode;
}) => (
  <section
    style={{ "--enter": enter } as CSSProperties}
    className="page-enter rule-top flex flex-col gap-4 py-10 print:break-inside-avoid"
  >
    <h2 className={subpageStyles.label}>{title}</h2>
    {list ? <ul className="flex flex-col gap-4">{children}</ul> : children}
  </section>
);

/** An external link with an arrow, or plain medium text when there's no URL. */
export const MaybeLink = ({
  url,
  children,
}: {
  url?: string;
  children: ReactNode;
}) =>
  url ? (
    <a
      href={url}
      className={subpageStyles.link}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight className="size-3.5" aria-hidden />
    </a>
  ) : (
    <span className="text-ink font-medium">{children}</span>
  );
