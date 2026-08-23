# Visual QA — contact sheets 26–30

**Scope:** `dist/sheets-1000/sheet-26.jpg` through `sheet-30.jpg`, templates **626–750** (125 thumbnails).

**Method:** Read the rendered contact-sheet pixels directly. Each sheet is a 5×5 grid; the dark label strip below each tile supplies the exact registry ID. Inspected all 25 tiles in each of the five sheets for blank/error output, clipping, overlap, contrast, malformed geometry, variant duplication, and general polish. No product files were edited.

## Coverage

| Sheet | IDs | Result |
|---|---:|---|
| 26 | 626–650 | Reviewed all 25 |
| 27 | 651–675 | Reviewed all 25 |
| 28 | 676–700 | Reviewed all 25 |
| 29 | 701–725 | Reviewed all 25 |
| 30 | 726–750 | Reviewed all 25 |

Most tiles render non-blank, readable compositions with intentional procedural placeholders. No browser error overlays or total render failures were visible. The following findings require correction or targeted review before visual acceptance.

## Blockers / major findings

### VQA-26-01 — Variant duplication: `photo-*` family

**Severity:** Major / acceptance blocker

The following ten thumbnails are pixel-identical in sheet 26: every tile shows the same `Summer, Remembered` composition rather than ten distinct photo-story treatments:

- `photo-cinematic-letterbox`
- `photo-crossfade-progress`
- `photo-diptych-split`
- `photo-filmstrip-three-column`
- `photo-ken-burns-caption`
- `photo-magazine-cover`
- `photo-polaroid-stack-drop`
- `photo-scrapbook-collage`
- `photo-travel-postcards`
- `photo-year-review-grid`

**Evidence:** sheet 26, tiles 641–650 are visually identical in background, title, caption, frame counter, and placement. This is not merely a shared palette; there is no visible variant-specific layout or treatment.

**Fix:** Verify the registry `variant` values against the `photo-stories` engine's union and dispatch map. Use an explicit ID→short-variant mapping if IDs are being passed as variant strings. Re-render all ten thumbnails and confirm distinct hashes/layouts before acceptance.

### VQA-26-02 — Variant duplication: `pricing-*` family

**Severity:** Major / acceptance blocker

The following ten thumbnails are pixel-identical in sheets 27–28: all show the same three-column Starter/Pro/Team pricing table, despite distinct registry variants:

- `pricing-before-after-slash`
- `pricing-bundle-stack-pop`
- `pricing-comparison-table-wipes`
- `pricing-competitive-matrix-dots`
- `pricing-enterprise-contact`
- `pricing-feature-checklist-reveal`
- `pricing-monthly-yearly-toggle`
- `pricing-single-plan-spotlight`
- `pricing-three-tier-highlight`
- `pricing-tier-ladder-steps`

**Evidence:** sheet 27 tiles 671–675 and sheet 28 tiles 676–680 have the same dark background, cyan header, three cards, `$19/$49/$99` values, and identical geometry.

**Fix:** Check the `pricing-comparison` registry-to-engine variant mapping and ensure each short variant reaches its intended renderer. Re-render all ten and verify visibly distinct layouts/hashes, especially the toggle, spotlight, matrix, ladder, and enterprise variants.

## High-priority polish findings

### VQA-26-03 — Live Q&A title is clipped

**Severity:** Major visual/layout defect

- `podcast-live-level-meter`

**Evidence:** sheet 27 tile 658 shows `Live Q&A: Ask Us Anything` extending below the visible composition; the lower portion of the title is cut off at the thumbnail boundary while the meter occupies the right side.

**Fix:** Reduce title font size/line height or reserve a taller title block; constrain/wrap the title within the safe frame and re-render at the gate's thumbnail frame.

### VQA-26-04 — Split quote appears truncated

**Severity:** Major visual/layout defect

- `quote-cards-premium-split-quote`

**Evidence:** sheet 29 tile 724 shows the large quote ending mid-sentence (`The strongest point of view is`) at the bottom/edge of the frame, with no visible continuation or intentional ellipsis. The split treatment leaves insufficient vertical space for the default quote.

**Fix:** Add text measurement/wrapping constraints, shorten the default copy, or scale the quote to fit both panels. Re-render with the default props and confirm no glyphs are clipped.

### VQA-26-05 — Long-form pull quote overflows its frame

**Severity:** Major visual/layout defect

- `quote-cards-premium-longform-pullquote`

**Evidence:** sheet 30 tile 729 shows the oversized multi-line quote cut by the top and right edges; only fragments of the sentence are visible in the main pull-quote panel. This reads as overflow rather than a deliberate crop.

**Fix:** Use measured text layout with a bounded max width/height and a font-size fallback, or provide a shorter default quote. Ensure the complete default copy is visible inside the safe area.

## Medium / minor polish findings

### VQA-26-06 — `photo-wipe` thumbnail is low-information

**Severity:** Medium (verify)

- `photo-montage-photo-wipe`

**Evidence:** sheet 26 tile 632 is dominated by a smooth blue/pink gradient and a narrow vertical pink divider; no discernible second photo/placeholder is visible at the sampled thumbnail frame. The transition may be working at a frame where the incoming asset-free placeholder is visually indistinguishable from the background.

**Fix:** Ensure the asset-free fallback has two clearly different procedural panels/frames and that the wipe exposes both. Recheck at early, midpoint, and late frames; keep the divider subordinate to the actual image transition.

### VQA-26-07 — `inside-out` product composition is aggressively rotated/clipped

**Severity:** Medium (intentionality review)

- `product-exploded-inside-out`

**Evidence:** sheet 28 tile 699 is dominated by a large upside-down cyan/magenta panel with typography and object content clipped by the frame. The rotation may be intended for an inside-out reveal, but the thumbnail does not communicate a finished composition at the sampled frame.

**Fix:** Keep the inside-out motion, but constrain the rotated group to the safe frame or choose a representative thumbnail frame where the reveal is legible. Confirm that the object is not permanently off-canvas during the useful portion of the animation.

### VQA-26-08 — Source-reveal headline touches top edge

**Severity:** Minor (verify)

- `quote-cards-premium-source-reveal`

**Evidence:** sheet 30 tile 727 places the large quote very close to / partly beyond the top edge at the sampled frame.

**Fix:** Add top safe-area padding or reduce the maximum quote scale; verify the complete opening/closing states as well as the thumbnail frame.

## Reviewed and visually acceptable in this slice

The following groups were inspected with no blank/error tile, obvious clipping, or cross-variant duplication requiring a finding in this pass:

- `particles-*` (626–630)
- `photo-montage-*` except the low-information `photo-wipe` note above (631–640)
- `podcast-*` (651–670), aside from `podcast-live-level-meter` above
- `process-flows-*` (681–690)
- `product-exploded-*` (691–700), aside from the `inside-out` framing note above
- `product-*` (701–710)
- `production-overlays-*` (711–720)
- `quote-cards-premium-*` (721–730), with the specific overflow findings above
- `quote-*` (731–740)
- `real-estate-films-*` (741–750)

## Acceptance recommendation

**Conditional fail.** Block visual acceptance until the two duplicate-dispatch clusters (20 IDs) are fixed and re-rendered. Also fix/recheck the clipped podcast and quote defaults. The photo-wipe and inside-out items are medium-priority visual polish checks and should be rechecked at multiple frames before final promotion.
