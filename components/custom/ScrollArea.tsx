"use client";

import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "cn";
import type { ComponentProps } from "react";

type ScrollAreaProps = Omit<
  ComponentProps<typeof BaseScrollArea.Viewport>,
  "className" | "style"
> & {
  /** Sizes the whole area inside its parent */
  className?: string;
  /** The element that scrolls; every other prop lands on it too */
  viewportClassName?: string;
  /** The wrapper of the children, at least as tall as the area */
  contentClassName?: string;
};

/**
 * A vertical scroll area with the site's scrollbar: an ink-muted thumb on a faint
 * track, shown only when the content is taller than the area. Scrolling itself
 * stays the browser's, so wheel, touch and keyboard work as usual.
 */
export default function ScrollArea({
  className,
  viewportClassName,
  contentClassName,
  children,
  ...viewportProps
}: ScrollAreaProps) {
  return (
    <BaseScrollArea.Root
      className={cn(
        "relative flex min-h-0 flex-col overflow-hidden",
        className,
      )}
    >
      <BaseScrollArea.Viewport
        {...viewportProps}
        className={cn("min-h-0 flex-1", viewportClassName)}
        // Base UI scrolls both ways by default; sideways overflow is only ever an animation here
        style={{ overflow: "hidden auto" }}
      >
        <BaseScrollArea.Content
          className={cn("flex min-h-full flex-col", contentClassName)}
          // Base UI sets fit-content, which would stop long text from wrapping
          style={{ minWidth: 0 }}
        >
          {children}
        </BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar className="bg-ink/5 z-10 m-0.5 flex w-2 justify-center rounded-full p-px">
        <BaseScrollArea.Thumb className="bg-ink-muted w-full rounded-full" />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  );
}
