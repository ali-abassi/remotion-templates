# Visual QA — sheets 36–40 (templates 876–1000)

**Date:** 2026-08-22  
**Scope:** `dist/sheets-1000/sheet-36.jpg` through `sheet-40.jpg`  
**Coverage:** 125/125 labeled tiles inspected at pixel level; all five sheets are 1920×1230 and all 125 source thumbnails exist at 800×450 (portrait-safe-zone compositions are intentionally letterboxed in the contact sheet).  
**Method:** direct visual inspection of each contact-sheet tile, followed by direct reads of representative raw PNGs for every finding cluster. This is still-frame evidence from the thumbnail renderer; it does not prove every animation frame. Findings that may be caused by an unfortunate sampled animation frame are explicitly marked for temporal verification.

## Acceptance summary

**FAIL pending polish/re-render.** The sheets contain several clear overlap, clipping, contrast, and blank-thumbnail defects. The largest systemic clusters are:

1. `tables-rankings` subtitle/data vertical collision across all five variants.
2. `transitions` oversized transition labels overflowing and obscuring metadata across all ten variants.
3. `timeline-history` title/subtitle/timeline collisions and off-canvas milestones in most variants.
4. `typography-systems` black-on-dark contrast plus footer/body clipping in most variants.
5. Blank or unusably partial sampled thumbnails in traffic/waveform families.

## Severity-ranked findings

### P0 — blank/unusable rendered thumbnail; acceptance blocker

These tiles contain essentially no readable template content at the sampled thumbnail frame. Verify the renderer's selected frame first; if this is a legitimate animation state, change thumbnail frame selection or add a useful poster frame. If it persists through the clip, fix the engine layout/animation.

- `traffic-updates-incident-card` (ID `0912`): near-white background with only the header and a red line at the bottom; the incident card/content is off-canvas.
- `waveform-stories-chapter-wave` (ID `0973`): only an empty gradient/glow; no chapter, waveform, or readable content.
- `waveform-stories-multi-track` (ID `0978`): only an empty gradient/glow; no tracks, labels, or readable content.

### P1 — clear overlap, clipping, overflow, or unreadable core content

#### `tables-rankings` — shared vertical layout failure (IDs `0876`–`0880`)

- `tables-rankings-feature-matrix` (`0876`): subtitle overlaps the table header; table rows are clipped by the card bottom.
- `tables-rankings-scorecard` (`0877`): subtitle crosses the first metric row; content is crowded against the panel.
- `tables-rankings-delta-table` (`0878`): subtitle overlaps column headers; lower table row is clipped.
- `tables-rankings-top-bottom-split` (`0879`): subtitle overlaps both table headers; lower ranking row is clipped.
- `tables-rankings-table-to-chart` (`0880`): subtitle overlaps the left labels and chart; lower chart rows are clipped.

**Fix:** reserve a fixed vertical block for eyebrow/title/subtitle before rendering the table/chart; move data content below that block, constrain it to the panel, and reduce/scale the title or row density for the 800×450 composition.

#### `transitions` — shared oversized-label overflow (IDs `0921`–`0930`)

All ten transition thumbnails show the large transition-name text extending beyond the composition and crossing the shape/color/motion metadata row. Representative raw evidence: `transition-horizontal-push.png` visibly renders the giant “...horizontal push” label over the metadata and off the left/right edges.

- `transition-horizontal-push` (`0921`)
- `transition-circular-iris` (`0922`)
- `transition-diagonal-slices` (`0923`)
- `transition-pixel-dissolve` (`0924`)
- `transition-clock-wipe` (`0925`)
- `transition-luma-sweep` (`0926`)
- `transition-zoom-through` (`0927`)
- `transition-venetian-blinds` (`0928`)
- `transition-shatter-panels` (`0929`)
- `transition-liquid-bars` (`0930`)

**Fix:** put the transition name in a bounded container with `maxWidth`, `overflow: hidden` only where intentional, and responsive font sizing/wrapping; keep it separate from the metadata row. Re-render every variant after the shared fix.

#### `timeline-history` — title/timeline collision and off-canvas events

- `timeline-history-horizontal-era` (`0891`): the rightmost node/label is clipped at the right edge.
- `timeline-history-vertical-milestones` (`0892`): “Prototype”/description text crosses the title/subtitle and the timeline; left-side milestone copy is clipped.
- `timeline-history-zoom-century` (`0893`): large year watermark dominates the frame and right-side event content is clipped.
- `timeline-history-founder-story` (`0894`): multiple event labels and descriptions collide along the same horizontal line; labels run together.
- `timeline-history-before-during-after` (`0896`): subtitle overlays the tops of the three cards and loses contrast against the cards.
- `timeline-history-parallel-timelines` (`0897`): descriptions/lines and subtitle intersect event labels; text is visibly crowded.
- `timeline-history-anniversary-count` (`0898`): giant `05` obscures the subtitle and supporting copy; footer text is nearly unreadable.
- `timeline-history-event-scrub` (`0900`): subtitle crosses the event-card row; card content is partially clipped.

**Fix:** reserve the header/subtitle region, compute event positions inside safe horizontal bounds, and use per-variant responsive typography/line-height. Keep watermarks behind content at lower opacity and ensure all event labels stay inside the composition.

#### `traffic-updates` — content off-canvas/overlapping in sampled frames

- `traffic-updates-route-status` (`0911`): route/status copy overlaps (“Westbound route…” and “Downtown”) and the status card continues below the frame.
- `traffic-updates-closure-alert` (`0914`): right-side detour copy runs into the divider and is clipped/stacked (`DETOUR|Use`, `Avenue|close`, etc.).
- `traffic-updates-traffic-recap` (`0919`): recap cards are mostly below the visible frame at the sampled thumbnail state.

`traffic-updates-eta-update` (`0913`) also shows the large ETA number cut at the bottom. `traffic-updates-speed-bars` (`0916`) shows only the oversized title and no bars. Verify these two against an interior animation frame before deciding whether the issue is renderer sampling or composition layout.

**Fix:** bound text columns and route-card height; wrap/truncate long detour strings safely; ensure the thumbnail/poster frame occurs after essential content enters, or keep essential content visible at frame 0.

#### `travel-films`

- `travel-films-travel-close` (`0940`): closing title “Until The Next Man…” is cut off at the bottom of the composition.

**Fix:** reduce title size/line height or vertically center the lockup within the safe area; verify the final frame and poster frame.

#### `typography-systems` — systemic contrast and safe-area failures

The following variants use near-black text on dark backgrounds and/or collide with the footer / crop the specimen:

- `typography-systems-scale-reveal` (`0941`): headline/body are visibly truncated with ellipses and the body/footer area is crowded.
- `typography-systems-pairing-showcase` (`0942`): oversized black display text is low contrast, clipped at the bottom, and collides with footer metadata.
- `typography-systems-weight-spectrum` (`0943`): all weight samples are black on dark green; bottom sample and footer overlap.
- `typography-systems-editorial-type` (`0946`): black headline is low contrast on purple; lower copy collides with footer.
- `typography-systems-mono-sans-pair` (`0947`): black sans/display text is low contrast on dark background; lower content is clipped.
- `typography-systems-display-body` (`0948`): black title is low contrast; body copy is cut at the bottom and crosses footer metadata.
- `typography-systems-type-specimen` (`0949`): specimen list runs off the bottom and collides with footer metadata.
- `typography-systems-type-lockup` (`0950`): black lockup is low contrast on dark green.

`typography-systems-grid-type` (`0944`) and `typography-systems-responsive-type` (`0945`) are visually acceptable in this sheet.

**Fix:** derive foreground color from the selected palette (white/light text on dark backgrounds), reserve footer space, constrain specimen rows, and use responsive font sizing. Do not rely on black text over dark procedural palettes.

#### `ui-annotations`

- `ui-annotations-arrow-callouts` (`0951`): headline, numbered callouts, and explanatory copy overlap heavily on the left; the word “obvious” is obscured.
- `ui-annotations-numbered-steps` (`0954`): numbered step pills and step labels cross the headline/explanatory copy; the left stack is unreadable.

**Fix:** give the step/callout rail a dedicated column and vertical flow; offset pills from headline text; wrap the headline and reserve its full height before positioning annotations.

#### `waveform-stories`

- `waveform-stories-voice-quote` (`0972`): large quote is cut at the bottom (“Clarity arrives when…”); the poster frame does not contain the quote.
- `waveform-stories-waveform-to-title` (`0975`): title is clipped at the right (`The Human Sig...`).
- `waveform-stories-speaker-wave` (`0976`): speaker title is cut at the right edge (`Jordan Reye…`); the title lockup does not fit the canvas.

**Fix:** constrain title/quote max widths, wrap or scale long strings, and keep poster text within the safe frame.

#### `website-showcase`

- `website-showcase-landing-page-tour` (`0982`): the browser viewport clips the left side of the headline (`for momentum.`); the page mockup is not contained inside the browser frame.
- `website-showcase-saas-dashboard-tour` (`0987`): dashboard heading and metric cards overflow the right edge (`Know what moves the ne…`, truncated active card).

**Fix:** make mock UI content responsive to the browser frame width, use bounded `overflow`/scaling, and ensure default copy wraps rather than exceeding the mock viewport.

### P2 — polish/temporal verification needed

- `timeline-history-product-evolution` (`0895`): the “NORTHSTAR / ITERATION…” label sits directly across the bar tops; visually crowded even if intentional.
- `timeline-history-future-roadmap` (`0899`) is clean, as are the main `title-card` variants (`0901`–`0910`), `testimonial-cuts` (`0881`–`0890`), most `travel-films`, most `website-showcase`, and `wedding-films` (`0991`–`1000`).
- `traffic-updates` IDs `0913`, `0916`, and `0919` should be checked at an interior frame because the thumbnail currently shows an intro/partial-content state; no definitive static-engine defect is asserted for these three beyond the observed sampled output.
- `vertical-safe-zones` (`0961`–`0970`) intentionally render portrait compositions; black side bars in the 16:9 contact sheet are expected and are not defects.

## Family verdicts

| Family | IDs inspected | Verdict |
|---|---:|---|
| `tables-rankings` | 5 | **FAIL — shared overlap/clipping** |
| `testimonial-cuts` | 10 | PASS |
| `timeline-history` | 10 | **FAIL — repeated layout collisions/clipping** |
| `title-card` | 10 | PASS |
| `traffic-updates` | 10 | **FAIL pending poster/temporal and text-layout fixes** |
| `transitions` | 10 | **FAIL — shared oversized-label overflow** |
| `travel-films` | 10 | **FAIL pending travel-close fix** |
| `typography-systems` | 10 | **FAIL — contrast/clipping cluster** |
| `ui-annotations` | 10 | **FAIL — two unreadable layouts** |
| `vertical-safe-zones` | 10 | PASS (portrait letterboxing expected) |
| `waveform-stories` | 10 | **FAIL — blank/partial/overflow posters** |
| `website-showcase` | 10 | **FAIL pending two mock-viewport fixes** |
| `wedding-films` | 10 | PASS |

## Next actions

1. Fix the shared `tables-rankings`, `transitions`, `timeline-history`, `typography-systems`, `ui-annotations`, `waveform-stories`, and website mock-viewport layout issues.
2. Re-render affected thumbnails at a known representative interior frame; do not accept blank/partial posters based only on a gate still.
3. Re-inspect these five sheets and regenerate the contact sheets after fixes.
4. Run the targeted render smoke plus full mechanical gate after source changes.

No product files were edited during this review.
