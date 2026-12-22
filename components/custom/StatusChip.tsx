import { cn } from "cn";
import type { ReactNode } from "react";

/** A status (open to work, in progress): a dot and a label on a tint of `info`. */
export default function StatusChip({
  as: Tag = "span",
  className,
  children,
}: {
  as?: "span" | "p";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "bg-info/10 text-info inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[11px]",
        className,
      )}
    >
      <span className="bg-info size-1.5 rounded-full" aria-hidden />
      {children}
    </Tag>
  );
}
