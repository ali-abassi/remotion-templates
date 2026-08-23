# Visual QA — contact sheets 31–35

**Scope:** templates 751–875 (`dist/sheets-1000/sheet-31.jpg` through `sheet-35.jpg`), 125 thumbnails.
**Evidence basis:** opened and inspected all five rendered contact sheets at pixel level, then opened individual PNGs for the clearest suspected defects. This is thumbnail evidence at the renderer's configured `55%` frame, not a claim about every animation frame.
**Result:** conditional fail for visual acceptance. Most tiles are coherent and asset-free, but several thumbnails show actual clipping/overlap and the `social-*` family has exact duplicate renders across distinct variants.

## Coverage and verdicts

| Sheet | IDs / families inspected | Verdict |
|---|---|---|
| 31 | `responsive-design-*` 751–760; `retro-*` 761–770; `sale-promos-*` 771–780 | Responsive and sale families pass. Retro has two clipping findings below. |
| 32 | `science-visuals-*` 781–790; `screenshot-*` 791–800 | Screenshot family passes the sampled frame. Science is mechanically varied but thumbnails are very similar in composition; differentiation needs animation-frame review. |
| 33 | `scroll-*` 801–810; `social-*` 811–820; `social-reels-*` 821–825 | Scroll has several crowding/minor clipping findings. Social has a major duplicate-render finding. Social reels pass sampled-frame inspection. |
| 34 | `social-reels-*` 826–830; `sports-*` 831–840; `stats-*` 841–850 | Sports has multiple crowded/edge-clipped title treatments; stats has one definite left-edge clipping defect. |
| 35 | `stories-interactive-*` 851–860; `survey-results-*` 861–870; `tables-rankings-*` 871–875 | Stories and tables pass. Survey has repeated title clipping at the sampled frame. |

All 125 labeled IDs were inspected; no blank/whiteout/error-overlay tile or missing thumbnail was observed in these sheets. Black margins around portrait templates are intentional aspect-ratio letterboxing, not blank renders.

## P1 / acceptance-blocking visual findings

### 1. Exact duplicate social variants — dispatch/variant differentiation risk

The following distinct templates have byte-identical PNG thumbnails, verified with SHA-256; the contact sheet also shows the same `WE JUST LAUNCHED SOMETHING NEW` strip and background treatment:

- `social-confetti-edge-banner` = `social-follow-cta-handle-slide`
- `social-dm-chat-bubble-reveal` = `social-giveaway-prize-pop`
- `social-follower-milestone-thanks` = `social-link-in-bio-url-pill` = `social-share-prompt-icon-orbit`

`social-new-post-notification-pop`, `social-profile-card-stats`, and `social-story-vertical-frame-swipe-hint` are not byte-identical, but the first two still look like the same generic follow banner at this sampled frame. Recheck the dispatcher and render at several frames; each named variant must have a visible, reusable treatment rather than only a registry-level distinction.

**Fix:** verify the family variant mapping and ensure variant-specific composition branches are reached; render all ten at frames 0, midpoint, and end; add a visual-difference gate or manually accept distinct motion states.

### 2. Definite left-edge cropping in retro titles

- `retro-vhs-tape-label`: the individual thumbnail begins with `EO CASSETTE` and the large `SUMMER MIXTAPE` is cut at the left edge (`S` is absent). This is not just a decorative crop: the primary title is incomplete.
- `retro-crt-channel-flip`: the central `LATE NIGHT TV` title is visibly sliced into horizontal fragments and the left side is clipped. If this is an intentional glitch state, the title treatment still needs a clean frame in the thumbnail/preview; otherwise fix the entrance/clip bounds.

**Fix:** keep text inside the composition safe bounds at the thumbnail frame, or choose a stable QA frame after the glitch/entrance has resolved. Re-render both and inspect the individual PNGs.

### 3. Survey title content exits the viewport

The following sampled thumbnails show headings cut by the top or bottom edge, making the primary message incomplete:

- `survey-results-question-to-chart`: the question heading begins above the image; the visible first line is only `creates the most value?`, while the main card's question also runs below the bottom crop.
- `survey-results-segment-compare`: the leading title is clipped above the top edge (`...context` is visible without its first line).
- `survey-results-nps-reveal`: only the tail `it?` of the main heading is visible at top; the individual PNG confirms the title is outside the viewport.
- `survey-results-response-rate`: only `show up?` is visible at top; the beginning of the heading is clipped.
- `survey-results-top-insight`: the quote continues below the bottom edge; the primary insight is incomplete at the sampled frame.
- `survey-results-survey-recap`: the heading starts near the top but the long `NEXT MOVE` card continues below the bottom edge.

**Fix:** constrain animated title/card positions to the safe frame, reduce type for long copy, or choose a stable thumbnail frame after the entrance. Re-render and check both top and bottom edges at 55%.

### 4. Stats primary label is clipped

- `stats-number-unit-delta`: individual thumbnail shows `ENCE SIZE` at the left edge rather than the full `AUDIENCE SIZE`; the large `1.3M` is also visibly pushed into the left boundary.

**Fix:** correct horizontal positioning/padding for the label and KPI at the sampled frame; verify long labels and the default value together.

## P2 / polish findings

### Scroll family crowding

- `scroll-section-snap-editorial`: the browser/content card visibly crosses the heading area; inspect whether the overlap is an intentional editorial composition or accidental occlusion.
- `scroll-chat-feed-auto-follow`: chat layers and the oversized background phrase compete for legibility; foreground messages are low-contrast against the ghosted text.
- `scroll-code-editor-walkthrough`: the multi-line title approaches/crosses the lower edge at the sampled frame.
- `scroll-timeline-milestone-reveal`: milestone nodes and title/description occupy the same vertical region; verify at animation frames around the reveal.

### Sports title/edge crowding

- `sports-final-score`: team labels and the quarterfinal subtitle collide near the lower center.
- `sports-matchup-versus`: `Saturday Night Football` crosses the central team/VS lockup and reads crowded.
- `sports-replay-tag`: the replay label/subtitle stack overlaps the large `REPLAY` treatment.
- `sports-record-breaker`: the lower record subtitle is cut by the bottom edge below `9.71 SECONDS`.
- `sports-next-fixture`: team names are pushed beyond the left/right edges of the matchup composition.

These may be intentional broadcast-style crops, but they should be explicitly checked and either constrained or documented as deliberate safe-area treatments.

### Science thumbnail differentiation

`science-visuals-cell-zoom`, `science-visuals-particle-collision`, `science-visuals-wave-interference`, `science-visuals-orbit-model`, `science-visuals-ecosystem-web`, `science-visuals-lab-protocol`, `science-visuals-molecule-build`, `science-visuals-energy-transfer`, `science-visuals-rock-cycle`, and `science-visuals-weather-cycle` all render a highly similar large headline/card scaffold in the contact sheet. The small lower labels and accent marks differ, and the PNG hashes are distinct, so this is not an exact duplicate failure; however, the variant-specific science visual is not strongly legible in the sampled still. Review midpoint/end frames or strengthen the visible default motif per variant.

## Passing coverage

- `responsive-design-*` (10): coherent device/layout treatments; no obvious blank, crash, or clipping defect in the sampled stills.
- `sale-promos-*` (10): strong differentiation and readable offer hierarchy.
- `screenshot-*` (10): UI overlays/readability are coherent; intentional panel overlaps remain legible.
- `social-reels-*` (10): portrait layouts are readable and distinct enough in the sampled stills; black side margins are expected.
- `stories-interactive-*` (10): portrait cards are coherent; no missing/error output observed.
- `tables-rankings-*` (5 inspected in this sheet): clear table hierarchy and distinct treatments.

## Commands/evidence

```text
# Registry slice used to map labels to exact IDs
node ... src/registry.json  # IDs 751–875 enumerated

# Thumbnail availability and dimensions
site/thumbnails/*.png  # all 125 scoped files present; contact sheets rendered

# Exact duplicate check
social-confetti-edge-banner = social-follow-cta-handle-slide
social-dm-chat-bubble-reveal = social-giveaway-prize-pop
social-follower-milestone-thanks = social-link-in-bio-url-pill = social-share-prompt-icon-orbit

# Contact sheets inspected
# dist/sheets-1000/sheet-31.jpg ... sheet-35.jpg
```

## Acceptance recommendation

**CONDITIONAL FAIL.** Fix the exact duplicate social variants and definite retro/survey/stats clipping first, then re-render the affected thumbnails and inspect the result. Recheck the P2 scroll/sports crowding and the science variant differentiation at multiple animation frames before declaring this slice polished.
