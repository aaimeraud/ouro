import type { TagLook } from "@/components/custom/tag-styles";
import type { CSSProperties } from "react";

/**
 * A tag: optional logo and mono label on a see-through tint of the tag's colour.
 * Used by the project panel and by the skills on /cv. The text keeps the same hue,
 * but its lightness (the "l" of oklch) is capped so it stays readable on the
 * light paper and on the dark one, whatever the colour.
 */
export default function TechTag({
  label,
  color,
  Icon,
}: TagLook & {
  label: string;
}) {
  return (
    <span
      style={{ "--tag": color } as CSSProperties}
      className="inline-flex h-6 items-center gap-1.5 rounded-md bg-(--tag)/15 px-2 font-mono text-xs text-[oklch(from_var(--tag)_min(l,0.45)_c_h)] dark:text-[oklch(from_var(--tag)_max(l,0.78)_c_h)]"
    >
      {Icon && <Icon className="size-3.5 shrink-0" />}
      {label}
    </span>
  );
}
