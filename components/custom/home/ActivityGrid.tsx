"use client";

import { cn } from "cn";
import { useLayoutEffect, useRef, useState } from "react";

import type { ActivityDay } from "@/lib/data/activity.data";

import { hiddenWeekStyles, levelStyles } from "./activity-styles";

type ActivityGridProps = {
  days: ActivityDay[];
  /** Localised tooltip and accessible name for each day, by index. */
  labels: string[];
};

type ActiveDay = {
  index: number;
  center: number;
  top: number;
  bottom: number;
};

const VIEWPORT_MARGIN = 8;
const TOOLTIP_GAP = 8;

/**
 * The day cells of the activity heatmap. Each cell is a keyboard-focusable
 * button whose aria-label is the same text as the tooltip shown on hover or
 * focus. One shared tooltip follows the active cell, clamped to the viewport
 * and placed out of flow so it never shifts the layout or overflows on mobile.
 */
export default function ActivityGrid({ days, labels }: ActivityGridProps) {
  const weeks = Math.ceil(days.length / 7);
  const [active, setActive] = useState<ActiveDay | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const show = (index: number, target: HTMLButtonElement) => {
    const rect = target.getBoundingClientRect();
    setActive({
      index,
      center: rect.left + rect.width / 2,
      top: rect.top,
      bottom: rect.bottom,
    });
  };

  const hide = (index: number) => {
    setActive((current) => (current?.index === index ? null : current));
  };

  useLayoutEffect(() => {
    const tooltip = tooltipRef.current;
    if (!tooltip || !active) return;

    const { width, height } = tooltip.getBoundingClientRect();
    const maxLeft = Math.max(
      window.innerWidth - width - VIEWPORT_MARGIN,
      VIEWPORT_MARGIN,
    );
    const left = Math.min(
      Math.max(active.center - width / 2, VIEWPORT_MARGIN),
      maxLeft,
    );
    const above = active.top - height - TOOLTIP_GAP;
    const top =
      above >= VIEWPORT_MARGIN ? above : active.bottom + TOOLTIP_GAP;

    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
    tooltip.style.visibility = "visible";
  }, [active]);

  return (
    <>
      <div className="grid auto-cols-fr grid-flow-col grid-rows-7 gap-[3px]">
        {days.map((entry, index) => (
          <button
            key={entry.date}
            type="button"
            aria-label={labels[index]}
            onMouseEnter={(event) => show(index, event.currentTarget)}
            onMouseLeave={() => hide(index)}
            onFocus={(event) => show(index, event.currentTarget)}
            onBlur={() => hide(index)}
            onClick={(event) => show(index, event.currentTarget)}
            onKeyDown={(event) => {
              if (event.key === "Escape") hide(index);
            }}
            className={cn(
              "hover:ring-ink/40 focus-visible:ring-ink aspect-square cursor-default rounded-[2px] p-0 transition-shadow hover:ring-1 focus-visible:ring-2 focus-visible:outline-none",
              levelStyles[entry.level],
              hiddenWeekStyles(weeks - 1 - Math.floor(index / 7)),
            )}
          />
        ))}
      </div>
      {active ? (
        <div
          ref={tooltipRef}
          aria-hidden="true"
          style={{
            left: active.center,
            top: active.top,
            visibility: "hidden",
          }}
          className="bg-ink text-paper pointer-events-none fixed z-50 w-max max-w-[calc(100vw-1rem)] rounded-md px-2 py-1 text-center font-mono text-[11px] leading-snug shadow-sm"
        >
          {labels[active.index]}
        </div>
      ) : null}
    </>
  );
}
