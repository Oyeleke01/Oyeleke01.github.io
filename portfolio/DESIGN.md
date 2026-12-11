# Design language

Calm, typographic and data-literate. The site should read like a well-kept lab notebook: lots of white space, one accent colour, and numbers set in monospace so they look like results.

## Principles

These come from what strong data science portfolios have in common: a clear problem, method and measured result for each project, code one click away, and a layout a recruiter can scan in seconds.

1. **Numbers first.** Every project leads with its key metrics in a dedicated panel.
2. **Honest by design.** Weak results are shown and labelled, not hidden. This is the personality of the site.
3. **One accent.** Indigo marks interaction and emphasis. Everything else is neutral.
4. **Type does the work.** Few boxes, strong hierarchy, generous spacing.
5. **Motion is feedback.** Subtle reveals and hovers, all disabled for `prefers-reduced-motion`.

## Colour

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#fbfbf9` | `#0b0c0f` | Page |
| `--surface` | `#ffffff` | `#12141a` | Cards |
| `--surface-2` | `#f4f4ef` | `#181b23` | Tinted sections, metric panels |
| `--ink` | `#15171c` | `#edeef2` | Headings, body |
| `--ink-2` | `#474e5c` | `#aab0bd` | Secondary text |
| `--ink-3` | `#646b79` | `#7e8696` | Labels, captions |
| `--line` | `#e7e6e0` | `#22252e` | Borders |
| `--accent` | `#4338ca` | `#8b8cff` | Links, buttons, emphasis |
| `--good` | `#0f7b5f` | `#4fd1a5` | Status dot |

## Typography

- **Inter** for text, **JetBrains Mono** for labels, numbers and tags.
- Display: fluid 2.5 to 4.75rem, weight 600, tracking -0.035em. Section titles: fluid 1.75 to 2.5rem.
- Body 1rem at 1.65 line height. Small text 0.875rem. Labels 0.75rem, uppercase, 0.08em tracking.

## Space, shape, motion

- 4px-based spacing scale (`--s-1` to `--s-9`). Container 68rem.
- Radii: 8px (small), 12px, 18px (cards), pill (chips, buttons).
- Borders 1px, almost no shadow; a soft shadow appears only on card hover.
- Easing `cubic-bezier(0.2, 0.7, 0.2, 1)`, durations 150ms, 350ms, 700ms.

## Signature elements

- **Model card** in the hero: a summary of you formatted like an ML model card.
- **Case-study cards**: narrative on the left (problem, approach, outcome), results on the right (metrics, stack, links).
- **Mono labels** (`01 / Selected work`) as section markers.
- **Dot grid** behind the hero, fading out.

## Changing the look

Edit `src/styles/tokens.css`. To try another accent, change `--accent`, `--accent-soft` and the dark-mode equivalents; contrast should stay at 4.5:1 or better against `--bg` and `--surface`.
