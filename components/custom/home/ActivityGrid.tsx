"use client";

import { cn } from "cn";
import { useLayoutEffect, useRef, useState } from "react";

import type { ActivityDay } from "@/lib/data/activity.data";

import { hiddenWeekStyles, levelStyles } from "./activity-styles";

type ActivityGridProps = {
  days: ActivityDay[];
  /** Localised tooltip text for each day, by index. */
  labels: string[];
  /** Localised accessible name of the whole grid, e.g. the yearly total. */
  summary: string;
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
 * The day cells of the activity heatmap. The cells are not focusable: with
 * hundreds of them, a keyboard or screen reader user would have to walk through
 * each one. The grid is one image with a single summary label instead, and the
 * cells are hidden from assistive tech. The tooltip is for pointer and touch
 * users only. One shared tooltip follows the active cell, clamped to the
 * viewport and placed out of flow so it never shifts the layout or overflows on
 * mobile.
 */
export default function ActivityGrid({
  days,
  labels,
  summary,
}: ActivityGridProps) {
  const weeks = Math.ceil(days.length / 7);
  const [active, setActive] = useState<ActiveDay | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const show = (index: number, target: HTMLElement) => {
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
      <div
        role="img"
        aria-label={summary}
        className="grid auto-cols-fr grid-flow-col grid-rows-7 gap-[3px]"
      >
        {days.map((entry, index) => (
          <div
            key={entry.date}
            aria-hidden="true"
            onMouseEnter={(event) => show(index, event.currentTarget)}
            onMouseLeave={() => hide(index)}
            onClick={(event) => show(index, event.currentTarget)}
            className={cn(
              "hover:ring-ink/40 aspect-square cursor-default rounded-[2px] transition-shadow hover:ring-1",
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
