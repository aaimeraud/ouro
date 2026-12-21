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
 */
const themeScript = `(() => {
  try {
    const theme = localStorage.getItem("theme");
    const dark = theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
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
      // The theme script changes the class before React hydrates
      suppressHydrationWarning
    >
      <body
        // Same paper as PageShell: when the page is pulled past its end, this colour shows
        className="bg-paper"
      >
        {/* First in <body>: a blocking inline script, so it runs before anything paints */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <TooltipProvider>{children}</TooltipProvider>
        {/*
         * Fixed to the viewport bottom: content scrolling under it blurs and fades out
         * toward the edge. Sits below dialogs (z-50) and never takes pointer events,
         * so the footer and the chat input underneath stay clickable.
         * It is fixed, so it adds no height and causes no layout shift.
         * Blur is static (no animation), so it needs no reduced-motion handling.
         */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-40 [mask-image:linear-gradient(to_top,black_0%,rgb(0_0_0/0.9)_30%,rgb(0_0_0/0.5)_60%,rgb(0_0_0/0.15)_85%,transparent_100%)] backdrop-blur-md"
        />
      </body>
    </html>
  );
}
