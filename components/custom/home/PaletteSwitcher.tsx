"use client";

import { cn } from "cn";
import { useSyncExternalStore } from "react";

/**
 * Prototype-only control to compare the palettes on the real page.
 * Remove it (and the data-palette blocks in core.css) once a palette is chosen.
 */
const palettes = [
  {
    id: "tomette",
    name: "Encre & tomette",
    colors: ["#1f2c4c", "#c4553a", "#3f7d53"],
  },
  {
    id: "lagune",
    name: "Graphite & vert d'eau",
    colors: ["#25292d", "#13968a", "#b8760f"],
  },
  {
    id: "citron",
    name: "Bleu de travail & citron",
    colors: ["#1d4f8c", "#b39500", "#c9483b"],
  },
  {
    id: "foret",
    name: "Forêt & abricot",
    colors: ["#1f4b3b", "#dc7633", "#2f7fb0"],
  },
  {
    id: "cafe",
    name: "Café & bleu canard",
    colors: ["#4a3224", "#1d7889", "#b5596d"],
  },
] as const;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-palette"],
  });
  return () => observer.disconnect();
}

const getPalette = () => document.documentElement.dataset.palette ?? "tomette";

export default function PaletteSwitcher() {
  const current = useSyncExternalStore(subscribe, getPalette, () => "tomette");
  const active =
    palettes.find((palette) => palette.id === current) ?? palettes[0];

  const choose = (id: string) => {
    document.documentElement.setAttribute("data-palette", id);
    try {
      localStorage.setItem("palette", id);
    } catch {
      // Private mode: the choice lasts for this visit.
    }
  };

  return (
    <div className="border-line bg-surface/90 fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border py-1.5 pr-1.5 pl-4 shadow-lg shadow-black/5 backdrop-blur">
      <span className="text-ink-muted font-mono text-[11px] whitespace-nowrap">
        prototype · <span className="text-ink">{active.name}</span>
      </span>
      <div className="flex gap-1" role="radiogroup" aria-label="Palette">
        {palettes.map((palette) => (
          <button
            key={palette.id}
            type="button"
            role="radio"
            aria-checked={palette.id === current}
            aria-label={palette.name}
            title={palette.name}
            onClick={() => choose(palette.id)}
            className={cn(
              "flex size-7 items-center justify-center rounded-full transition-colors",
              palette.id === current ? "bg-ink/10" : "hover:bg-ink/5",
            )}
          >
            <span className="flex size-4 overflow-hidden rounded-full ring-1 ring-black/10">
              {palette.colors.map((color) => (
                <span
                  key={color}
                  className="h-full flex-1"
                  style={{ background: color }}
                />
              ))}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
