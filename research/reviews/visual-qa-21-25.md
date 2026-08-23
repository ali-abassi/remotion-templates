# Visual QA — contact sheets 21–25

**Scope:** `dist/sheets-1000/sheet-21.jpg` through `sheet-25.jpg`, registry positions 501–625.
**Coverage:** 5 contact sheets × 25 labeled thumbnails = **125/125 tiles inspected** at pixel level. Every tile was read in the contact sheets; enlarged row crops were also inspected for the low-contrast and overlap findings below.
**Method:** PIL verified all five files are present and `1920×1230`; each contains a 5×5 grid of `384×216` thumbnails plus labels. The registry slice contains exactly 125 entries and 125 unique IDs. No product files were edited.

## Findings requiring attention

### P1 — unreadable text on pale map backgrounds

Three `map-journeys` defaults place white typography directly over a very light procedural map. In the pixels, the title/subtitle lose their edges and become difficult to read:

- `map-journeys-multi-stop` (registry 512): `Five stops. One story.` and the supporting line are white on a cream map.
- `map-journeys-day-by-day` (registry 515): `The long weekend.` and supporting copy are similarly washed out.
- `map-journeys-walking-tour` (registry 519): `Take the scenic route.` and supporting copy are white on the pale map.

**Concrete fix:** add a dark translucent title scrim/gradient, or select a dark text palette when the map style is pale. Re-render these three thumbnails and inspect the same crops again.

### P1 — onboarding card/title collision

`onboarding-tutorials-three-actions` (registry 593) has a visible collision in the rendered pixels: the large `The first three moves` title crosses the three translucent action cards, while card labels/body copy occupy the same area. The title and card copy are not independently legible.

`onboarding-tutorials-role-based-start` (registry 597) has the same class of defect: the large `Start from what you do` title sits over the three role cards and their body copy, producing stacked/duplicated text.

**Concrete fix:** reserve a title band above the cards or move/scale the cards below the title; verify at the thumbnail frame and at the final hold frame. Do not solve by merely lowering opacity: the title and card text need separate regions.

### P2 — default thumbnail frame does not expose news variant differentiation

The ten `news-*` tiles in this slice all show the same red `BREAKING` slab and `MARKET RALLY STALLS AS TECH...` composition at the sampled thumbnail frame:

`news-anchor-intro-card`, `news-breaking-red-slab`, `news-closing-headlines-list`, `news-election-results-board`, `news-lower-third-ticker`, `news-market-ticker-strip`, `news-morning-show-segment`, `news-press-conference-frame`, `news-sports-desk-split`, `news-weather-big-temp` (registries 571–580).

This is direct visual evidence of indistinguishable thumbnails, but it is **not sufficient by itself to prove dispatch failure**: these templates may share an early intro frame, and the source registries do contain distinct short variant values. Before changing the family, render a later normalized frame (or one representative hold frame per duration) and compare. If they remain identical, treat as a dispatch blocker; otherwise update thumbnail frame selection or accept the shared intro intentionally.

### P2 — kinetic text enters/clips at the sampled thumbnail frame

These are visible but may be intentional animation states rather than static layout defects:

- `lyric-videos-karaoke-fill` (registry 502): the first lyric line begins outside the left edge (`ights down...` is visible rather than the full line).
- `lyric-videos-line-stack` (registry 504): the lower `sing` line is pressed against the bottom of the frame.
- `outro-thanks-monogram` (registry 603): the lower portion of `Thanks for watching` is cut by the bottom edge.
- `outro-next-episode-teaser` (registry 604): the lower title block is cut by the bottom edge.

**Concrete fix/verification:** inspect an entrance, hold, and exit frame. If the sampled frame is only an intentional entrance/exit state, choose a stable hold frame for thumbnail generation; otherwise add clamping/safe-area spacing.

## Minor observations (not acceptance blockers)

- `object-turntables-tilt-spin` (registry 585) has the product crossing the right-side title area at the sampled frame; this reads as intentional depth/occlusion, but confirm title remains readable in its hold frame.
- `packaging-reveals-variant-stack` (registry 616) and `packaging-reveals-package-turn` (registry 618) use foreground package objects over text. The effect reads as an intentional product-stage composition, not a crash.
- The light `maps-data-map-legend` (registry 528) remains legible enough at this scale, but its contrast margin is lower than neighboring map variants.
- All `math-visuals` tiles (531–540), `music-visualizers` (551–560), `network-graphs` (561–570), and `particles` (621–625) showed rendered content with no blank/error canvases, obvious malformed SVG, or catastrophic clipping.

## Passing coverage

- **501–510:** `lyric-videos` — all ten render; findings above are sampled-frame kinetic-state concerns only.
- **511–520:** `map-journeys` — all ten render; 512/515/519 have the pale-map contrast defect; other seven are visually coherent.
- **521–530:** `maps-data` — all ten render; no blank/error output; 528 has a minor contrast watch item.
- **531–540:** `math-visuals` — all ten render and visually coherent.
- **541–550:** `corporate` — all ten render; several long editorial headlines approach the lower safe edge in the sampled frame, but no blank/error output or unambiguous overlap was found.
- **551–560:** `music-visualizers` — all ten render with strong variant differentiation and no visible crash/blank state.
- **561–570:** `network-graphs` — all ten render with visible node/link structures; no catastrophic geometry failure.
- **571–580:** `news-broadcast` — all ten render, but shared sampled-frame appearance requires the later-frame verification described above.
- **581–590:** `object-turntables` — all ten render; product occlusion in 585 is a minor watch item.
- **591–600:** `onboarding-tutorials` — all ten render; 593 and 597 are P1 title/card collisions.
- **601–610:** `outro` — all ten render; 603/604 sampled-frame lower-edge clipping requires entrance/hold/exit verification.
- **611–620:** `packaging-reveals` — all ten render; foreground occlusion reads intentional.
- **621–625:** `particles` — all five render cleanly.

## Coverage and confidence

Enumerated and checked all 125 IDs in registry positions 501–625, across all five contact sheets; no tiles were deliberately skipped. The highest-impact findings are the three pale-map contrast failures and two onboarding text/card collisions. Confidence is high for those pixel observations. The one observation most likely to change after further evidence is the `news-*` shared appearance: it needs later-frame renders before being classified as a code/dispatch defect rather than a common intro-state thumbnail artifact.
