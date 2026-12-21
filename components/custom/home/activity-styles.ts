/** One accent colour, stronger as the day gets busier. Level 0 stays neutral. */
export const levelStyles = [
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
export const FULL_FROM = 39;
export const hiddenWeekStyles = (weeksAgo: number) => {
  if (weeksAgo >= FULL_FROM) return "hidden @[34rem]:block";
  if (weeksAgo >= 26) return "hidden @[26rem]:block";
  if (weeksAgo >= 20) return "hidden @[18rem]:block";
  return "";
};
export const periods = [
  { weeks: 20, style: "@[18rem]:hidden" },
  { weeks: 26, style: "hidden @[18rem]:inline @[26rem]:hidden" },
  { weeks: FULL_FROM, style: "hidden @[26rem]:inline @[34rem]:hidden" },
];
