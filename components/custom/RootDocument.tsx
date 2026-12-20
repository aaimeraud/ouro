import { TooltipProvider } from "@/components/ui/tooltip";
import type { Locale } from "@/lib/i18n/config";
import "allo-font";
import { Geist_Mono, M_PLUS_Rounded_1c } from "next/font/google";
import type { ReactNode } from "react";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  weight: "400",
  subsets: ["latin"],
});

const arrow = M_PLUS_Rounded_1c({
  variable: "--font-arrow",
  weight: "400",
  subsets: ["latin"],
});

/**
 * Runs before the first paint so the page never flashes the wrong theme:
 * a saved choice wins, otherwise the system preference decides.
 * The palette attribute only exists while the redesign prototype is reviewed.
 */
const themeScript = `(() => {
  try {
    const root = document.documentElement;
    const theme = localStorage.getItem("theme");
    const dark = theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.classList.toggle("dark", dark);
    const palette = localStorage.getItem("palette");
    if (palette) root.dataset.palette = palette;
  } catch {}
})();`;

type RootDocumentProps = {
  lang: Locale;
  children: ReactNode;
};

/**
 * Shared <html>/<body> shell. Each locale has its own root layout (see app/(en) and app/(fr)),
 * because `lang` lives on <html> and Next.js only lets a root layout render it.
 */
export default function RootDocument({ lang, children }: RootDocumentProps) {
  return (
    <html
      lang={lang}
      className={`${geistMono.variable} ${arrow.variable} antialiased`}
      // The theme script changes the class and data-palette before React hydrates
      suppressHydrationWarning
    >
      <body className="bg-neutral-50 dark:bg-neutral-900">
        {/* First in <body>: a blocking inline script, so it runs before anything paints */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
