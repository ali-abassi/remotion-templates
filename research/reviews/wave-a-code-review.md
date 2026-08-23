# Wave A code review (manifest families 0–24)

**Reviewed:** 2026-08-22  
**Scope:** `screenshot-ui` through `event-promo` (25 family engines, 250 registry entries)  
**Mode:** read-only static review plus one bounded render smoke per family. No product source files were edited; the gate necessarily wrote its normal `dist/` smoke artifacts.

## Executive verdict

**CONDITIONAL FAIL — do not accept this wave yet.**

The 21 families from `browser-chrome` through `event-promo` pass the bounded acceptance checks below. The four P0 families added for the requested UI gaps are internally coherent, but their registry IDs do **not** match the IDs in the frozen expansion manifest. That is 40 missing manifest IDs and 40 unmanifested registry IDs. This breaks exact manifest-to-library traceability and must be reconciled before promotion.

A second, non-blocking provenance follow-up is needed for `isometric-scenes`: the manifest marks it `official-inspired`, and the roadmap requires a source URL, commit SHA, file paths, package version, and license record before adapting inspired mechanics. No such family-specific record was found in the reviewed research files.

## Per-family verdicts

| Family | Verdict | Evidence / finding |
|---|---|---|
| `screenshot-ui` | **FAIL** | 10 entries, 10 unique IDs, complete defaults, all 10 variant literals dispatched, and sample render passed. **Manifest mismatch:** registry starts at `src/families/screenshot-ui.registry.json:3` with `screenshot-browser-frame`, while manifest expects `screenshot-ui-browser-frame`; all 10 IDs differ. |
| `iphone-mockups` | **FAIL** | Static checks and sample render pass. **Manifest mismatch:** `src/families/iphone-mockups.registry.json:3` uses `iphone-device-hero`, while manifest expects `iphone-mockups-device-hero`; all 10 IDs differ. |
| `scroll-effects` | **FAIL** | Static checks and sample render pass. **Manifest mismatch:** `src/families/scroll-effects.registry.json:3` uses `scroll-page-smooth-tour`, while manifest expects `scroll-effects-smooth-page-scroll`; all 10 IDs differ. |
| `website-showcase` | **FAIL** | Static checks and sample render pass. **Manifest mismatch:** `src/families/website-showcase.registry.json:3` uses `website-browser-hero-reveal`, while manifest expects `website-showcase-hero-reveal`; all 10 IDs differ. |
| `browser-chrome` | **PASS** | 10/10 registry/component keys, 10/10 union variants, complete defaults, deterministic/no-network scan clean, sample render passed. |
| `cursor-demos` | **PASS** | Same checks pass; includes the intended vertical variant without a render failure. |
| `ui-annotations` | **PASS** | Same checks pass; all 10 annotation variants are mapped and renderable. |
| `app-onboarding` | **PASS** | Same checks pass; all 10 onboarding variants are mapped and renderable. |
| `responsive-design` | **PASS** | Same checks pass; all 10 reflow/breakpoint variants are mapped and renderable. |
| `code-product-demos` | **PASS** | Same checks pass; code-window overflow is intentionally clipped for long code lines and defaults render. |
| `3d-device-stages` | **PASS** | Same checks pass; procedural CSS/SVG stages render without WebGL or network assets. |
| `object-turntables` | **PASS** | Same checks pass; procedural turntable variants render without external assets. |
| `product-exploded` | **PASS** | Same checks pass; mode-specific choreography is implemented in `ProductExplodedTemplate` and sample render passed. |
| `isometric-scenes` | **PASS (provenance pending)** | Code/registry/render checks pass and no copied import/source dependency was found. **Follow-up:** manifest `research/expansion-manifest.json:814` marks `official-inspired`; add the required source/license record before final provenance acceptance. |
| `abstract-geometry` | **PASS** | Same checks pass; all 10 procedural geometry variants are mapped and renderable. |
| `ad-vertical` | **PASS** | Same checks pass; all entries are `1080x1920`, deterministic, asset-free by default, and the first entry renders. |
| `social-reels` | **PASS** | Same checks pass; all 10 short-form variants are dispatched (including identifier forms such as `listicle`, `reaction`, and `looping`). |
| `stories-interactive` | **PASS** | Same checks pass; all 10 interactive-story variants are mapped and renderable. |
| `creator-ugc` | **PASS** | Same checks pass; procedural creator layouts and optional media props do not require assets. |
| `testimonial-cuts` | **PASS** | Same checks pass; all 10 testimonial/case-study variants are mapped and renderable. |
| `launch-campaign` | **PASS** | Same checks pass; all 10 launch narratives are mapped and renderable. |
| `app-install-ads` | **PASS** | Same checks pass; all 10 mobile-acquisition variants are mapped and the first entry renders. |
| `ecommerce-ads` | **PASS** | Same checks pass; all 10 product/offer variants are mapped and renderable. |
| `sale-promos` | **PASS** | Same checks pass; all 10 promotion variants are mapped and renderable. |
| `event-promo` | **PASS** | Same checks pass; all 10 event variants are mapped and renderable. |

`PASS (provenance pending)` means “pass the code/render review, pending the listed provenance record.”

## Mechanical review evidence

The following read-only structural audit was run for every family in the slice. Each row is:

`family  entries  uniqueIds  missingManifestIds  extraRegistryIds  missingComponentKeys  unknownRegistryVariants  badRequiredFields  missingVariantDefaults  networkHazard`

```text
screenshot-ui       10 10 10 10 0 0 0 0 0
iphone-mockups      10 10 10 10 0 0 0 0 0
scroll-effects      10 10 10 10 0 0 0 0 0
website-showcase    10 10 10 10 0 0 0 0 0
browser-chrome      10 10  0  0 0 0 0 0 0
cursor-demos        10 10  0  0 0 0 0 0 0
ui-annotations      10 10  0  0 0 0 0 0 0
app-onboarding      10 10  0  0 0 0 0 0 0
responsive-design   10 10  0  0 0 0 0 0 0
code-product-demos  10 10  0  0 0 0 0 0 0
3d-device-stages    10 10  0  0 0 0 0 0 0
object-turntables   10 10  0  0 0 0 0 0 0
product-exploded    10 10  0  0 0 0 0 0 0
isometric-scenes    10 10  0  0 0 0 0 0 0
abstract-geometry   10 10  0  0 0 0 0 0 0
ad-vertical         10 10  0  0 0 0 0 0 0
social-reels        10 10  0  0 0 0 0 0 0
stories-interactive 10 10  0  0 0 0 0 0 0
creator-ugc         10 10  0  0 0 0 0 0 0
testimonial-cuts    10 10  0  0 0 0 0 0 0
launch-campaign     10 10  0  0 0 0 0 0 0
app-install-ads    10 10  0  0 0 0 0 0 0
ecommerce-ads       10 10  0  0 0 0 0 0 0
sale-promos         10 10  0  0 0 0 0 0 0
event-promo         10 10  0  0 0 0 0 0 0
```

Interpretation:

- Every reviewed registry has exactly 10 entries and 10 unique IDs.
- Every source exposes all registry IDs through `FAMILY_COMPONENTS`.
- Every registry `defaultProps.variant` is one of the source's 10 variant literals.
- Required registry fields and required `variant` defaults are complete.
- No reviewed family source contains `Math.random` or a `fetch(...)` call.
- The first four failures are identity/traceability failures, not dispatch failures: their source maps and registries agree with each other, but not with the manifest.

## Commands and results

### TypeScript

```text
$ npm run typecheck -- --pretty false
> remotion-template-library@1.0.0 typecheck
> tsc --noEmit --pretty false

exit 0
```

### Bounded runtime smoke

I selected the first registry entry from each of the 25 families (25 templates, not the full 250-template wave) and ran the existing gate. This bundles the project and renders two reduced-scale stills per selected entry.

```text
$ node scripts/gate.mjs --only <first registry id from each family>
[gate] typecheck...
[gate] 25/1000 templates to smoke
[gate] bundling...
[gate] progress 25/25
[gate] RESULT: ALL 25 templates passed render smoke
```

This proves representative runtime safety only; it does **not** replace the required full 250-entry render gate or contact-sheet visual QA.

## Required fixes before acceptance

1. **Reconcile the four P0 ID sets.** Either rename the 40 registry IDs and corresponding `FAMILY_COMPONENTS` keys to the exact manifest IDs, or intentionally revise the manifest and record that decision. Then regenerate `src/registry.json`, `src/components.ts`, site registry/catalog, and any preview filenames that depend on IDs. Re-run exact parity checks and the full gate.
2. **Record `isometric-scenes` provenance.** Because `research/expansion-manifest.json:814` says `official-inspired`, add the official source URL, commit SHA, file paths, package/version, license, and “no code copied / reimplemented” statement required by `research/expansion-roadmap.md:125`.
3. After those fixes, run the complete 250-entry gate and visual contact-sheet review; the bounded smoke here cannot certify all variants.

## Acceptance recommendation

**Reject promotion for now.** Accept the 21 passing families after the full gate/visual QA, but keep the four P0 families blocked until their manifest IDs are reconciled. `isometric-scenes` can be accepted after its provenance record is added and verified.
