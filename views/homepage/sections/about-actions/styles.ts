import { cn } from "cn";

/* The looks behind components/custom/ActionButton: use the component, not these. */

/** "quiet" variant: hairline border, palette colours. */
export const quietActionStyles = cn(
  "h-8 w-auto flex-none gap-1.5 rounded-md border-line bg-surface px-3 py-2 text-[13px] font-normal text-ink",
  "hover:cursor-pointer hover:border-brand/30 hover:bg-surface hover:text-brand",
  "focus-visible:outline-2 focus-visible:outline-brand",
);

/** "icon" variant: the controls at the top of every page and on the project sheet. */
export const iconButtonStyles = cn(
  "grid size-8 cursor-pointer place-items-center rounded-md text-ink-muted transition-colors",
  "hover:bg-ink/5 hover:text-ink aria-expanded:bg-ink/5 aria-expanded:text-ink",
  "focus-visible:outline-2 focus-visible:outline-brand",
);
