import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import { pagePath, type Locale } from "./config";
import { en } from "./dictionaries/en";
import { fr } from "./dictionaries/fr";

const dictionaries = { en, fr } as const;

export const getDictionary = (locale: Locale) => dictionaries[locale];

type PageMeta = { title: string; description: string };

// Served from public/ with absolute URLs: file-based images in app/ sit above
// the route-group layouts, so Next resolved them without our metadataBase.
const socialImage = (file: string) => ({
  url: new URL(`/${file}`, SITE_URL).toString(),
  type: "image/png",
  width: 1200,
  height: 630,
});

/**
 * Page metadata for a locale, including the alternate-language links.
 * Pass `path` for a sub-page, e.g. getMetadata("fr", "/about"), and `meta`
 * to override the site-wide title and description.
 */
export const getMetadata = (
  locale: Locale,
  path = "",
  meta: PageMeta = getDictionary(locale).meta,
): Metadata => {
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    openGraph: { images: [socialImage("opengraph-image.png")] },
    twitter: {
      card: "summary_large_image",
      images: [socialImage("twitter-image.png")],
    },
    alternates: {
      canonical: pagePath(locale, path),
      languages: {
        en: pagePath("en", path),
        fr: pagePath("fr", path),
        "x-default": pagePath("en", path),
      },
    },
  };
};
