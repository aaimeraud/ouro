"use client";

import ActionButton from "@/components/custom/ActionButton";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Moon, Sun } from "lucide-react";

type ThemeToggleProps = {
  toLight: string;
  toDark: string;
};

/**
 * Switches between light and dark and remembers the choice.
 * Icons and labels are swapped with the `dark:` variant, so the server render
 * never has to guess the theme.
 */
export default function ThemeToggle({ toLight, toDark }: ThemeToggleProps) {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Private mode: the toggle still works for this visit.
    }
  };

  return (
    <Tooltip>
      <TooltipTrigger render={<ActionButton variant="icon" onClick={toggle} />}>
        <Moon className="size-4 dark:hidden" aria-hidden />
        <Sun className="hidden size-4 dark:block" aria-hidden />
        <span className="sr-only dark:hidden">{toDark}</span>
        <span className="sr-only hidden dark:inline">{toLight}</span>
      </TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={6}>
        <span className="dark:hidden">{toDark}</span>
        <span className="hidden dark:inline">{toLight}</span>
      </TooltipContent>
    </Tooltip>
  );
}
