"use client";

import { Button } from "@/components/ui/button";
import {
  iconButtonStyles,
  quietActionStyles,
} from "@/views/homepage/sections/about-actions/styles";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import type { ComponentProps } from "react";

type ActionButtonProps =
  | ({ variant: "quiet"; className?: string } & Omit<
      ComponentProps<typeof Button>,
      "variant" | "size" | "className"
    >)
  | ({ variant: "icon" } & useRender.ComponentProps<"button">);

/**
 * The site's two buttons: "quiet" (hairline border, a label) and "icon" (a
 * square control with no frame, which needs an accessible name).
 * `render` swaps the element, e.g. for a link.
 */
export default function ActionButton(props: ActionButtonProps) {
  if (props.variant === "icon") return <IconButton {...props} />;

  const { className, ...buttonProps } = props;
  return (
    <Button
      {...buttonProps}
      variant="default"
      className={cn(quietActionStyles, className)}
    />
  );
}

// Not a Base UI Button: that one adds role="button" to links.
function IconButton({
  render,
  className,
  ...props
}: Extract<ActionButtonProps, { variant: "icon" }>) {
  return useRender({
    defaultTagName: "button",
    render,
    props: {
      ...props,
      variant: undefined,
      className: cn(iconButtonStyles, className),
    },
  });
}
