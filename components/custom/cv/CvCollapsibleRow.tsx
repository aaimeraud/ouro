"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

type CvCollapsibleRowProps = {
  summary: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
};

/**
 * A CV list row that opens on its details. The panel stays in the page while
 * closed, so the browser's search can find it, and it always prints open.
 */
export default function CvCollapsibleRow({
  summary,
  children,
  defaultOpen = false,
}: CvCollapsibleRowProps) {
  return (
    <Collapsible.Root render={<li />} defaultOpen={defaultOpen}>
      <h3>
        <Collapsible.Trigger className="group/entry hover:bg-brand/[0.05] focus-visible:outline-brand -mx-3 flex w-[calc(100%+1.5rem)] cursor-pointer items-start gap-3 rounded-md px-3 py-2.5 text-left transition-colors focus-visible:outline-2 motion-reduce:transition-none print:outline-none">
          {summary}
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
        <div className="pt-1 pb-3">{children}</div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
