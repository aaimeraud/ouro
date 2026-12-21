import { activity, activityTotal } from "@/lib/data/activity.data";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "cn";

type ActivityProps = {
  locale: Locale;
};

/** One accent colour, stronger as the day gets busier. Level 0 stays neutral. */
const levelStyles = [
  "bg-ink/[0.07]",
  "bg-heat/30",
  "bg-heat/55",
  "bg-heat/80",
  "bg-heat",
] as const;

/**
 * How many recent weeks fit, by width of the card (container queries). Older weeks
 * are hidden instead of shrinking the cells or scrolling: a cell never gets
 * smaller than about 7px. `cell` hides weeks, `period` shows the matching caption.
 */
const FULL_FROM = 39;
const hiddenWeekStyles = (weeksAgo: number) => {
  if (weeksAgo >= FULL_FROM) return "hidden @[34rem]:block";
  if (weeksAgo >= 26) return "hidden @[26rem]:block";
  if (weeksAgo >= 20) return "hidden @[18rem]:block";
  return "";
};
const periods = [
  { weeks: 20, style: "@[18rem]:hidden" },
  { weeks: 26, style: "hidden @[18rem]:inline @[26rem]:hidden" },
  { weeks: FULL_FROM, style: "hidden @[26rem]:inline @[34rem]:hidden" },
];

const Activity = ({ locale }: ActivityProps) => {
  const t = getDictionary(locale).activity;
  const weeks = Math.ceil(activity.length / 7);
  const month = new Intl.DateTimeFormat(locale, {
    month: "short",
    timeZone: "UTC",
  });
  const day = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });

  // A month label sits above the first column showing that month: the week
  // holding the 1st (as on GitHub), plus the opening column for a month the
  // grid starts in after its 1st.
  const months = Array.from({ length: weeks }, (_, week) => {
    const first = new Date(activity[week * 7].date);
    const last = new Date(
      activity[Math.min(week * 7 + 6, activity.length - 1)].date,
    );
    const crosses = first.getUTCMonth() !== last.getUTCMonth();
    if (week > 0 && !crosses && first.getUTCDate() !== 1) return null;
    return month.format(crosses ? last : first).replace(".", "");
  });

  return (
    <section className="rule-top flex flex-col gap-3 py-10">
      <div className="text-ink-muted flex items-baseline justify-between gap-4 font-mono text-xs">
        <h2>{t.title}</h2>
        <p>
          <span className="text-ink tabular-nums">{activityTotal}</span>{" "}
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
          <div className="grid auto-cols-fr grid-flow-col grid-rows-7 gap-[3px]">
            {activity.map((entry, index) => (
              <span
                key={entry.date}
                title={`${entry.count} ${t.cell} ${day.format(new Date(entry.date))}`}
                className={cn(
                  "hover:ring-ink/40 aspect-square rounded-[2px] transition-shadow hover:ring-1",
                  levelStyles[entry.level],
                  hiddenWeekStyles(weeks - 1 - Math.floor(index / 7)),
                )}
              />
            ))}
          </div>

          <div className="text-ink-muted mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[10px]">
            <span>
              {/* The total above covers the year, so say when the grid shows less */}
              {periods.map(({ weeks: shown, style }) => (
                <span key={shown} className={style}>
                  {t.lastWeeks.replace("{weeks}", String(shown))} ·{" "}
                </span>
              ))}
              {t.sample}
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
