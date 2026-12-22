import ActionButton from "@/components/custom/ActionButton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { getDictionary } from "@/lib/i18n";
import { locales, pagePath, type Locale } from "@/lib/i18n/config";
import { cn } from "cn";
import { Check, Languages } from "lucide-react";

/**
 * Locale switcher, an icon button. Plain links: each locale is its own root layout, so switching does a full page load.
 * `path` keeps the visitor on the same page, e.g. "/now" ↔ "/fr/now".
 */
export function LanguageMenu({
  locale,
  path = "",
}: {
  locale: Locale;
  path?: string;
}) {
  const t = getDictionary(locale);

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger
          render={
            <DropdownMenuTrigger
              render={<ActionButton variant="icon" />}
              // Says which language is active, since only the icon is visible
              aria-label={`${t.language.label} (${t.language[locale]})`}
            />
          }
        >
          <Languages className="size-4" aria-hidden />
        </TooltipTrigger>
        <TooltipContent side="bottom" sideOffset={6}>
          {t.language.label}
        </TooltipContent>
      </Tooltip>
      <DropdownMenuContent
        align="end"
        className="border-line bg-surface text-ink w-full border shadow-lg shadow-black/5"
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
