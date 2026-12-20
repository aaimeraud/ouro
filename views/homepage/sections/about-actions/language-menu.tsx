import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getDictionary } from "@/lib/i18n";
import { locales, pagePath, type Locale } from "@/lib/i18n/config";
import { cn } from "cn";
import { Check, Languages } from "lucide-react";
import { actionButtonStyles } from "./styles";

/**
 * Locale switcher. Plain links: each locale is its own root layout, so switching does a full page load.
 * `path` keeps the visitor on the same page, e.g. "/now" ↔ "/fr/now".
 */
export function LanguageMenu({
  locale,
  path = "",
  className,
}: {
  locale: Locale;
  path?: string;
  className?: string;
}) {
  const t = getDictionary(locale);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            className={cn(actionButtonStyles, className)}
            size={"default"}
            // Includes the visible label so the accessible name matches it (WCAG 2.5.3)
            aria-label={`${t.language[locale]} - ${t.language.label}`}
          >
            <Languages />
            <span className="md:hidden">{locale}</span>
            <span className="hidden md:inline">{t.language[locale]}</span>
          </Button>
        }
      />
      <DropdownMenuContent
        className={
          "w-full border border-line bg-surface text-ink shadow-lg shadow-black/5"
        }
      >
        {locales.map((code) => (
          <DropdownMenuItem
            key={code}
            className={cn(
              "flex w-full items-center justify-between align-middle",
            )}
          >
            <a
              href={pagePath(code, path)}
              hrefLang={code}
              aria-current={code === locale ? "true" : undefined}
              className="flex w-full items-center justify-between gap-1.5"
            >
              <span>{t.language[code]}</span>
              {code === locale && <Check className="size-4" />}
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
