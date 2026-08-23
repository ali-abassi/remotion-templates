# Wave C code review: manifest families 50–64

**Scope:** `music-visualizers` through `food-films` (15 families, 150 templates), reviewed read-only in `/Users/aliabassi/video-use/workflows/template-library`.

## Acceptance summary

**Overall: FAIL pending 3 concrete fixes.**

The registries are structurally complete and all 15 engines pass focused TypeScript compilation. Every registry has 10 entries, exact manifest IDs, unique IDs/variants, complete metadata/default props, and all public registry IDs are represented by a family wrapper (the travel family uses its `Object.fromEntries(VARIANTS.map(...))` wrapper construction). Static scans found no `Math.random`, `fetch`, browser-only globals, or required network assets in the defaults.

Three issues prevent acceptance:

1. `music-visualizers` has a render-time crash from `FadeEdges inFrames={0} outFrames={0}`; Remotion rejects `[0, 0]` input ranges.
2. `album-reveals` uses the current wall-clock year, violating deterministic rendering.
3. `photo-montage`'s `photo-wipe` variant never wipes/reveals an image; it only moves a separator line over an already fully visible image.

## Mechanical evidence

Commands run from the workspace root:

```text
# Registry/manifest audit (all 15 families)
music-visualizers        entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
lyric-videos             entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
waveform-stories         entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
album-reveals            entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
dj-set-visuals            entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
beat-synced-type         entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
podcast-clips            entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
cinematic-credits        entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
film-trailers            entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
photo-montage            entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
travel-films             entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
wedding-films            entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
fashion-editorial        entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
real-estate-films        entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true
food-films               entries=10 uniqueIds=10 uniqueVariants=10 exactIds=true defaultsComplete=true

# Focused TypeScript command, repeated once for each engine
npx tsc --noEmit --jsx react-jsx --esModuleInterop --skipLibCheck \
  --target ES2022 --module ESNext --moduleResolution Bundler \
  --lib ES2022,DOM src/families/<family>.tsx
# exit=0 for all 15 engines

# Required-wrapper audit
# wrappers=10, missing=0, extra=0 for 14 families;
# travel-films constructs the same 10 wrappers via Object.fromEntries(VARIANTS.map(...)).
```

No full renders were run in this read-only review; the mechanical render gate remains required after the fixes.

## Per-family verdicts

### 50. `music-visualizers` — **FAIL / blocker**

- **PASS:** 10 exact manifest IDs, 10 unique variants, deterministic fallback amplitude data, public wrappers, focused TypeScript compile.
- **BLOCKER:** `src/families/music-visualizers.tsx:127` passes `inFrames={0}` and `outFrames={0}` to `FadeEdges`. `FadeEdges` calls `clampInterp`/Remotion `interpolate` with `[0, 0]`; Remotion throws `inputRange must be strictly monotonically increasing but got [0,0]` at render time. This affects every music visualizer composition before the variant can render.
- **Fix:** remove the explicit zero values and use a valid positive fade, or change the wrapper to avoid calling `interpolate` for zero durations. Re-run all 10 render smoke tests.

### 51. `lyric-videos` — **PASS**

- **PASS:** Exact registry/manifest parity; all variants dispatch through `VARIANTS`; focused compile passes; fallback lyrics, word timings, and translation protect the empty optional arrays used by the registries; no network or nondeterministic calls found.
- **Polish note:** `word-pop` intentionally shows the first fallback word before the first timing begins (`Math.max(0, index)`); verify this is desired during visual QA, but it is not a mechanical blocker.

### 52. `waveform-stories` — **PASS**

- **PASS:** Exact IDs and wrappers; `samples()` supplies deterministic procedural data when registries provide `waveform: []`; all ten variants use distinct layouts; focused compile passes; no network/randomness.
- **Minor robustness note:** `waveform-scrub` accepts an unconstrained `progress` prop and can position its scrubber beyond the frame (`left` below 0% or above 100%). Clamp user-supplied progress before CSS interpolation; registry defaults are safe.

### 53. `album-reveals` — **FAIL / major**

- **PASS:** Exact IDs/variants, complete defaults, wrapper parity, focused compile, safe track fallback, deterministic procedural artwork.
- **MAJOR:** `src/families/album-reveals.tsx:70` renders `new Date().getFullYear()` in `BackCover`. The same default props produce different pixels across years, violating the library's deterministic-render contract and making cached previews/review comparisons unstable.
- **Fix:** add a `copyrightYear` prop with a fixed registry default, or use a fixed/static value; re-render/review the back-cover template.

### 54. `dj-set-visuals` — **PASS**

- **PASS:** Exact registry/manifest parity, all 10 wrapper IDs, safe deterministic beat fallback and seeded motion, no network/randomness, focused compile passes. `safeIntensity()` prevents the normal intensity range from generating invalid animation values; setlist has an internal nonempty fallback.
- **Polish note:** The family intentionally avoids rapid strobing; confirm the desired energy level in contact-sheet/video QA.

### 55. `beat-synced-type` — **PASS**

- **PASS:** Exact IDs/variants, focused compile passes, normalized beat fallback and deterministic text/beat motion, complete default props, wrapper parity, no network/randomness.
- **Minor robustness note:** If callers explicitly provide `text: ""` and omit `words`, `textWords()` returns an empty array and several variants use modulo `words.length`; reject/replace empty text at the public boundary. All registry defaults contain nonempty text.

### 56. `podcast-clips` — **PASS**

- **PASS:** Exact IDs, deterministic waveform fallback and caption timing fallback, all wrappers present, complete defaults, focused compile, no audio-analysis dependency/network/randomness. Optional portrait/media URLs are not required by defaults.

### 57. `cinematic-credits` — **PASS**

- **PASS:** Exact manifest IDs/variants, focused compile and wrapper parity; deterministic seeded treatments; list fallbacks keep default credits populated; optional image URL is isolated from defaults; no network/randomness in default execution.
- **Minor polish note:** Confirm long credit rows and rolling-credit density at narrow/mobile compositions during visual QA.

### 58. `film-trailers` — **PASS**

- **PASS:** Exact IDs/variants, complete registry defaults, focused compile, deterministic procedural shot fallback, wrapper factories pin the variant correctly, and no required external media/network.
- **Minor robustness note:** `Frame` divides by optional `intensity` (`20 / intensity`); clamp intensity to a positive minimum before constructing the interpolate range so an invalid caller value cannot produce a descending/infinite range. Registry defaults omit this optional prop and are safe.

### 59. `photo-montage` — **FAIL / major**

- **PASS:** Exact registry parity, complete defaults, focused compile, seeded procedural placeholders, optional image/focal-point fallbacks, and wrapper parity.
- **MAJOR:** `src/families/photo-montage.tsx:174-193` names the variant `photo-wipe` and computes a `reveal`/`x` separator, but line 185 renders the active `Tile` at `inset: 0` for the entire segment. No clip-path/mask/second image is tied to `reveal`; the photo is fully visible from frame 0 and only a vertical accent line moves. This fails the advertised reusable wipe mechanic.
- **Fix:** place the incoming tile in a clipped wrapper whose width/clip inset is driven by `reveal`, or render old/new tiles and animate the clip boundary. Re-render this variant and inspect the transition.

### 60. `travel-films` — **PASS**

- **PASS:** Exact IDs/variants, deterministic procedural route/photo fallback, nonempty stops/captions fallbacks, safe empty image handling, wrapper parity via `Object.fromEntries(VARIANTS.map(...))`, focused compile, and no network/randomness required.
- **Minor polish note:** `MapPanel` uses fixed SVG IDs based only on compactness; this is safe for the current one-map-per-variant layouts, but unique IDs would be preferable if panels become composable.

### 61. `wedding-films` — **PASS with minor polish**

- **PASS:** Exact IDs/defaults/wrappers, deterministic procedural photo/petal fallback, focused compile, and no network/randomness required.
- **MINOR:** `Base` at `src/families/wedding-films.tsx:84-86` appends `<FadeEdges ...><div /></FadeEdges>` after `{children}` instead of wrapping the children. The intended family-level fade therefore applies only to an empty div; current variants have their own entrance/exit motion, so this is not a default render crash, but the shared transition is ineffective.
- **Fix:** wrap `{children}` in `FadeEdges` (or remove the empty wrapper and keep explicit per-variant timing).

### 62. `fashion-editorial` — **PASS**

- **PASS:** Exact registry/manifest parity, 10 distinct layout variants, deterministic procedural image fallback, focused compile, wrapper parity, no network/randomness in defaults.
- **Minor code-quality note:** `ImageOrField` declares `className` but does not destructure/use it at `src/families/fashion-editorial.tsx:48`; remove it or wire it through. It does not affect current registry renders.

### 63. `real-estate-films` — **PASS**

- **PASS:** Exact IDs/defaults/wrappers, focused compile, deterministic asset-free property backdrops, safe room/feature/plan fallbacks, and no required network/randomness. The variant factory pins each registry ID to its intended variant.
- **Minor polish note:** Validate text-safe regions and long listing names in visual QA; several layouts use large fixed/clamped serif sizes.

### 64. `food-films` — **PASS**

- **PASS:** Exact IDs/defaults/wrappers, focused compile, deterministic procedural food-field/plate fallback, safe ingredient/step/menu/nutrition fallbacks, and no required network/randomness.
- **Minor polish note:** Review long dish names, ingredient labels, and nutrition rows in visual QA; several captions use large fixed/clamped type and fixed two-column grids.

## Required follow-up

1. Fix and re-gate `music-visualizers` (runtime crash).
2. Replace `new Date().getFullYear()` in `album-reveals` with deterministic input/default.
3. Implement a real clip/mask wipe in `photo-montage`.
4. Run the targeted render gate for all 150 templates, then contact-sheet/video QA and re-review any visual defects.
