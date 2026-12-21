import { getContributionCalendar } from "@/lib/github";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

import { aaimeraud } from "./aaimeraud.data";
import {
  sampleActivity,
  sampleActivityTotal,
  type ActivityDay,
} from "./activity.data";

export type Activity = {
  days: ActivityDay[];
  total: number;
  /** True when the generated sample stands in for GitHub's data. */
  isSample: boolean;
};

/** Zero stays neutral. */
type LevelThresholds = { q1: number; median: number; q3: number };

/**
 * Quartiles of the active days: each colour level then covers about a quarter
 * of them, so one outlier day does not wash out the rest of the year.
 */
function levelThresholds(contributions: { count: number }[]) {
  const counts = contributions
    .map((day) => day.count)
    .filter((count) => count > 0)
    .sort((a, b) => a - b);
  if (counts.length === 0) return null;
  const at = (share: number) => counts[Math.floor((counts.length - 1) * share)];
  return { q1: at(0.25), median: at(0.5), q3: at(0.75) };
}

function toLevel(
  count: number,
  thresholds: LevelThresholds | null,
): ActivityDay["level"] {
  if (count <= 0 || !thresholds) return 0;
  if (count <= thresholds.q1) return 1;
  if (count <= thresholds.median) return 2;
  if (count <= thresholds.q3) return 3;
  return 4;
}

const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/**
 * The grid draws whole Sunday-to-Saturday weeks so every column is seven cells
 * tall. GitHub's calendar can start or end mid-week, so the edges are padded
 * with zero-contribution days.
 */
function toWeeks(contributions: { date: string; count: number }[]) {
  const counts = new Map(contributions.map((day) => [day.date, day.count]));
  const start = new Date(`${contributions[0].date}T00:00:00Z`);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  const end = new Date(
    `${contributions[contributions.length - 1].date}T00:00:00Z`,
  );
  end.setUTCDate(end.getUTCDate() + (6 - end.getUTCDay()));

  const thresholds = levelThresholds(contributions);
  const days: ActivityDay[] = [];
  for (
    const cursor = new Date(start);
    cursor <= end;
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  ) {
    const date = isoDate(cursor);
    const count = counts.get(date) ?? 0;
    days.push({ date, count, level: toLevel(count, thresholds) });
  }
  return days;
}

/**
 * The activity heatmap: real GitHub contributions when a token is configured
 * and the API answers, the generated sample otherwise.
 */
export async function getActivity(): Promise<Activity> {
  const contributions = await getContributionCalendar(
    aaimeraud.profile.username,
  );

  if (contributions && contributions.length > 0) {
    return {
      days: toWeeks(contributions),
      total: contributions.reduce((sum, day) => sum + day.count, 0),
      isSample: false,
    };
  }

  return { days: sampleActivity, total: sampleActivityTotal, isSample: true };
}

/**
 * Every day's tooltip text: its contribution count and localised date. Screen
 * readers do not read these (the grid has one summary label), so the wording
 * is for mouse and touch users. GitHub counts commits, pull requests, issues
 * and reviews, so the wording stays "contributions". Zero and one get their own
 * phrasing.
 */
export function getActivityLabels(
  days: ActivityDay[],
  locale: Locale,
): string[] {
  const { cell } = getDictionary(locale).activity;
  const fullDate = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return days.map((entry) => {
    const date = fullDate.format(new Date(entry.date));
    const template =
      entry.count === 0
        ? cell.zero
        : entry.count === 1
          ? cell.one
          : cell.many;
    return template
      .replace("{count}", String(entry.count))
      .replace("{date}", date);
  });
}
