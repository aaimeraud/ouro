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

  // A month label sits above the first week that starts in that month.
  const months = Array.from({ length: weeks }, (_, week) => {
    const first = new Date(activity[week * 7].date);
    const previous = week > 0 ? new Date(activity[(week - 1) * 7].date) : null;
    return !previous || previous.getUTCMonth() !== first.getUTCMonth()
      ? month.format(first).replace(".", "")
      : null;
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

      <div className="border-line bg-surface overflow-x-auto rounded-lg border p-4">
        <div className="min-w-[30rem]">
          <div
            className="text-ink-muted mb-1.5 grid gap-[3px] font-mono text-[10px]"
            style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
            aria-hidden
          >
            {months.map((label, week) => (
              <span key={week} className="overflow-visible whitespace-nowrap">
                {week < weeks - 2 ? label : null}
              </span>
            ))}
          </div>
          <div
            className="grid grid-flow-col grid-rows-7 gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
          >
            {activity.map((entry) => (
              <span
                key={entry.date}
                title={`${entry.count} ${t.cell} ${day.format(new Date(entry.date))}`}
                className={cn(
                  "hover:ring-ink/40 aspect-square rounded-[2px] transition-shadow hover:ring-1",
                  levelStyles[entry.level],
                )}
              />
            ))}
          </div>
        </div>

        <div className="text-ink-muted mt-3 flex items-center justify-between font-mono text-[10px]">
          <span>{t.sample}</span>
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
    </section>
  );
};

export default Activity;
