# Visual QA — sheets 16–20

**Scope:** `dist/sheets-1000/sheet-16.jpg` through `sheet-20.jpg`, covering canonical registry ordinals `0376`–`0500` (125 templates).

**Method:** Pixel inspection of all five 5×5 contact sheets (every labeled tile), followed by direct thumbnail inspection of the ambiguous findings. This is still-image QA of the rendered thumbnail frame; apparent text entering/leaving the frame was not called a persistent defect without evidence from the direct thumbnail/source. No product files were edited.

## Mechanical coverage

```text
expected templates: 125
contact sheets inspected: 5/5
thumbnail files present: 125/125
thumbnail dimensions: 800×450 for all 125
missing/bad-dimension thumbnails: 0
```

## Family coverage and verdicts

All IDs in each row were inspected. `PASS` means no persistent pixel-level defect was found in the thumbnail; `PASS (advisory)` records a presentation caveat that is expected for the family and is not an acceptance blocker.

| Family | Inspected IDs | Verdict |
|---|---|---|
| `infographics` | `infographics-annual-report`, `infographics-one-page-brief`, `infographics-fact-vs-fiction`, `infographics-metric-spotlight`, `infographics-infographic-recap` | PASS |
| `interview-frames` | `interview-frames-speaker-lower-third`, `interview-frames-question-card`, `interview-frames-dual-interview`, `interview-frames-quote-punch`, `interview-frames-remote-call`, `interview-frames-expert-intro`, `interview-frames-topic-divider`, `interview-frames-answer-highlight`, `interview-frames-speaker-compare`, `interview-frames-interview-close` | PASS |
| `iphone-mockups` | `iphone-device-hero`, `iphone-screen-carousel`, `iphone-handoff-flow`, `iphone-notification-demo`, `iphone-dark-light-comparison`, `iphone-portrait-reel`, `iphone-tilted-orbit`, `iphone-multi-device-lineup`, `iphone-feature-callouts`, `iphone-app-store-showcase` | PASS |
| `isometric-scenes` | `isometric-scenes-city-block`, `isometric-scenes-cloud-stack`, `isometric-scenes-workflow-room`, `isometric-scenes-data-center`, `isometric-scenes-app-ecosystem`, `isometric-scenes-factory-line`, `isometric-scenes-team-desk`, `isometric-scenes-warehouse-flow`, `isometric-scenes-isometric-map`, `isometric-scenes-service-network` | PASS |
| `kinetic-type` | `kinetic-impact-sting`, `kinetic-typewriter-terminal`, `kinetic-mask-reveal-editorial`, `kinetic-wave-rhythm`, `kinetic-slide-cascade-bold`, `kinetic-focus-pull-cinematic`, `kinetic-letter-drop-playful`, `kinetic-outline-fill-poster`, `kinetic-split-flip-premium`, `kinetic-marquee-shout-hype` | PASS |
| `kpi-reports` | `kpi-reports-monthly-report`, `kpi-reports-quarterly-review`, `kpi-reports-target-vs-actual`, `kpi-reports-variance-bridge`, `kpi-reports-growth-summary`, `kpi-reports-retention-report`, `kpi-reports-conversion-report`, `kpi-reports-budget-report`, `kpi-reports-health-score`, `kpi-reports-report-to-action` | PASS |
| `launch-campaign` | `launch-campaign-mystery-teaser`, `launch-campaign-date-announcement`, `launch-campaign-reveal-door`, `launch-campaign-feature-drop`, `launch-campaign-waitlist-open`, `launch-campaign-launch-day`, `launch-campaign-press-quote`, `launch-campaign-availability-map`, `launch-campaign-limited-release`, `launch-campaign-launch-recap` | PASS |
| `legal-explainers` | `legal-explainers-contract-anatomy`, `legal-explainers-case-timeline`, `legal-explainers-rights-flow`, `legal-explainers-terms-highlight`, `legal-explainers-policy-change`, `legal-explainers-dispute-process`, `legal-explainers-privacy-consent`, `legal-explainers-compliance-check`, `legal-explainers-clause-compare`, `legal-explainers-legal-glossary` | PASS |
| `lesson-cards` | `lesson-cards-definition-card`, `lesson-cards-formula-card`, `lesson-cards-flashcard-flip`, `lesson-cards-worked-example`, `lesson-cards-three-step-lesson`, `lesson-cards-mistake-correction`, `lesson-cards-quiz-card`, `lesson-cards-memory-palace`, `lesson-cards-recap-grid`, `lesson-cards-lesson-to-action` | PASS |
| `live-bugs` | `live-bugs-network-bug`, `live-bugs-live-pill`, `live-bugs-location-bug`, `live-bugs-breaking-bug`, `live-bugs-sports-score-bug`, `live-bugs-weather-bug`, `live-bugs-ticker-bug`, `live-bugs-countdown-bug`, `live-bugs-sponsor-bug`, `live-bugs-bug-transition` | PASS (advisory) |
| `localization-layouts` | `localization-layouts-text-expansion`, `localization-layouts-rtl-layout`, `localization-layouts-dual-language`, `localization-layouts-cjk-fallback`, `localization-layouts-long-german`, `localization-layouts-short-japanese`, `localization-layouts-arabic-ui`, `localization-layouts-subtitle-stack`, `localization-layouts-locale-switch`, `localization-layouts-currency-locale` | **FAIL — P1 finding below** |
| `logo-stings` | `logo-sting-orbit-draw`, `logo-sting-prism-sweep`, `logo-sting-particle-forge`, `logo-sting-signal-wipe`, `logo-sting-facet-flip`, `logo-sting-ribbon-trace`, `logo-sting-ripple-punch`, `logo-sting-split-unveil`, `logo-sting-aurora-bloom`, `logo-sting-monogram-grid` | **FAIL — P2 finding below** |
| `lower-thirds` | `lower-third-bar-rule`, `lower-third-pill-stack`, `lower-third-side-tab`, `lower-third-underline-kicker`, `lower-third-corner-card`, `lower-third-minimal-hairline`, `lower-third-edge-glow`, `lower-third-dual-divider`, `lower-third-diagonal-ribbon`, `lower-third-signal-cascade` | PASS |

## Findings

### P1 — `localization-layouts-long-german` has persistent right-edge text clipping

**Evidence:** Direct thumbnail `site/thumbnails/localization-layouts-long-german.png` visibly cuts the right side of the large heading (`Wenn Worte länger werd…`) at the composition edge. The expansion-case card's large German copy is also cut at the right edge (`Die verständliche Gestaltung m…`). This is not merely the contact-sheet label or a transient overlay; both clipped lines are visible in the canonical thumbnail itself.

**Source evidence:** `src/families/localization-layouts.tsx:259-265` uses a fixed `width: 1040` text stage, a `66px` heading at line 261, and a large card copy at line 264. The `overflowWrap` on the card copy does not protect the fixed-size heading or guarantee the rendered card fits the composition.

**Fix:** Constrain the heading/card content to the available composition width and add responsive wrapping or a smaller font-size for long locales. Re-render `localization-layouts-long-german` and verify the complete German strings remain inside the 800×450 thumbnail safe bounds.

### P2 — `logo-sting-monogram-grid` wordmark collides with the monogram frame/grid

**Evidence:** Direct thumbnail `site/thumbnails/logo-sting-monogram-grid.png` shows the `ATELIER NORD` wordmark drawn directly through the bottom border/grid area of the rounded monogram frame. The horizontal drafting grid line crosses the wordmark, and the frame border intersects its letterforms, reducing legibility and making the lockup look accidentally overlapped.

**Source evidence:** `src/families/logo-stings.tsx:574-610` centers the 420px monogram SVG; `src/families/logo-stings.tsx:95-150` positions the shared `Wordmark` at `top: "67%"`. The fixed placement puts the wordmark on the SVG's lower border/grid rather than below it.

**Fix:** Reserve a dedicated gap below the monogram (move the wordmark down or shift/scale the SVG) and/or mask the drafting grid behind the wordmark. Re-render this ID and confirm the border/grid no longer crosses `ATELIER NORD`.

## Advisory note — overlay-only family

`live-bugs-*` thumbnails are intentionally sparse: the standalone render is a black compositing field with a small broadcast bug/ticker element. The 10 overlays are visibly present and not blank/crashed, but the thumbnails have very low information density (the lowest measured mean RGB brightness was `live-bugs-countdown-bug`, 2.87). This is expected for an overlay asset intended to sit over footage, so it is recorded as an advisory rather than an acceptance failure. A future library UI could show these over a checkerboard/sample footage background.

## Transient-frame notes (not filed as defects)

Several templates show lower text/cards partially entering or leaving the thumbnail frame (`kpi-reports-target-vs-actual`, `launch-campaign-date-announcement`, `launch-campaign-press-quote`, `lesson-cards-definition-card`, `lesson-cards-worked-example`, `lesson-cards-memory-palace`). The contact-sheet thumbnail is a single animation still, and the partial positioning is consistent with animated entrance treatment rather than a proven persistent layout overflow. These should be checked with a short frame sweep during the final preview QA, but they are not marked as defects from one still.

## Acceptance recommendation

**Conditional fail pending two visual fixes:** repair `localization-layouts-long-german` (P1) and `logo-sting-monogram-grid` (P2), then re-render those thumbnails and confirm the clipping/overlap is gone. The other 123 inspected templates pass this still-image QA; `live-bugs` passes with the documented overlay-only advisory.
