# Official Remotion source survey / steal-list

**Date:** 2026-08-22  
**Scope:** official `remotion-dev` repositories and the official Remotion monorepo, inspected from source rather than README claims.  
**Purpose:** identify mechanics worth adapting into the template library; this is a research artifact, not a license grant.

## Executive summary

The strongest official material is not a single ready-made 750-template corpus. It is a set of reusable mechanics:

1. **Animated captions / word timing** (`template-audiogram`, official caption examples).
2. **Audio-reactive waveform and spectrum rendering** (`template-audiogram`, `template-music-visualization`, official `AudioVisualization`).
3. **Token-level code morphing and annotation callouts** (`template-code-hike`).
4. **3D device mockups with a video texture** (`template-three`, official ThreeScene example).
5. **Scene graphs with enter/exit springs, dynamic sequences, and interpolated styles** (`template-recorder`, `@remotion/animation-utils`).
6. **Composable custom transitions** (`transitions-video`, official transition example).
7. **Path morphing and shape effects** (official `packages/example/src/Paths` and `@remotion/paths`/`@remotion/shapes`).
8. **Map route/camera choreography** (`mapbox-example`, official SwitzerlandMap example).
9. **Metadata-driven dimensions/duration** (`template-code-hike` and official template roots).
10. **Canvas/WebGL transition hooks with render synchronization** (`gl-transitions`).

The four requested product gaps—screenshot UI, iPhone mockups, scroll effects, and website showcases—are supported by this prior art, but none of the surveyed repos is a drop-in, license-clean 40-template implementation for this library. Build original family engines using the mechanics below; do not copy code from `UNLICENSED` template repos without a separate legal decision.

## Provenance and license posture

The following shallow clones were inspected at the recorded commit. GitHub API was authenticated as `ali-abassi`; repository metadata and actual source files were checked.

| Source | Commit inspected | Repository/API license signal | Practical disposition |
|---|---:|---|---|
| [`remotion-dev/remotion`](https://github.com/remotion-dev/remotion) | `10db9de` | `LICENSE.md` contains Remotion Free/Company License; GitHub reports `NOASSERTION` | Mechanics may be used only within the Remotion license. It explicitly permits custom video/image use and modifications for eligible users, but disallows copying/modifying Remotion to sell, rent, license, relicense, or sublicense a derivative of Remotion. Legal review required for a template-library product. |
| [`template-audiogram`](https://github.com/remotion-dev/template-audiogram/tree/ddc7ec4) | `ddc7ec4` | `package.json` says `UNLICENSED`; no repo license detected | **Reference/bank only**, do not copy implementation until Remotion grants/clarifies permission. |
| [`template-code-hike`](https://github.com/remotion-dev/template-code-hike/tree/ff4a4dc) | `ff4a4dc` | `package.json` says `UNLICENSED` | **Reference/bank only**; additionally depends on Code Hike and Polished. |
| [`template-music-visualization`](https://github.com/remotion-dev/template-music-visualization/tree/b5d3113) | `b5d3113` | `package.json` says `UNLICENSED` | **Reference/bank only**; use API concepts, not copied code. |
| [`template-three`](https://github.com/remotion-dev/template-three/tree/4272f1a) | `4272f1a` | `LICENSE.md` MIT; GitHub API MIT | **Steal-now mechanically** after preserving MIT notice. Check bundled media/assets separately. |
| [`mapbox-example`](https://github.com/remotion-dev/mapbox-example/tree/2421261) | `2421261` | `package.json` says `UNLICENSED`; no repo license detected | **Avoid copying**. Reimplement from public Mapbox/Turf APIs only after checking Mapbox token/style/data terms. |
| [`typewriter`](https://github.com/remotion-dev/typewriter/tree/a31b60a) | `a31b60a` | `package.json` says `UNLICENSED` | Reference only; reimplement the small timing idea. |
| [`gl-transitions`](https://github.com/remotion-dev/gl-transitions/tree/128ba68) | `128ba68` | `package.json` says `UNLICENSED`; third-party `gl-transitions` dependency | Reference only; dependency and shader licenses require review. |
| [`transitions-video`](https://github.com/remotion-dev/transitions-video/tree/8d4b188) | `8d4b188` | `package.json` says `UNLICENSED` | Reference only; reimplement transition math with current Remotion APIs. |
| [`trailer`](https://github.com/remotion-dev/trailer/tree/63c2a66) | `63c2a66` | `package.json` says `UNLICENSED`; contains media/font assets | Avoid copying assets. Use as visual reference only. |
| [`recorder`](https://github.com/remotion-dev/recorder/tree/626a0ef) | `626a0ef` | no package license field observed; source repo governed by Remotion terms | Reference architecture only; do not copy wholesale. |

**Important:** `UNLICENSED` is not an open-source permission. “Official” means provenance, not permission to redistribute source. The current product should implement clean-room equivalents unless a license/permission decision is recorded.

## Ranked mechanics

### 1. 3D phone/tablet mockup with video texture — `steal-now` (from MIT source)

- **Source:** [`template-three/src/Phone.tsx`](https://github.com/remotion-dev/template-three/blob/4272f1a/src/Phone.tsx), [`template-three/src/Scene.tsx`](https://github.com/remotion-dev/template-three/blob/4272f1a/src/Scene.tsx), [`template-three/src/helpers/rounded-rectangle.ts`](https://github.com/remotion-dev/template-three/blob/4272f1a/src/helpers/rounded-rectangle.ts).
- **Verified mechanics:** `Phone.tsx:35-67` combines continuous Y rotation with a spring entrance rotation/translation; `:82-110` creates an `OffscreenCanvas`, updates a Three `CanvasTexture` from `onVideoFrame`; `:115-136` maps the texture into a rounded device mesh. `Scene.tsx` declares `phoneColor` and `deviceType` schema and renders through `ThreeCanvas`.
- **Proposed family:** `iphone-mockups`: device-hero, app-screen-carousel, notification-demo, tilt-orbit, multi-device-lineup, feature-callouts, app-store-showcase, light-dark-comparison, portrait-reel, device-handoff.
- **Adaptation cost:** high (new dependency surface: `@remotion/three`, R3F, Three; render smoke needs WebGL/texture path). A 2D CSS rounded-device fallback should remain available.
- **Dependencies:** `@remotion/three`, `@remotion/media`, `@react-three/fiber`, `three`, `mediabunny`; optional `@remotion/zod-types`.
- **License/provenance:** MIT repo; preserve `template-three/LICENSE.md` notice if code is copied. New original family code is safer.

### 2. Caption pages with exact frame windows — `steal-now` mechanically

- **Source:** [`template-audiogram/src/Audiogram/Captions.tsx`](https://github.com/remotion-dev/template-audiogram/blob/ddc7ec4/src/Audiogram/Captions.tsx), [`template-audiogram/src/Audiogram/Main.tsx`](https://github.com/remotion-dev/template-audiogram/blob/ddc7ec4/src/Audiogram/Main.tsx), official [`packages/example/src/CaptionsTester/AnimatedCaptions.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/CaptionsTester/AnimatedCaptions.tsx).
- **Verified mechanics:** `Captions.tsx` converts caption milliseconds to frames, windows captions with `useMemo`, computes the current sentence, lays out lines, then renders only currently active words. Official AnimatedCaptions `:128-169` creates pages, computes start/end frames from milliseconds, uses nested `Sequence`s, and premounts one FPS.
- **Proposed families/variants:** `caption-kinetics`: karaoke-highlight, word-pop, sentence-card, two-line-safe-area, speaker-label, caption-bounce, caption-wipe, caption-outline, caption-emphasis, caption-chapter.
- **Adaptation cost:** low/medium; use the current library's deterministic props and avoid upstream component copies. Need `@remotion/captions` or an internal caption schema.
- **Dependencies:** `@remotion/captions`, `@remotion/layout-utils` if using text measurement; optional Google fonts.
- **Verdict:** `steal-now` as a clean-room mechanic; source repo itself is `UNLICENSED`.

### 3. Audio-reactive waveform/spectrum with normalized frequency curves — `steal-now` mechanically

- **Source:** [`template-music-visualization/src/Visualizer/Main.tsx`](https://github.com/remotion-dev/template-music-visualization/blob/b5d3113/src/Visualizer/Main.tsx), [`template-music-visualization/src/helpers/process-frequency-data.ts`](https://github.com/remotion-dev/template-music-visualization/blob/b5d3113/src/helpers/process-frequency-data.ts), [`template-audiogram/src/Audiogram/Oscilloscope.tsx`](https://github.com/remotion-dev/template-audiogram/blob/ddc7ec4/src/Audiogram/Oscilloscope.tsx), [`template-audiogram/src/Audiogram/Spectrum.tsx`](https://github.com/remotion-dev/template-audiogram/blob/ddc7ec4/src/Audiogram/Spectrum.tsx), official [`packages/example/src/AudioVisualization/index.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/AudioVisualization/index.tsx).
- **Verified mechanics:** official `AudioVisualization` calls `useAudioData`, `visualizeAudio`, and `visualizeAudioWaveform` per frame; the music template uses a dedicated logarithmic frequency index, low-frequency boost, dynamic-range power curve, and normalization (`process-frequency-data.ts:21-70`).
- **Proposed families/variants:** `audio-visuals`: radial-spectrum, mirrored-bars, oscilloscope-line, bass-orb, waveform-ribbon, frequency-tunnel, particle-reactive, lyric-reactive, stereo-split, album-card-reactive.
- **Adaptation cost:** medium; input audio must be available during render, so defaults need a deterministic bundled/procedural mode for the current asset-free gate.
- **Dependencies:** `@remotion/media-utils`, `@remotion/media`, optional `@remotion/captions`; current project can initially use deterministic pseudo-spectrum and add real-audio mode later.
- **Verdict:** `steal-now` conceptually; do not copy `UNLICENSED` source.

### 4. Token-level code morphing with delayed annotations — `bank`

- **Source:** [`template-code-hike/src/CodeTransition.tsx`](https://github.com/remotion-dev/template-code-hike/blob/ff4a4dc/src/CodeTransition.tsx), [`template-code-hike/src/annotations/Callout.tsx`](https://github.com/remotion-dev/template-code-hike/blob/ff4a4dc/src/annotations/Callout.tsx), [`template-code-hike/src/calculate-metadata/calculate-metadata.tsx`](https://github.com/remotion-dev/template-code-hike/blob/ff4a4dc/src/calculate-metadata/calculate-metadata.tsx).
- **Verified mechanics:** `CodeTransition.tsx:28-79` snapshots DOM/token state, calculates token transitions, maps option-specific delay/duration into frame interpolation, applies a bezier easing, and releases `delayRender` only after applying styles. `Callout.tsx:20-67` positions an annotation from its source column and fades it in after frame 25. Metadata computes natural code width with `measureText` and returns even MP4 dimensions.
- **Proposed families/variants:** `code-story`: code-diff-morph, token-highlight, error-callout, architecture-tour, terminal-command, code-zoom-focus, before-after-snippet, annotation-ladder, typewriter-code, syntax-theme-swap.
- **Adaptation cost:** medium/high; Code Hike and syntax parsers are large dependencies. For this library, preserve the visual contract with a simple token model first.
- **Dependencies:** `codehike`, `@code-hike/lighter`, `@remotion/layout-utils`, `polished`, `zod`.
- **License/provenance:** template is `UNLICENSED`; bank mechanics and reimplement.

### 5. Scene graph with enter/exit springs, style interpolation, and nested sequences — `bank`

- **Source:** official [`packages/template-recorder/remotion/scenes/Scene.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/template-recorder/remotion/scenes/Scene.tsx), [`packages/animation-utils/src/transformation-helpers/interpolate-styles/index.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/animation-utils/src/transformation-helpers/interpolate-styles/index.tsx), [`packages/template-recorder/remotion/animations/scene-transitions.ts`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/template-recorder/remotion/animations/scene-transitions.ts).
- **Verified mechanics:** recorder `Scene.tsx:140-199` computes enter and exit progress with `spring`, maps `[0,1,2]` to start/center/end style using `interpolateStyles`, and nests each scene in a `Sequence` with `premountFor`. `interpolate-styles` recursively handles colors, units, transform functions, and numbers while rejecting incompatible structures (`:41-165`).
- **Proposed families/variants:** `scene-choreography`: chapter-stack, horizontal-slide-story, vertical-story, zoom-pan-scene, split-screen-scenes, title-to-content, recorder-tour, table-of-contents, endcard-build, sound-cued-scene.
- **Adaptation cost:** medium; copy no code until license review, but current library can implement a smaller `interpolateStyles`-like helper for known properties.
- **Dependencies:** `@remotion/animation-utils`, `remotion`; recorder adds captions, media, layout, and sound effects.
- **Verdict:** `bank` due to Remotion license and integration breadth; high leverage.

### 6. Composable star/shape transition with custom timing — `bank`

- **Source:** official [`packages/example/src/Transitions/CustomTransition.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/Transitions/CustomTransition.tsx), [`packages/transitions`](https://github.com/remotion-dev/remotion/tree/10db9de/packages/transitions); older visual reference [`transitions-video/src/presentations/wheelspin.tsx`](https://github.com/remotion-dev/transitions-video/blob/8d4b188/src/presentations/wheelspin.tsx).
- **Verified mechanics:** official example uses `TransitionSeries`, a custom SVG star clip path via `@remotion/shapes`/`@remotion/paths`, and a timing object whose duration is computed with `measureSpring`; `wheelspin.tsx:20-43` shows anchor-dependent rotation origins and entering/exiting progress.
- **Proposed families/variants:** `shape-transitions`: star-wipe, circle-wipe, polygon-wipe, wheel-spin, anchored-door, iris, blob-reveal, diamond-cut, radial-slice, film-burn-mask.
- **Adaptation cost:** medium; easy if current Remotion version includes transitions/shapes; test odd-sized dimensions and IDs for deterministic SVG clip paths.
- **Dependencies:** `@remotion/transitions`, `@remotion/shapes`, `@remotion/paths`, `remotion`.
- **Verdict:** `bank`; implement original versions in the current library.

### 7. Path morphing and shape evolution — `steal-now` mechanically

- **Source:** official [`packages/example/src/Paths/PathMorph.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/Paths/PathMorph.tsx), [`ShapesMorph.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/Paths/ShapesMorph.tsx), [`PathEvolve.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/Paths/PathEvolve.tsx), and [`packages/paths`](https://github.com/remotion-dev/remotion/tree/10db9de/packages/paths).
- **Mechanic:** interpolate SVG path geometry and stroke drawing progress for logo/icon morphs, line reveals, route maps, and abstract transitions.
- **Proposed families/variants:** `svg-path-motion`: logo-morph, icon-morph, line-draw, route-trace, signature-write, liquid-blob, chart-path-build, mask-reveal, orbit-path, geometric-evolution.
- **Adaptation cost:** low/medium; must normalize path commands or use the official path utilities.
- **Dependencies:** `@remotion/paths`, optionally `@remotion/shapes`.
- **Verdict:** `steal-now` as an API pattern; source implementation remains governed by Remotion terms.

### 8. Map route and moving-camera choreography — `bank`

- **Source:** [`mapbox-example/src/Composition.tsx`](https://github.com/remotion-dev/mapbox-example/blob/2421261/src/Composition.tsx), [`mapbox-example/src/routes.ts`](https://github.com/remotion-dev/mapbox-example/blob/2421261/src/routes.ts), official [`packages/example/src/SwitzerlandMap/ZurichToStuttgartMap.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/SwitzerlandMap/ZurichToStuttgartMap.tsx).
- **Verified mechanics:** Mapbox example uses two GeoJSON routes, computes route distance, derives frame-based phase, samples both routes with Turf, then sets a free camera position and look-at target (`Composition.tsx:78-121`). It also uses `delayRender` while map/style/idle events settle.
- **Proposed families/variants:** `map-motion`: route-trace, camera-flyover, city-hop, delivery-route, heatmap-pulse, pin-drop-tour, geographic-zoom, satellite-to-street, border-reveal, weather-map.
- **Adaptation cost:** high and credential-sensitive; not appropriate for the current asset-free smoke gate. Build a procedural SVG map family first.
- **Dependencies:** `mapbox-gl`, `@turf/turf`, token/style/data terms; `useDelayRender`.
- **Verdict:** `bank` for optional premium integration; `avoid` as a default dependency.

### 9. Canvas/WebGL shader transition with render gating — `bank`

- **Source:** [`gl-transitions/src/GLTransitions.tsx`](https://github.com/remotion-dev/gl-transitions/blob/128ba68/src/GLTransitions.tsx), [`gl-transitions/src/init.ts`](https://github.com/remotion-dev/gl-transitions/blob/128ba68/src/init.ts), [`gl-transitions/src/gl-transition.tsx`](https://github.com/remotion-dev/gl-transitions/blob/128ba68/src/gl-transition.tsx).
- **Verified mechanics:** initialize an off-DOM canvas asynchronously using transition name/typed params, call `delayRender`, continue once the draw function exists, then draw the exact current frame. This is a useful pattern for browser/WebGL effects.
- **Proposed families/variants:** `shader-transitions`: dissolve, pixelate, kaleidoscope, displacement, chromatic-wipe, zoom-blur, liquid, glitch-grid, noise-wipe, lens-distort.
- **Adaptation cost:** high; headless browser/WebGL variance, shader dependencies, and per-frame canvas correctness need dedicated gates.
- **Dependencies:** `gl-transitions`, `gl-shader`, `gl-texture2d`, Buffer/browser canvas; licensing differs by shader package.
- **Verdict:** `bank` for a later premium wave; do not make it a prerequisite for 1,000 asset-free templates.

### 10. Text fitting + rounded SVG text boxes — `steal-now` mechanically

- **Source:** official [`packages/example/src/Title/FitTextOnNLines.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/Title/FitTextOnNLines.tsx), [`packages/layout-utils/src/layouts/fit-text.ts`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/layout-utils/src/layouts/fit-text.ts), [`packages/rounded-text-box`](https://github.com/remotion-dev/remotion/tree/10db9de/packages/rounded-text-box).
- **Verified mechanics:** `FitTextOnNLines.tsx` uses `fitTextOnNLines`, measures each resulting line, and calls `createRoundedTextBox` to generate a precise SVG background; this avoids clipping across title-card aspect ratios.
- **Proposed families/variants:** `adaptive-type`: fit-title, quote-card, subtitle-box, lower-third-fit, chat-bubble, metric-card-fit, multiline-hero, code-label-fit, vertical-safe-title, dynamic-endcard.
- **Adaptation cost:** low; strong candidate for a shared primitive and visual regression tests.
- **Dependencies:** `@remotion/layout-utils`, `@remotion/rounded-text-box`.
- **Verdict:** `steal-now` as a clean-room API integration.

### 11. Metadata-driven dimensions and duration — `steal-now` mechanically

- **Source:** [`template-code-hike/src/calculate-metadata/calculate-metadata.tsx`](https://github.com/remotion-dev/template-code-hike/blob/ff4a4dc/src/calculate-metadata/calculate-metadata.tsx), [`template-code-hike/src/Root.tsx`](https://github.com/remotion-dev/template-code-hike/blob/ff4a4dc/src/Root.tsx), [`template-audiogram/src/Root.tsx`](https://github.com/remotion-dev/template-audiogram/blob/ddc7ec4/src/Root.tsx).
- **Mechanic:** calculate width from measured content, force an even MP4 width, derive duration from input items, and return resolved props. This is useful for agent-driven templates where content length is unknown at authoring time.
- **Proposed families/variants:** `dynamic-composition`: content-fit-code, caption-length, list-to-video, quote-fit, chart-data-duration, timeline-auto-length, screenshot-tour-auto-length, website-section-auto-length, chapter-auto-length, transcript-auto-length.
- **Adaptation cost:** low/medium; add Zod schemas and robust missing-input fallback.
- **Dependencies:** `remotion`, `@remotion/layout-utils`, `zod`.
- **Verdict:** `steal-now` as a pattern.

### 12. Asset synchronization via `delayRender` / `continueRender` — `steal-now` mechanically

- **Source:** [`mapbox-example/src/Composition.tsx`](https://github.com/remotion-dev/mapbox-example/blob/2421261/src/Composition.tsx), [`gl-transitions/src/GLTransitions.tsx`](https://github.com/remotion-dev/gl-transitions/blob/128ba68/src/GLTransitions.tsx), [`template-code-hike/src/CodeTransition.tsx`](https://github.com/remotion-dev/template-code-hike/blob/ff4a4dc/src/CodeTransition.tsx), official [`packages/core/src/use-delay-render.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/core/src/use-delay-render.tsx).
- **Mechanic:** prevent frame capture before fonts, maps, DOM snapshots, or WebGL initialization are ready. Every async family should have a bounded timeout/error path.
- **Proposed families/variants:** any media/UI family; especially `screenshot-ui` image decode, `website-showcase` browser-like assets, `shader-transitions`, and `iphone-mockups`.
- **Adaptation cost:** low but operationally important.
- **Verdict:** `steal-now` as a reliability rule, not a copied implementation.

### 13. Typewriter / character-timing reveal — `bank`

- **Source:** [`typewriter/src/Video.tsx`](https://github.com/remotion-dev/typewriter/blob/a31b60a/src/Video.tsx), [`typewriter/src/Composition.tsx`](https://github.com/remotion-dev/typewriter/blob/a31b60a/src/Composition.tsx).
- **Mechanic:** frame-based text reveal with composition-driven timing; combine with cursor blink and line wrapping.
- **Proposed families/variants:** `type-reveals`: terminal-type, code-type, headline-type, handwritten-type, delete-and-replace, cursor-blink, phrase-punch, multi-column-type, type-to-callout, command-result.
- **Adaptation cost:** low; write an original deterministic implementation.
- **Verdict:** `bank` because repo is `UNLICENSED`.

### 14. Recorder-style scene transitions plus sound-effect hooks — `bank`

- **Source:** [`recorder/remotion/scenes/Scene.tsx`](https://github.com/remotion-dev/recorder/blob/626a0ef/remotion/scenes/Scene.tsx), [`recorder/remotion/animations/scene-transitions.ts`](https://github.com/remotion-dev/recorder/blob/626a0ef/remotion/animations/scene-transitions.ts), [`recorder/remotion/scenes/VideoScene/SoundEffects.tsx`](https://github.com/remotion-dev/recorder/blob/626a0ef/remotion/scenes/VideoScene/SoundEffects.tsx).
- **Mechanic:** discriminated scene types, previous/next scene context, conditionally applied enter/exit effects, and sound effects only when a scene enters.
- **Proposed families/variants:** `product-demo-scenes`: cursor-click-scene, browser-tour, chapter-title, section-divider, feature-callout, error-recovery, before-after, endcard, table-of-contents, product-flow.
- **Adaptation cost:** medium; current library can implement scene context without recorder's editor state.
- **Verdict:** `bank`.

### 15. High-quality compositing/chart staging from official examples — `steal-now` mechanically

- **Source:** official [`packages/example/src/BarChart.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/BarChart.tsx), [`packages/example/src/LightLeak/index.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/LightLeak/index.tsx), [`packages/example/src/Starburst/index.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/Starburst/index.tsx), [`packages/example/src/StillZoom/index.tsx`](https://github.com/remotion-dev/remotion/blob/10db9de/packages/example/src/StillZoom/index.tsx).
- **Verified mechanics:** `BarChart.tsx:24-37` staggers per-item bar growth and labels with eased interpolation; ambient glow is separately staged (`:134-151`). The other examples provide light leaks, starbursts, and still-image zoom primitives.
- **Proposed families/variants:** `presentation-finishes`: chart-stagger, ambient-glow, light-leak, starburst, still-zoom, image-pan, glow-title, data-highlight, metric-reveal, cinematic-endcard.
- **Adaptation cost:** low; mostly current primitive-level work.
- **Verdict:** `steal-now` as design/mechanics inspiration; do not copy complete example files wholesale.

## Deduplicated expansion ideas (20+)

These are concrete family/variant directions derived from the inspected source. They are intentionally deduplicated against the four current requested gaps where possible:

1. `iphone-device-hero` — spring entrance + continuous 3D rotation.
2. `iphone-app-carousel` — texture swap between device screens.
3. `iphone-notification-demo` — notification sheet animates over device content.
4. `iphone-feature-callouts` — anchored arrows/labels around device.
5. `tablet-lineup` — phone/tablet multi-device staging.
6. `screenshot-zoom-focus` — camera-like crop/scale to a UI region.
7. `screenshot-before-after` — clipped split comparison.
8. `screenshot-annotation-ladder` — timed numbered callouts.
9. `website-section-tour` — scene graph of sections with enter/exit springs.
10. `website-responsive-breakpoints` — desktop/tablet/mobile layout morph.
11. `website-tab-switcher` — content panel transition with active tab.
12. `website-cursor-walkthrough` — deterministic cursor route and click pulses.
13. `scroll-page-smooth` — frame-to-scroll interpolation with section highlights.
14. `scroll-horizontal-gallery` — horizontal sequence with snap points.
15. `scroll-code-follow` — code window scroll + highlighted line.
16. `scroll-chat-feed` — incoming messages with a moving viewport.
17. `audio-radial-spectrum` — normalized logarithmic frequency bars.
18. `audio-bass-orb` — volume drives orb scale/glow.
19. `caption-karaoke` — current word highlight within paginated lines.
20. `caption-speaker-switch` — speaker color/layout switches by caption pages.
21. `code-token-morph` — token-level old/new code transition.
22. `code-annotation-callout` — column-anchored explanatory bubble.
23. `code-error-repair` — error annotation then corrected snippet.
24. `svg-logo-morph` — path geometry interpolation.
25. `svg-route-trace` — path length reveal.
26. `shape-star-wipe` — custom TransitionSeries clip path.
27. `shape-anchor-wheel` — edge-anchored rotation presentation.
28. `map-route-trace` — procedural route with moving marker.
29. `map-camera-flyover` — path-following camera using local coordinates.
30. `adaptive-fit-title` — text measurement + rounded background.
31. `adaptive-chat-bubble` — dynamic multi-line bubble dimensions.
32. `dynamic-transcript-duration` — duration derived from caption content.
33. `shader-pixel-dissolve` — canvas/WebGL per-frame draw hook.
34. `shader-displacement-wipe` — typed transition parameters.
35. `scene-table-of-contents` — chapter list driven by scene metadata.
36. `scene-sound-cued-entry` — sound effect tied to enter condition.
37. `typewriter-terminal` — deterministic character reveal/cursor.
38. `typewriter-delete-replace` — erase then write a new phrase.
39. `light-leak-photo-transition` — composited leak over stills.
40. `starburst-product-reveal` — radial accent synced to product entrance.

## Integration recommendations for the current library

### Wave 1: safe, asset-free, low dependency

- Add clean-room `adaptive-fit-title`, `svg-logo-morph`, `caption-karaoke`, `typewriter-terminal`, `shape-star-wipe`, and `scene-table-of-contents` primitives/families.
- Add deterministic pseudo-audio mode to `audio-*` templates so the current render gate stays network/asset-free; add real audio as an opt-in prop.
- Add shared `fitText`/layout utilities and a strict `delayRender` timeout helper.

### Wave 2: requested UI families

- Build `screenshot-ui`, `iphone-mockups`, `scroll-effects`, and `website-showcase` as original engines.
- Use the MIT `template-three` code only if preserving its notice is acceptable; otherwise use a clean-room CSS device frame for the default path and make Three an optional enhancement.
- Model each family around deterministic `variant` unions, as the current library already does. Avoid positional registry mapping.

### Wave 3: optional dependencies / premium integrations

- Mapbox/Turf route scenes, WebGL shader transitions, full Code Hike token morphing, and recorder-grade media scenes should be separate optional packs. They are not suitable as required dependencies for every template.
- Every optional family needs: dependency declaration, license/provenance ledger, missing-credential fallback, timeout/error path, reduced-scale smoke test, and a visual review pass.

## Gaps and risks

- **No official source found that provides 750 license-clean, ready-to-redistribute templates.** The official repos are examples/templates, not a wholesale catalog license.
- Most specialized template repos report `UNLICENSED` in `package.json`; source inspection proves mechanics but not reuse permission.
- `template-three` is MIT, but its media/assets and transitive dependencies still need separate checks.
- Mapbox source requires `REMOTION_MAPBOX_TOKEN` and external style/data terms; it cannot be an asset-free default.
- WebGL/Three/canvas families can behave differently in headless rendering; they need targeted smoke and visual QA.
- Audio/caption examples require real media or caption inputs; provide procedural defaults for the existing gate.
- Metadata-driven sizing can create odd dimensions; force even MP4 dimensions and clamp minimums.
- Async rendering patterns must never leave unresolved handles; add bounded delay/cancel paths.
- The official Remotion license changes in Remotion 5.0 according to `remotion/LICENSE.md`; re-check terms before adapting future commits.

## Search and verification record

Three distinct source approaches were used:

1. **Official organization repository search:** `gh api search/repositories?q=org%3Aremotion-dev`, then selected active repos by stars/activity and inspected their source trees.
2. **Official monorepo package/example search:** source search across `packages/example`, `packages/template-*`, `packages/animation-utils`, `packages/layout-utils`, `packages/paths`, and `packages/transitions`.
3. **Direct source inspection:** shallow-cloned repositories and read the exact implementation files listed above; captured commit SHAs and package/license metadata.

Top five mechanics were verified directly in code: 3D phone texture (`template-three/src/Phone.tsx`), timed captions (`template-audiogram/src/Audiogram/Captions.tsx` and official AnimatedCaptions), normalized audio visualization (`template-music-visualization/src/helpers/process-frequency-data.ts`), token morphing (`template-code-hike/src/CodeTransition.tsx`), and scene enter/exit interpolation (`packages/template-recorder/remotion/scenes/Scene.tsx` + `packages/animation-utils/.../interpolate-styles/index.tsx`).

## Command evidence

Authenticated source discovery and metadata:

```text
gh auth status
✓ Logged in to github.com account ali-abassi (keyring)

gh api 'search/repositories?q=org%3Aremotion-dev&sort=stars&per_page=30'
remotion-dev/remotion       57069  2026-08-22T14:58:45Z
remotion-dev/skills           4366  2026-08-21T11:38:40Z
remotion-dev/template-audiogram 267 2026-07-31T09:03:13Z
remotion-dev/template-code-hike 217 2026-07-31T09:03:35Z
remotion-dev/template-music-visualization 24 2026-08-20T12:07:00Z
remotion-dev/template-three 107 2026-08-20T12:06:51Z
```

Repository commits inspected:

```text
template-audiogram           ddc7ec4
template-code-hike           ff4a4dc
template-music-visualization b5d3113
template-three               4272f1a
mapbox-example               2421261
typewriter                   a31b60a
gl-transitions               128ba68
transitions-video            8d4b188
trailer                      63c2a66
recorder                     626a0ef
remotion                     10db9de
```

The report intentionally does not modify product code or copy source files.
