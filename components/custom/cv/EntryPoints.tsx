import type { Locale, Localized } from "@/lib/i18n/config";

/** The bullet points of a job or a degree. */
export default function EntryPoints({
  points,
  locale,
}: {
  points: Localized[];
  locale: Locale;
}) {
  return (
    <ul className="flex flex-col gap-1">
      {points.map((point) => (
        <li
          key={point.en}
          // A small accent block, like a heatmap cell, centred on the first line.
          // print-color-adjust keeps it coloured when the CV is printed.
          className="text-ink-muted before:bg-heat flex gap-2.5 text-sm before:mt-[0.6em] before:size-1.5 before:shrink-0 before:rounded-[1.5px] before:content-[''] print:[print-color-adjust:exact]"
        >
          {point[locale]}
        </li>
      ))}
    </ul>
  );
}
