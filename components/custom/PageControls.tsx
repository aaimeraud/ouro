import ThemeToggle from "@/components/custom/home/ThemeToggle";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { LanguageMenu } from "@/views/homepage/sections/about-actions/language-menu";
import type { ReactNode } from "react";

/** The icon buttons at the top right of every page: extra actions, language, theme. */
export default function PageControls({
  locale,
  path,
  children,
}: {
  locale: Locale;
  /** This page's path, e.g. "/now", so the language switcher stays on it */
  path?: string;
  children?: ReactNode;
}) {
  const t = getDictionary(locale);

  return (
    <div className="flex items-center gap-1">
      {children}
      <LanguageMenu locale={locale} path={path} />
      <ThemeToggle toLight={t.theme.toLight} toDark={t.theme.toDark} />
    </div>
  );
}
