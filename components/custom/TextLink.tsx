import { cn } from "cn";
import Link from "next/link";
import type { ComponentProps } from "react";

type TextLinkProps = ComponentProps<"a"> & {
  href: string;
  /** Pass `Link` for a page of this site, so it changes without a full reload */
  as?: "a" | typeof Link;
};

/** A link inside text: brand colour, faint underline that darkens on hover. */
export default function TextLink({
  as: Tag = "a",
  className,
  ...props
}: TextLinkProps) {
  return (
    <Tag
      {...props}
      className={cn(
        "text-brand decoration-brand/25 hover:decoration-brand font-medium underline underline-offset-4 transition-colors",
        className,
      )}
    />
  );
}
