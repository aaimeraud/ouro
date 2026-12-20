import { cn } from "cn";

/** Shared look for the three action buttons */
export const actionButtonStyles = cn(
  "bg-neutral-800 border w-full md:flex-1 px-6 py-2 text-neutral-200 border-neutral-700 hover:cursor-pointer",
);

/** Quieter variant used by the redesigned homepage: hairline border, palette colours. */
export const quietActionStyles = cn(
  "h-8 w-auto flex-none md:w-auto md:flex-none gap-1.5 rounded-md border-line bg-surface px-3 text-[13px] font-normal text-ink",
  "hover:cursor-pointer hover:border-brand/30 hover:bg-surface hover:text-brand",
  "focus-visible:outline-2 focus-visible:outline-brand",
);
