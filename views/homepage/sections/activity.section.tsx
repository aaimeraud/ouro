import ActivityGrid from "@/components/custom/home/ActivityGrid";
import {
  hiddenWeekStyles,
  levelStyles,
  periods,
} from "@/components/custom/home/activity-styles";
import { getActivity, getActivityLabels } from "@/lib/data/activity";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import type { CSSProperties } from "react";
import { cn } from "cn";

type ActivityProps = {
  locale: Locale;
};

const Activity = async ({ locale }: ActivityProps) => {
  const t = getDictionary(locale).activity;
  const { days, total, isSample } = await getActivity();
  const weeks = Math.ceil(days.length / 7);
  const month = new Intl.DateTimeFormat(locale, {
    month: "short",
    timeZone: "UTC",
  });

  const labels = getActivityLabels(days, locale);
  // The one label screen readers get for the whole grid. Each day is hidden
  // from assistive tech, so the total must say it is sample data when it is.
  const summary = `${t.title}: ${total} ${t.contributions}${isSample ? `, ${t.sample}` : ""}`;

  // A month label sits above the first column showing that month: the week
  // holding the 1st, as on GitHub. A month that began before the grid opened
  // (the partial first week) gets none, so no stray December leads the grid.
  const months = Array.from({ length: weeks }, (_, week) => {
    const first = new Date(days[week * 7].date);
    const last = new Date(days[Math.min(week * 7 + 6, days.length - 1)].date);
    const crosses = first.getUTCMonth() !== last.getUTCMonth();
    if (!crosses && first.getUTCDate() !== 1) return null;
    return month.format(crosses ? last : first).replace(".", "");
  });

  return (
    <section
      style={{ "--enter": 2 } as CSSProperties}
      className="page-enter rule-top flex flex-col gap-3 py-10"
    >
      <div className="text-ink-muted flex items-baseline justify-between gap-4 font-mono text-xs">
        <h2>{t.title}</h2>
        <p>
          <span className="text-ink tabular-nums">{total}</span>{" "}
          {t.contributions}
        </p>
      </div>

      <div className="border-line bg-surface rounded-lg border p-4">
        <div className="@container">
          <div
            className="text-ink-muted mb-1.5 grid auto-cols-fr grid-flow-col gap-[3px] font-mono text-[10px]"
            aria-hidden
          >
            {months.map((label, week) => (
              <span
                key={week}
                className={cn(
                  "whitespace-nowrap",
                  hiddenWeekStyles(weeks - 1 - week),
                )}
              >
                {week < weeks - 2 ? label : null}
              </span>
            ))}
          </div>
          <ActivityGrid days={days} labels={labels} summary={summary} />

          <div className="text-ink-muted mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[10px]">
            <span>
              {/* The total above covers the year, so say when the grid shows less */}
              {periods.map(({ weeks: shown, style }) => (
                <span key={shown} className={style}>
                  {t.lastWeeks.replace("{weeks}", String(shown))}
                  {isSample ? " · " : null}
                </span>
              ))}
              {isSample ? t.sample : null}
            </span>
            <span className="flex items-center gap-[3px]">
              {t.less}
              {levelStyles.map((style) => (
                <span
                  key={style}
                  className={cn("mx-px size-2 rounded-[2px]", style)}
                />
              ))}
              {t.more}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Activity;
