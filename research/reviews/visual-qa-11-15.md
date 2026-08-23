# Visual QA — contact sheets 11–15

**Scope:** `dist/sheets-1000/sheet-11.jpg` through `sheet-15.jpg` (registry positions 251–375, 125 thumbnails).

**Method:** Read all five contact sheets at pixel level, using the printed ID labels to map every tile. Spot-checked the highest-risk tiles as individual PNGs in `site/thumbnails/`. The thumbnail renderer uses `frame = floor(durationInFrames * 0.55)`, so findings below distinguish clear structural clipping/overlap from ordinary mid-animation entrances. No product files were edited.

## Coverage

| Sheet | Registry positions | Families | Result |
|---|---:|---|---|
| 11 | 251–275 | `editorial-headlines`, `election-graphics`, first 5 `end-screen-variants` | inspected |
| 12 | 276–300 | remaining `end-screen-variants`, `event-promo`, `explainer-diagrams` | inspected |
| 13 | 301–325 | `fashion-editorial`, `film-trailers`, first 5 `finance-explainers` | inspected |
| 14 | 326–350 | remaining `finance-explainers`, `food-films`, `glitch` | inspected |
| 15 | 351–375 | `gradient`, `icon-stories`, first 5 `infographics` | inspected |

## Acceptance summary

**Conditional fail: 4 families require visual fixes/review before acceptance.**

The remaining 9 families passed this bounded thumbnail review with no blank render, error overlay, obvious malformed geometry, or persistent clipping visible at the inspected frame. `glitch` intentionally uses distortion/scanlines and was not treated as defective merely for being noisy.

## Findings

### P1 — `editorial-headlines`: oversized default headlines clip the canvas

The editorial family repeatedly renders default copy beyond the right and/or bottom composition bounds. This is not a subtle animation entrance: the text glyphs are visibly cut off in the individual 384×216 stills.

Confirmed IDs:

- `editorial-headlines-headline-stack` — `The Quiet Shift...` is cut at the right edge and continues below the canvas.
- `editorial-headlines-section-break` — the oversized `CULTURE` lockup is crowded by the masthead metadata at the right edge.
- `editorial-headlines-pull-quote` — the quote is cut on the right and bottom; the subheading is visibly behind/through the large quote.
- `editorial-headlines-source-card` — `The signal appe...` is clipped by the right edge of the source card.
- `editorial-headlines-editorial-cover` — the large cover headline is clipped on the right and bottom and crosses the issue metadata.
- `editorial-headlines-opinion-frame` — the large italic headline is clipped on the right and bottom.
- `editorial-headlines-fact-check` — the claim text is clipped on the right and bottom.

The `five-stories`, `breaking-strip`, and `closing-index` stills were comparatively coherent. Fix by constraining headline blocks to the actual composition width, wrapping/measuring user copy, and reserving space for masthead/meta layers; then rerender all 10 variants with long and short defaults.

### P1 — `election-graphics`: footer metadata collides with the data visual

The shared footer is rendered at the bottom while several variants place the chart/card beginning in the same lower band. In the stills, `Source`, `Updated`, and the disclaimer visibly sit over candidate labels, chart frames, donut/value text, or map callout content. The disclaimer also wraps into the data area.

Confirmed IDs:

- `election-graphics-results-board`
- `election-graphics-district-grid`
- `election-graphics-turnout-meter`
- `election-graphics-candidate-bars`
- `election-graphics-map-callout`
- `election-graphics-swing-indicator`
- `election-graphics-count-update`
- `election-graphics-coalition-math`
- `election-graphics-results-close`

`election-graphics-provisional-banner` was the only sampled still whose main centered treatment did not show the same collision. Fix by reserving a footer-safe bottom inset (or moving the footer into a dedicated flex/grid row), constraining disclaimer width, and rerendering all 10.

### P1 — `end-screen-variants`: bottom-safe-area overflow in CTA/card layouts

Several end screens put their primary CTA or recommendation card below the 216px thumbnail canvas. Individual stills confirm this is layout overflow, not just a missing pixel from a fade.

Confirmed IDs:

- `end-screen-variants-subscribe-end` — both CTA buttons are cut by the bottom edge.
- `end-screen-variants-watch-next` — the recommendation card and CTA continue below the bottom edge.
- `end-screen-variants-two-up-related` — both related cards extend below the canvas.
- `end-screen-variants-app-end` — the phone and lower CTA are cut at the bottom.
- `end-screen-variants-course-end` — the course panel continues beyond the bottom edge.

The `newsletter-end`, `contact-end`, and `silent-endcard` stills were coherent. Fix with responsive/safe-area sizing (especially fixed card heights and vertical padding), and verify all 10 at the 55% thumbnail frame and final frames.

### P1 — `infographics`: source/footnote line overlays metric cards

All five in-scope `infographics` stills show the common source/footnote line drawn directly over the lower content cards rather than in reserved space:

- `infographics-fact-stack`
- `infographics-icon-stat-grid`
- `infographics-comparison-infographic`
- `infographics-ranked-infographic`
- `infographics-process-infographic`

For example, `Source: quarterly impact report` crosses the fact cards and `Values shown for illustrative use.` crosses the right card; the same collision appears over the comparison/ranking/process panels. This reduces legibility and makes the metadata look like corrupt content. Fix by reserving a footer row / moving the cards upward, and rerender the complete family. Also check long custom `source` and `footnote` strings.

### P1 — `icon-stories-icon-to-pattern`: pattern content is mostly absent from the frame

`icon-stories-icon-to-pattern` shows a largely empty patterned canvas: only clipped/faint fragments are visible in the upper-left corner while the intended repeated icon field is not readable across the frame. This is materially different from the other icon variants and looks like a failed/incorrectly positioned pattern at the captured frame. Check the SVG coordinate/clip behavior and frame-dependent `shift`; ensure the pattern has visible coverage at frame 55% and at its endpoints.

## Passing families

These families received explicit visual PASS for all thumbnails in scope (including variant differentiation and absence of obvious blank/error output):

- `event-promo` (281–290)
- `explainer-diagrams` (291–300); nodes are small by design but visible and no structural failure was seen
- `fashion-editorial` (301–310)
- `film-trailers` (311–320)
- `finance-explainers` (321–330)
- `food-films` (331–340)
- `glitch` (341–350); distortion is intentional and coherent
- `gradient` (351–360)
- `icon-stories` except `icon-stories-icon-to-pattern` (361–370)

## Required follow-up

1. Fix the four P1 families and the icon-pattern variant above.
2. Rerender affected thumbnails at the canonical `frame = 55%` and inspect individual PNGs.
3. Run targeted render smoke for every changed ID, then rerun the full visual review for these families before acceptance.
