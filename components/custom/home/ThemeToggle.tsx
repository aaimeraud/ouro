"use client";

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
    <button
      type="button"
      onClick={toggle}
      className="text-ink-muted hover:bg-ink/5 hover:text-ink focus-visible:outline-brand grid size-8 place-items-center rounded-md transition-colors focus-visible:outline-2"
    >
      <Moon className="size-4 dark:hidden" aria-hidden />
      <Sun className="hidden size-4 dark:block" aria-hidden />
      <span className="sr-only dark:hidden">{toDark}</span>
      <span className="sr-only hidden dark:inline">{toLight}</span>
    </button>
  );
}
