/**
 * Sample GitHub activity for the redesign prototype.
 *
 * The values are generated, not fetched: they stand in for the activity
 * heatmap when no GitHub token is configured or the API call fails. The
 * generator is seeded, so every fallback renders the same grid.
 */

export type ActivityDay = {
  /** ISO date, e.g. "2026-03-14" */
  date: string;
  count: number;
  /** 0 = no contribution, 4 = busiest days */
  level: 0 | 1 | 2 | 3 | 4;
};

/** Last day of the sample (a Saturday, so the grid ends on a full week). */
const END = new Date(Date.UTC(2026, 11, 19));
const WEEKS = 53;

/** Small seeded PRNG (mulberry32): same seed, same sequence. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function toLevel(count: number): ActivityDay["level"] {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

function generate(): ActivityDay[] {
  const random = seeded(550);
  const days: ActivityDay[] = [];
  const total = WEEKS * 7;

  for (let i = 0; i < total; i++) {
    const date = new Date(END);
    date.setUTCDate(END.getUTCDate() - (total - 1 - i));
    const weekday = date.getUTCDay();
    const week = Math.floor(i / 7);

    // Busier stretches when a project is in full swing, quieter in August.
    const burst = Math.sin(week / 4.2) * 0.5 + 0.5;
    const summer = date.getUTCMonth() === 7 ? 0.35 : 1;
    const weekend = weekday === 0 || weekday === 6 ? 0.45 : 1;
    const growth = 0.55 + week / WEEKS / 1.6;
    const intensity = burst * summer * weekend * growth;

    const active = random() < 0.25 + intensity * 0.7;
    const count = active ? Math.round(random() * 13 * intensity) : 0;

    days.push({
      date: date.toISOString().slice(0, 10),
      count,
      level: toLevel(count),
    });
  }

  return days;
}

export const sampleActivity = generate();

export const sampleActivityTotal = sampleActivity.reduce(
  (sum, day) => sum + day.count,
  0,
);
