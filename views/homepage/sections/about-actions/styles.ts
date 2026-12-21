import { cn } from "cn";

/** Shared look for the action buttons */
export const actionButtonStyles = cn(
  "bg-neutral-800 border w-full md:flex-1 px-6 py-2 text-neutral-200 border-neutral-700 hover:cursor-pointer",
);

/** Quieter variant used by the redesigned homepage: hairline border, palette colours. */
export const quietActionStyles = cn(
  "h-8 w-auto flex-none md:w-auto md:flex-none gap-1.5 rounded-md border-line bg-surface px-3 text-[13px] font-normal text-ink",
  "hover:cursor-pointer hover:border-brand/30 hover:bg-surface hover:text-brand",
  "focus-visible:outline-2 focus-visible:outline-brand",
);

/** Icon-only controls at the top of every page: PDF, language and theme. */
export const iconButtonStyles = cn(
  "grid size-8 cursor-pointer place-items-center rounded-md text-ink-muted transition-colors",
  "hover:bg-ink/5 hover:text-ink aria-expanded:bg-ink/5 aria-expanded:text-ink",
  "focus-visible:outline-2 focus-visible:outline-brand",
);
