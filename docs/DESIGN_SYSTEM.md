# Design system

The visual rules of the portfolio: warm paper, a narrow ruled column, a few
colours with one job each. It describes what the site does today. The source of
truth for colours, fonts and radii is `app/core.css`.

## Colours

The palette is "Café & bleu canard" (coffee and teal). Each colour has a light
value and a dark value, switched by the `.dark` class on `<html>`. Use the
Tailwind name (`text-ink`, `bg-surface`, `border-line`), never the hex value.

| Name        | Light     | Dark      | Role                                               |
| ----------- | --------- | --------- | -------------------------------------------------- |
| `paper`     | `#f3eee6` | `#151312` | Page and side sheet background                     |
| `surface`   | `#f8f4ee` | `#1b1817` | Cards, menus, chat log, quiet buttons              |
| `ink`       | `#2e2a28` | `#e0dad6` | Body text, help bubbles (as background)            |
| `ink-muted` | `#6f655e` | `#928a86` | Secondary text, labels, icons                      |
| `line`      | `#e2d9ce` | `#2b2624` | Borders and rules                                  |
| `brand`     | `#4a3224` | `#e6d2c3` | Name, titles, links, focus, the visitor's messages |
| `heat`      | `#1d7889` | `#3cb0c4` | Accent: activity heatmap, CV bullets and chevrons  |
| `info`      | `#a14d60` | `#e59aab` | Status: open to work, in progress, live            |

- Everything that is not `brand`, `heat` or `info` stays neutral, so that those
  three keep their meaning.
- `heat` also tints the text selection.
- Shades come from opacity (`bg-ink/5`, `decoration-brand/25`, `bg-info/10`),
  not from new colours.
- Body text stays above a 4.5:1 contrast ratio. Do not lay a fixed fade over the
  page: it lowers the contrast of the text under it.

### shadcn variables

The primitives in `components/ui/` read shadcn variables. `app/core.css` wires
them to the palette, so never edit a primitive to change its colours.

| shadcn variable                                       | Palette                            |
| ----------------------------------------------------- | ---------------------------------- |
| `background`                                          | `paper`                            |
| `foreground`, `card-foreground`, `popover-foreground` | `ink`                              |
| `card`, `popover`                                     | `surface`                          |
| `primary`, `ring`                                     | `brand`                            |
| `primary-foreground`                                  | `paper`                            |
| `secondary`, `muted`, `accent`                        | `ink` at 7%                        |
| `secondary-foreground`, `accent-foreground`           | `ink`                              |
| `muted-foreground`                                    | `ink-muted`                        |
| `border`, `input`                                     | `line`                             |
| `chart-1` to `chart-5`                                | `heat` steps, then `ink` at 7%     |
| `sidebar-*`                                           | Same roles as above                |
| `destructive`                                         | shadcn red (see colour exceptions) |

`--border` is also the default colour of every border (`* { border-border }`).

## Text

| Font             | Class       | Use                                    |
| ---------------- | ----------- | -------------------------------------- |
| Allo             | `font-sans` | Everything by default                  |
| Geist Mono (400) | `font-mono` | Section labels, dates, metadata, chips |

| Style                 | Classes                                               |
| --------------------- | ----------------------------------------------------- |
| Name on the homepage  | `text-[22px] font-semibold tracking-tight text-brand` |
| Full name beside it   | `text-sm text-ink-muted`                              |
| Sub-page title        | `text-4xl font-semibold tracking-tight text-brand`    |
| Project title (sheet) | `text-4xl sm:text-5xl font-semibold tracking-tight`   |
| Body                  | `text-[15px] leading-relaxed text-ink`                |
| Secondary             | `text-sm text-ink-muted`                              |
| Section label         | `font-mono text-xs text-ink-muted`                    |
| Small captions        | `font-mono text-[11px]` or `text-[10px]`              |

## Radii

The base is `--radius: 0.625rem`.

| Class           | Use                                          |
| --------------- | -------------------------------------------- |
| `rounded-[2px]` | Heatmap cells                                |
| `rounded-md`    | Rows, buttons, tags, help bubbles            |
| `rounded-lg`    | Cards, menus, chat frame, side sheet, images |
| `rounded-xl`    | Portrait                                     |
| `rounded-2xl`   | Chat bubbles and suggested questions         |
| `rounded-full`  | Status chips and dots                        |

## Spacing

Spacing follows the Tailwind scale.

- Page column: 700px at most, `px-6`, then `sm:px-10`.
- Sections: `py-10`, separated by `rule-top` (a hairline). Inside a section,
  `gap-3` on the homepage and `gap-4` on sub-pages.
- Clickable rows: `px-3 py-2.5`, with `-mx-3` so their text stays aligned with
  the column.
- Small controls: icon buttons are `size-8`; `gap-1` to `gap-2` between them.

## Animations

| Animation       | Timing                                                       |
| --------------- | ------------------------------------------------------------ |
| Page arrival    | `page-enter`: fade and rise, 600ms, 150ms per `--enter` step |
| Side sheet      | `ease-sheet` (a soft spring), 500ms                          |
| Hover and focus | `transition-colors`, default or `duration-200`               |
| Chat message    | Fade and rise, 200ms, after 700ms of typing dots             |

New movement goes behind `motion-safe:` or a
`prefers-reduced-motion: no-preference` query. Some existing fades do not yet:
help bubbles, menus, the side sheet content and the pulsing typing dots (the
dots are skipped when reduced motion is on).

## Keyboard focus

- Custom controls: `focus-visible:outline-2 focus-visible:outline-brand`.
- Inside a scrolling frame, pull the outline in with
  `focus-visible:-outline-offset-2`.
- Elements without their own style keep the browser outline, tinted with `ring`
  (`brand` at 50%). `components/ui/button` adds a `ring` halo.
- Never remove an outline without giving another visible focus style.

## Scrollbars

Two kinds, both with an `ink-muted` thumb, in light and dark.

- **Frames inside the page** (chat log, project side sheet): `ScrollArea`
  (`components/custom/ScrollArea.tsx`, built on Base UI Scroll Area). A thin
  rounded thumb on an `ink` 5% track, drawn over the content's padding and shown
  only when there is something to scroll.
- **Page and menus**: the browser's own scrollbar, coloured by
  `scrollbar-color` on `html`. Its width and shape differ between browsers.
  Safari only applies the colour since version 26.2, and macOS may hide the bar
  until you scroll. Both are accepted.

`scrollbar-color` is inherited, and it takes precedence over
`::-webkit-scrollbar` styles, so do not add those.

## Colour exceptions

Colours outside the palette that are allowed:

- Technology logos and project tags, in their brand's colour
  (`components/custom/tag-styles.ts`, rendered by `TechTag`).
- Black shadows, hairlines and veils (`shadow-black/5`, `ring-black/5`, the
  dark sheet backdrop `bg-black/50`).

Still in the code, not to be copied:

- The shadcn red behind `destructive`: the palette has no error colour, and the
  site shows no error state.

## Which component when

| Need                        | Use                                                               |
| --------------------------- | ----------------------------------------------------------------- |
| Page frame                  | `PageShell`                                                       |
| Sub-page header and section | `SubpageNav`, `SubpageSection`, `subpageStyles`                   |
| Language and theme controls | `PageControls`                                                    |
| Action button               | `ActionButton variant="quiet"`                                    |
| Icon-only button            | `ActionButton variant="icon"`, with an `aria-label` and a tooltip |
| Text link                   | `TextLink`; `MaybeLink` if the URL may be absent                  |
| Short hint on hover/focus   | `components/ui/tooltip`                                           |
| Short list of choices       | `components/ui/dropdown-menu`                                     |
| Technology or domain tag    | `TechTag`, with `tag-styles.ts`                                   |
| Status (open, in progress)  | `StatusChip`                                                      |
| Scrolling frame             | `ScrollArea`; put `ref`, `role` and `tabIndex` on it              |
| Project list and details    | `ProjectList` (rows and side sheet)                               |
| Questions and answers       | `FaqChat`                                                         |
| Expandable CV row           | `CvCollapsibleRow`                                                |
| Job or degree on the CV     | `CvEntryItem` (uses `CvCollapsibleRow`)                           |

- A tooltip is never the only place for information: touch screens have no hover.
- Do not edit `components/ui/` by hand. Style it from the caller or through the
  variables above.
