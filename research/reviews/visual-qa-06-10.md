# Visual QA — contact sheets 06–10

**Scope:** templates 126–250, `dist/sheets-1000/sheet-06.jpg` through `sheet-10.jpg`.
**Method:** opened and inspected all five 1920×1230 contact-sheet images at pixel level, then opened individual PNGs for every suspected defect. Each sheet is a 5×5 grid with the template ID printed below each tile. This is thumbnail evidence rendered at `durationInFrames × 0.55`; animation-only intermediate states are called out as such.
**Coverage:** 5 sheets × 25 tiles = 125/125 tiles inspected.

## Coverage map

| Sheet | Ordinal range | Registry range | Tiles | Result |
|---|---:|---|---:|---|
| 06 | 126–150 | `event-*`, `intro-*`, `chart-animations-*` | 25 | Findings below; remaining tiles pass at contact-sheet resolution |
| 07 | 151–175 | `cinematic-credits-*`, `code-product-demos-*`, countdown tail | 25 | Findings below; remaining tiles pass |
| 08 | 176–200 | countdown tail, `creator-ugc-*`, `cursor-demos-*` | 25 | Findings below; remaining tiles pass |
| 09 | 201–225 | `dashboards-*`, all 10 `dataviz-*`, DJ visuals prefix | 25 | All 10 `dataviz-*` variants fail visual differentiation in this render |
| 10 | 226–250 | DJ visuals tail, `documentary-frames-*`, `ecommerce-ads-*` | 25 | Findings below; remaining tiles pass |

All registry IDs in the stated ranges were present and legible in the contact-sheet labels; no blank/crash/error overlay was observed in the unflagged tiles.

## Blocking / major findings

### 1. Event layouts are clipped at the composition edges

- **`event-webinar-date-chip`** — the individual PNG shows the headline beginning off the left edge (`…ter AI Workflows`); the left side of the title is absent.
- **`event-countdown-hybrid`** — split layout is visibly cropped on both sides: the left countdown has its leading content cut off and the right title reads only `Doors Are O…`.
- **`event-ticket-stub-perforated`** — the title starts off-canvas (`…t Cinema Club`) and the left-side time content is also clipped.

**Severity:** major; default thumbnail does not communicate the full headline/event information.
**Suggested fix:** constrain headline/card transforms to the composition bounds; add measured text wrapping or smaller responsive type for the default strings. Re-render at the 55% thumbnail frame and a late frame.

### 2. `dataviz-*` variants are visually dispatched to the same generic report

The ten tiles `dataviz-bar-race`, `dataviz-donut-kpi`, `dataviz-dual-comparison`, `dataviz-gauge-dial`, `dataviz-kpi-delta`, `dataviz-line-area`, `dataviz-radial-rings`, `dataviz-ranked-bars`, `dataviz-sparkline-dashboard`, and `dataviz-stacked-area` all show the same `Revenue Growth` heading, `Quarterly performance, 2025` subtitle, and a small four-value horizontal line card. The individually opened `dataviz-donut-kpi.png` contains no donut or KPI treatment; it is the same generic line card.

**Severity:** major/P0; ten accepted templates are not visually distinct and at least one named variant is plainly absent. This is either a variant-dispatch regression or stale thumbnails that must be proven stale.
**Suggested fix:** inspect the generated `src/components.ts` dispatch and registry `variant` values, render all ten directly with `node scripts/gate.mjs --only ...`, compare output hashes, then regenerate these ten thumbnails after the dispatch fix. Do not accept based on registry names alone.

### 3. Text clipping/overlap in accepted new families

- **`documentary-frames-photo-caption`** — individual PNG shows the caption beginning off the left edge (`At the edge of the yard` is clipped to `he edge...`); its text/card placement is outside the safe composition area.
- **`ecommerce-ads-size-guide`** — individual PNG has the left `SIZE` content clipped, while the large `Form Tee` title overlaps the table headers/rows. The table is not readable as a size guide.
- **`code-product-demos-diff-review`** — `BEFORE`/`AFTER` labels and red/green annotations overlap the explanatory subtitle; the lower code cards also collide with the text block at the 55% frame.

**Severity:** major for `documentary-frames-photo-caption` and `ecommerce-ads-size-guide`; moderate/major for `code-product-demos-diff-review`.
**Suggested fix:** reserve a text column within the frame, measure/wrap long copy, and keep annotation labels outside subtitle baselines. Re-render after fixing.

## Moderate findings / verify against full animation

- **`intro-line-draw-emblem`** — 55% thumbnail shows the emblem and leading title words entering from outside the left edge; only the tail `AND OBJECTS` is visible. This may be an intentional mid-animation entrance, but verify a late-frame still before acceptance.
- **`intro-spotlight-stage`** — `ENCORE` and `THE SHOW STARTS HERE` are extremely low-contrast on near-black. The intended spotlight is visible, but title legibility is weak. Increase minimum text contrast or verify end-frame exposure.
- **`countdown-neon-glow-digits`** — individual PNG digits are so heavily blurred that the countdown value is difficult to read (`00:02` is only inferable from shapes). If the neon treatment is intentional, retain a sharper core glyph layer.
- **`code-product-demos-error-to-fix`** — the terminal/browser panel rises over and obscures the subtitle line at the 55% frame. Verify the panel's final position and text-safe timing; do not let the explanatory copy remain covered.
- **`ecommerce-ads-review-burst`** — product bottle foreground covers the middle of the testimonial quote, reducing readability.
- **`ecommerce-ads-limited-stock`** — product bottle foreground covers the right half of `Almost gone. Make it yours`; the headline is only partially legible.
- **`dj-set-visuals-artist-id`** — the large `MIRA VALE` name overlaps the `SIGNAL / SOUND / SPACE` line. This reads as a layered identity treatment, but the descriptor is partly hidden; verify intended hierarchy.

## Animation-state note

`countdown-boxed-time-segments` shows overlapping digit layers in the contact sheet. This is a known mid-entrance state at the 55% thumbnail frame rather than a confirmed structural defect; inspect a late-frame still before changing it. Similar partial entrances in `intro-line-draw-emblem` and some code panels should be judged with both midpoint and final-frame renders.

## Passing coverage

At contact-sheet resolution, the remaining inspected tiles had no blank render, fatal-error overlay, obvious off-canvas primary content, or severe contrast failure. In particular, the following complete groups visually passed: `chart-animations-*` (with the separate dispatch concern limited to the preceding original `dataviz-*` group), `cinematic-credits-*`, most countdown variants, `creator-ugc-*`, `cursor-demos-*`, `dashboards-*`, `dj-set-visuals-*` aside from the noted artist-ID overlap, `documentary-frames-*` aside from `photo-caption`, and ecommerce variants aside from the noted overlap/clipping cases.

## Acceptance recommendation

**Conditional FAIL.** The five sheets were fully inspected, but acceptance should wait for: (1) event headline/card bounds fixes, (2) proof/fix of the ten `dataviz-*` dispatches and regenerated thumbnails, and (3) caption/size-guide/code-diff layout fixes. Re-run the targeted render gate plus fresh contact-sheet crops for every fixed ID; verify midpoint and late-frame stills for animation-state findings before promotion.
