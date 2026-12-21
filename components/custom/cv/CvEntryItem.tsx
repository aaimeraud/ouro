"use client";

import EntryPoints from "@/components/custom/cv/EntryPoints";
import type { CvEntry } from "@/lib/data/cv.data";
import type { Locale } from "@/lib/i18n/config";
import { Collapsible } from "@base-ui/react/collapsible";
import { ChevronDown } from "lucide-react";

type CvEntryItemProps = {
  entry: CvEntry;
  locale: Locale;
  defaultOpen?: boolean;
};

/** Title, organisation and dates shared by jobs and degrees. */
const EntrySummary = ({
  entry,
  locale,
}: {
  entry: CvEntry;
  locale: Locale;
}) => (
  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
    <span className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <span className="text-[15px]">
        <span className="text-brand font-medium">{entry.title[locale]}</span>
        <span className="text-ink-muted/60 mx-2" aria-hidden>
          |
        </span>
        <span className="text-ink">{entry.org}</span>
      </span>
      {entry.period && (
        <span className="text-ink-muted shrink-0 font-mono text-xs">
          {entry.period[locale]}
        </span>
      )}
    </span>
    <span className="text-ink-muted text-sm">
      {entry.place[locale]}
      {entry.note && ` · ${entry.note[locale]}`}
    </span>
  </span>
);

/**
 * A job or degree on the CV: a row with the title, organisation and dates that
 * opens on its bullet points. Entries without details stay a plain row, with no
 * chevron or hover, so nothing promises an empty panel.
 */
export default function CvEntryItem({
  entry,
  locale,
  defaultOpen = false,
}: CvEntryItemProps) {
  if (!entry.points?.length) {
    return (
      <li className="flex flex-col gap-0.5">
        <h3 className="-mx-3 flex w-[calc(100%+1.5rem)] items-start gap-3 rounded-md px-3 py-2.5 text-left">
          <EntrySummary entry={entry} locale={locale} />
        </h3>
      </li>
    );
  }

  return (
    <Collapsible.Root render={<li />} defaultOpen={defaultOpen}>
      <h3>
        <Collapsible.Trigger className="group/entry hover:bg-brand/[0.05] focus-visible:outline-brand -mx-3 flex w-[calc(100%+1.5rem)] cursor-pointer items-start gap-3 rounded-md px-3 py-2.5 text-left transition-colors focus-visible:outline-2 motion-reduce:transition-none print:outline-none">
          <EntrySummary entry={entry} locale={locale} />
          <ChevronDown
            className="text-ink-muted group-data-[panel-open]/entry:text-heat mt-1 size-3.5 shrink-0 transition-[rotate,color] duration-200 group-data-[panel-open]/entry:rotate-180 motion-reduce:transition-none print:hidden"
            aria-hidden
          />
        </Collapsible.Trigger>
      </h3>
      <Collapsible.Panel
        hiddenUntilFound
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-200 ease-out data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[starting-style]:h-0 data-[starting-style]:opacity-0 motion-reduce:transition-none print:block! print:h-auto! print:opacity-100! print:[content-visibility:visible]!"
      >
        <div className="pt-1 pb-3">
          <EntryPoints points={entry.points} locale={locale} />
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
