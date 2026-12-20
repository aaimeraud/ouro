import ThemeToggle from "@/components/custom/home/ThemeToggle";
import { Row } from "@/components/custom/PageShell";
import { getDictionary } from "@/lib/i18n";
import { pagePath, type Locale } from "@/lib/i18n/config";
import { LanguageMenu } from "@/views/homepage/sections/about-actions/language-menu";
import { quietActionStyles } from "@/views/homepage/sections/about-actions/styles";
import { cn } from "@sglara/cn";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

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
}) => {
  const t = getDictionary(locale);

  return (
    <nav className="flex items-center justify-between gap-3 pt-10 pb-12 print:hidden">
      <Link
        href={pagePath(locale)}
        className="group/back text-ink-muted hover:text-brand inline-flex items-center gap-1.5 font-mono text-xs whitespace-nowrap transition-colors"
      >
        <ArrowLeft
          className="size-3.5 transition-transform group-hover/back:-translate-x-0.5"
          aria-hidden
        />
        {backLabel}
      </Link>
      <div className="flex items-center gap-2">
        {children}
        <LanguageMenu
          locale={locale}
          path={path}
          className={quietActionStyles}
        />
        <ThemeToggle toLight={t.theme.toLight} toDark={t.theme.toDark} />
      </div>
    </nav>
  );
};

/** A ruled band with a small mono label; `list` wraps the children in a <ul>. */
export const SubpageSection = ({
  title,
  list = true,
  children,
}: {
  title: string;
  list?: boolean;
  children: ReactNode;
}) => (
  <Row>
    <section className="rule-top flex flex-col gap-4 py-10 print:break-inside-avoid">
      <h2 className={subpageStyles.label}>{title}</h2>
      {list ? <ul className="flex flex-col gap-4">{children}</ul> : children}
    </section>
  </Row>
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
