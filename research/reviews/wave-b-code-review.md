# Wave B code review — expansion families 25–49

**Scope:** `explainer-diagrams` through `live-bugs` (25 families / 250 templates).
**Review mode:** read-only source and registry review; no product files or generated files changed; no full renders run.

## Checks run

- Per-family focused TypeScript compile for all 25 engines:
  `npx tsc --noEmit --jsx react-jsx --esModuleInterop --skipLibCheck --target ES2022 --module ESNext --moduleResolution Bundler --lib ES2022,DOM src/families/<family>.tsx`
  **Result: 25/25 exit 0.**
- Registry/manifest validation script: **25/25 registries contain 10 entries, 10 unique IDs, exact manifest IDs, 10 unique `defaultProps.variant` values, and complete `defaultProps`.**
- Static scans: **0/25 use `Math.random`, `fetch`, `XMLHttpRequest`, or axios.**
- Static component export check: **25/25 expose 10 usable `FAMILY_COMPONENTS` keys** (the `maps-data` family uses its deterministic `Object.fromEntries(VARIANTS.map(...))` construction).

## Family verdicts

| Family | Verdict | Findings |
|---|---|---|
| `explainer-diagrams` | PASS | Exact registry/dispatch; deterministic procedural SVG; no blocker found. Long custom labels can still exceed their SVG text box, but no default failure found. |
| `process-flows` | PASS | Exact dispatch and defaults; positions stay within the 1920×1080 stage for defaults; custom branch IDs are safely ignored when unmatched. Long custom step labels are ellipsized. |
| `timeline-history` | PASS | Exact dispatch and defaults; defensive event fallback; the earlier `??`/`||` syntax issue is fixed. Long event labels can collide in dense timelines. |
| `map-journeys` | **FAIL — major** | `branching-route` maps to `mode: "branch"` at `src/families/map-journeys.tsx:50-60`, but `routePath` at `:88-103` still connects one sequential polyline; it never renders branch edges. `walking-tour` and `map-to-photo` both map to `mode: "photo"` and have no distinct default photo treatment unless `imageUrls` is supplied. Implement explicit branch edges and a real map→photo transition before acceptance. |
| `lesson-cards` | PASS | Exact dispatch/defaults; asset-free and deterministic. Several free-form text blocks have no max-width/ellipsis, so extreme agent-supplied copy can overflow. |
| `science-visuals` | PASS with minor | Exact dispatch/defaults and procedural SVG. `rock-cycle` uses `p.labels ?? ...`; an explicitly supplied empty array produces an empty cycle rather than the fallback labels. Use a non-empty check. |
| `math-visuals` | PASS with minor | Exact dispatch/defaults and deterministic SVG. `number-line` at `src/families/math-visuals.tsx:91` divides by `max - min`; `range: {min, max}` with equal endpoints yields `NaN`/infinite point coordinates. Guard equal ranges. |
| `finance-explainers` | PASS | Defensive numeric normalization, disclaimer, exact dispatch, and no external dependencies. Custom negative/very large values can produce awkward chart geometry, but defaults are bounded. |
| `legal-explainers` | PASS | Exact dispatch, visible `NOT LEGAL ADVICE` default disclaimer, neutral copy, and defensive fallbacks. Long clauses/terms can overflow their fixed cards; add bounded wrapping or truncation for production robustness. |
| `onboarding-tutorials` | PASS | Exact dispatch/defaults and deterministic procedural UI. Custom long step/role/headline strings can overflow fixed UI rails/cards; no default blocker. |
| `dashboards` | PASS | Exact dispatch/defaults; fallback metrics/panels/series make the required data props safe; deterministic SVG/CSS. `Sparkline` uses generated gradient IDs based on color, so two equal-color sparklines intentionally share a definition but do not conflict semantically. |
| `chart-animations` | PASS with minor | Exact dispatch/defaults and focused compile pass. Negative values are not normalized in waterfall/bump/box geometry and may leave the plotted stage for arbitrary input; add scale normalization before claiming fully general data compatibility. |
| `infographics` | PASS with minor | Exact dispatch/defaults and deterministic composition. `metric-spotlight` uses a fixed `fontSize: 145` for the main value (`src/families/infographics.tsx:194` area), so long numeric/string values can overflow; clamp or fit text. |
| `maps-data` | PASS | Exact dispatch/defaults; deterministic `seededRand`, no tiles/network, and dynamic component map contains all 10 IDs. Custom labels can extend beyond the map callout box because text is not clipped; minor robustness issue only. |
| `network-graphs` | PASS with minor | Exact dispatch/defaults and deterministic layouts. The SVG `animateMotion` path is built with `path.slice(2)` (`src/families/network-graphs.tsx` edge renderer), which removes the initial `M` command and may invalidate the animated path in headless SVG; the independently rendered edge/cursor still provides a fallback. Preserve the full path or use a dedicated motion path. |
| `tables-rankings` | PASS with minor | Exact dispatch/defaults and ellipsized row labels. `table-to-chart` and scorecard derive widths directly from values; negative values can create negative CSS widths/scale transforms. Clamp or normalize signed data. |
| `survey-results` | PASS | Exact dispatch/defaults; safe numeric/text fallbacks; neutral methodology language. Extremely long open-text comments and insight copy can exceed fixed cards; bounded text is advisable. |
| `kpi-reports` | PASS | Exact dispatch/defaults and fallback metrics; deterministic report layouts. Arbitrarily long labels/notes can exceed fixed cards, but no default blocker. |
| `editorial-headlines` | PASS with minor | Exact dispatch/defaults and deterministic asset-optional compositions. Several headline treatments use fixed 82–178px typography with no fit logic; long headlines can clip or overlap. |
| `documentary-frames` | PASS | Exact dispatch/defaults; asset-free image field fallback and no network requirement. Large custom title/quote strings can exceed viewport bounds, requiring downstream copy discipline or fit logic. |
| `interview-frames` | **FAIL — major** | In `speaker-compare` (`src/families/interview-frames.tsx:269-283`), the second card calls `Identity` with an overridden `speaker`, but leaves `p.speakers` intact. `Identity` at `:129+` prefers `p.speakers?.[0]`, so when a `speakers` array is supplied both cards can display the first speaker. Pass `speakers: []`/the intended single speaker or add an explicit speaker override prop. |
| `quote-cards-premium` | PASS with minor | Exact dispatch/defaults and deterministic quote treatments. Fixed-size quote typography can overflow on long supplied quotations; `quote-wall` also pins attribution to the card bottom without reserving space for long quote text. |
| `election-graphics` | PASS with minor | Exact dispatch/defaults, neutral/source-labeled copy, and no partisan persuasion logic. `coalition-math` hardcodes a three-group sum and labels it a 50-seat threshold regardless of input semantics; make the threshold/group selection configurable before using it for real seat data. |
| `traffic-updates` | PASS | Exact dispatch/defaults, asset-free procedural maps, and no external map/network dependency. Custom `routePoints` outside the declared 0–100 map view are not clamped; caller contract should constrain them. |
| `live-bugs` | PASS | Exact dispatch/defaults, deterministic broadcast overlay primitives, and safe position fallback. The ticker's pixel translation depends on canvas width and does not measure text, so very short/long ticker strings may leave a gap or loop discontinuity; minor visual polish only. |

## Acceptance recommendation

**CONDITIONAL FAIL.** The mechanical/static contract is strong: all 250 registries are structurally complete and all 25 engines focused-typecheck cleanly. Do not accept this wave as reviewed/polished until the two major defects are fixed and rechecked:

1. Implement the actual branching and distinct map-to-photo behavior in `map-journeys`.
2. Fix speaker selection in `interview-frames` `speaker-compare` when `speakers` is supplied.

After those fixes, run the targeted render gate for all 250 IDs and inspect contact sheets/stills. The source review did not claim pixel-level visual acceptance because full renders were intentionally not run in this read-only pass.
