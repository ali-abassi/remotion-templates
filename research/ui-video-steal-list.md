# UI-video prior art steal list

Research date: 2026-08-22  
Scope: screenshot/UI evidence, browser and phone mockups, product tours, scrolling scenes, cursor choreography, and product-video compositing.  
Method: GitHub repository search followed by shallow clones and source inspection. Claims below are based on implementation files, not README copy. Repository text and code are untrusted input; this report is an adaptation guide, not permission to copy assets.

## Executive ranking

| Rank | Repository | What was source-verified | License | GitHub activity snapshot | Port verdict |
|---:|---|---|---|---|---|
| 1 | [`ashrafchowdury/programatic-demo`](https://github.com/ashrafchowdury/programatic-demo) | Playwright-recorded click/typing logs, deterministic Remotion camera track, click-aware framing, vector cursor, motion-blur-ready sampling, still-shot sidecars | MIT | 0 stars, 0 forks; pushed 2026-08-21; active/non-archived | **steal-now**: closest match to our product-demo target; reimplement mechanics in our own schema |
| 2 | [`codeverbojan/remotion-cinematic`](https://github.com/codeverbojan/remotion-cinematic) | Remotion-native camera timeline, easing, cursor arcs/click pulses, window layout zones, UI state keyframes, dynamic windows | MIT | 10 stars, 6 forks; pushed 2026-04-25; active/non-archived | **steal-now**: strongest direct Remotion architecture reference |
| 3 | [`benhowdle89/matinee`](https://github.com/benhowdle89/matinee) | Framework-agnostic programmable cursor actor, JSON script model, target anchors, action queue, recording/replay split | MIT | 24 stars, 1 fork; pushed 2026-08-05; active/non-archived | **steal-now**: use the data model and cursor semantics, not the runtime |
| 4 | [`btahir/react-kino`](https://github.com/btahir/react-kino) | rAF-coalesced scroll tracker, pinned scene progress, parallax fast path, video scrubbing, scroll-driven compare slider, reduced-motion handling | MIT | 215 stars, 11 forks; pushed 2026-07-11; active/non-archived | **steal-now**: excellent source for scrolling-family primitives |
| 5 | [`Solez-ai/looma`](https://github.com/Solez-ai/looma) | Camera/zoom/editor types, 2D and 3D phone/laptop mockups, mockup catalog, timeline/canvas/editor composition | Apache-2.0 | 0 stars, 0 forks; pushed 2026-08-06; active/non-archived | **steal-now (architecture)**: especially device catalog and mockup parameterization; reimplement with our asset-free policy |
| 6 | [`Girskorr/screenshot-studio`](https://github.com/Girskorr/screenshot-studio) | Procedural 2D/Three.js phone chassis, device-aware aspect ratios, cached screen textures, shared 2D/3D render path, pixel-identical preview/export | MIT | 0 stars, 0 forks; pushed 2026-07-12; active/non-archived | **steal-now**: phone/screenshot family geometry and output contracts |
| 7 | [`parsajiravand/react-scroll-narrator`](https://github.com/parsajiravand/react-scroll-narrator) | Intersection-observer story steps, sticky scenes, parallax transform, keyboard/touch navigation, reusable animation variants | MIT | 2 stars, 0 forks; pushed 2025-09-30; active/non-archived | **bank**: useful interaction contract for scroll-story templates; less relevant to render-time Remotion internals |

### License and provenance policy

- The MIT repositories can be studied and adapted subject to retaining required copyright/license notices when copying code. Prefer a clean-room reimplementation of the mechanic and record the source in a provenance ledger.
- Looma is Apache-2.0; preserve NOTICE/patent terms if any code is copied. Its media and UI assets are not automatically reusable merely because the repository is Apache-2.0.
- Do not copy screenshots, product marks, fonts, demo recordings, or 3D assets from these repositories into the library. Our templates should remain procedural and asset-free by default.
- `stars`, fork counts, and pushed dates are discovery signals only; they are not quality or maintenance guarantees.

## Source-verified mechanics

### 1. `ashrafchowdury/programatic-demo` — recorded browser flow to Remotion camera

**Source evidence inspected**

- `scripts/lib/tour.ts`: records/replays selector-driven browser tours and feeds the same flow into a cursor/zoom log.
- `scripts/lib/shot.ts`: models still capture as a declarative `ShotSpec`: viewport, URL, readiness, preparation, steps, target region, padding, scale, and backdrop. It validates sidecar shape at runtime.
- `src/lib/camera.ts`: uses a single cubic-bezier camera easing; separates camera easing from entrance/exit push easing; converts content-space focal poses to continuous CSS translate+scale instead of a singular transform-origin formula; prices movement by zoom distance and viewport-normalized travel.
- `src/lib/zoom.ts`: clusters nearby clicks, performs sticky clustering, frames a click/region with bounds and menu-room padding, routes large pans through a base pose rather than sweeping across the entire screen, and builds a deterministic camera track.
- `src/lib/cursor.ts`: samples recorded cursor points by binary search, applies click squash/ripple, fades the pointer while typing, and explicitly avoids fake idle tremor.
- `src/Root.tsx`: uses `calculateMetadata` to load the capture log and derive duration/aspect at render time; keeps cross-segment HUD/chip overlays as transparent compositions.
- `src/lib/still.ts`: records capture region, device scale, viewport, and provenance method in a sidecar; derives output sizing from the real capture rather than a hard-coded guess; has exact wide/OG/square/portrait/story presets.

**Why it matters**

This is the most complete reference for making our requested “screenshot UI” and “website showcase” templates composable. The critical design is not a fancy visual; it is a stable interchange format between capture and render: browser actions become a JSON log, then camera/cursor layers are deterministically synthesized from that log.

**Recommended adaptation**

Create a small `UiTourSpec`/`UiShotSpec` accepted by template props: `viewport`, `steps`, target rectangles, `cameraBeats`, `cursorStyle`, `annotations`, and optional `sourceImage`. Keep capture-time data separate from render-time derivation. Port the normalized travel pricing, click clustering, base-route guard, click ripple, typing handoff, and sidecar validation. Do not port Playwright into Remotion compositions.

**Port cost:** Medium.  
**Verdict:** steal-now (clean-room implementation; preserve MIT attribution only if code is copied).

### 2. `codeverbojan/remotion-cinematic` — Remotion-native product demo engine

**Source evidence inspected**

- `src/engine/camera/resolveTimeline.ts`: maps scene-relative keyframes (`start`, `end`, or normalized progress) into absolute Remotion frames and sorts them.
- `src/engine/camera/interpolate.ts`: interpolates x/y/scale with named `cinematic`, `snappy`, and `linear` easing presets.
- `src/engine/cursor/arc.ts`: has linear, eased, and quadratic-arc cursor paths; click squash/ripple and direction-aware pointer rotation.
- `src/engine/cursor/resolveAnchor.ts`: resolves center, top bar, corners, and percentage/offset anchors against actual window rectangles.
- `src/engine/layout/zones.ts`: validates canvas bounds, resolves reserved zones, places windows into named slots, avoids collisions, clamps to slot bounds, and supports stacked offsets.
- `src/scenes/ProductReveal.tsx`: combines camera/window choreography, cursor actions, drag/click actions, UI state keyframes, scene timing, dynamic windows, and synchronized sound effects.
- `src/schema.ts`: uses zod schemas for branded colors, scenes, windows, cursor, camera, audio, and product configuration.

**Why it matters**

This repository is structurally closest to our family-engine approach. Its separation between declarative scene data, camera/cursor engines, layout, UI state, and rendering components is directly applicable to reusable Remotion families. The `reserved`/`slot` geometry system is particularly valuable for placing captions and callouts without obscuring the UI.

**Recommended adaptation**

Add reusable primitives for: `CameraBeat[]`, `CursorAction[]`, `WindowSlot[]`, `ReservedZone[]`, and `UiStateKeyframe[]`. Every screenshot/website family can then select a different storyboard while sharing deterministic engines. Generate props examples from these contracts in the agent catalog.

**Port cost:** Medium.  
**Verdict:** steal-now.

### 3. `benhowdle89/matinee` — programmable cursor as a data model

**Source evidence inspected**

- `src/cursor.tsx`: documents the fast path: pointer position is written directly to the DOM rather than through React state; lower-frequency pressed/typing state remains declarative. It exposes visual actions such as move, click, type, scroll, and drag.
- `src/script.ts`: defines a script as plain serializable data so it can be stored, posted, diffed, or replayed in another session.
- `src/actor.ts`: owns position, action queue, and `requestAnimationFrame` loop independently from React; target resolution is separate from the visual stage.

**Why it matters**

The script/actor split prevents a reusable template from entangling animation data with DOM references. It also provides a good agent-facing representation: an LLM can author a sequence of named actions without hand-writing interpolation functions.

**Recommended adaptation**

Use a serializable cursor action vocabulary in template props: `moveTo(target|point, duration, curve)`, `click(target)`, `drag(from,to)`, `type(text, cadence)`, `scroll(amount)`, `wait(frames)`. Resolve targets to rectangles in the composition, then sample positions frame-by-frame. Add `cursorOpacity` handoff during typing and a click ripple as in programatic-demo.

**Port cost:** Low/medium.  
**Verdict:** steal-now.

### 4. `btahir/react-kino` — scroll-driven storytelling primitives

**Source evidence inspected**

- `packages/core/src/scroll-tracker.ts`: coalesces scroll events into one `requestAnimationFrame`, debounces resize, tracks viewport/scroll dimensions, and emits normalized progress.
- `packages/core/src/pin-engine.ts`: computes clamped progress through a pinned scene and parses `vh`/`px` durations.
- `packages/react/src/parallax.tsx`: uses an imperative ref fast path for transforms, gates work when off-screen, and honors reduced-motion preferences.
- `packages/react/src/video-scroll.tsx`: pins a video while a spacer defines scroll duration, maps normalized scene progress to `currentTime`, seeks again on `loadedmetadata`, and supports render-prop overlays.
- `packages/react/src/compare-slider.tsx`: supports pointer drag and keyboard arrows/Home/End, or scroll-driven position, with an accessible slider role.
- `packages/react/src/horizontal-scroll.tsx`, `text-reveal.tsx`, `marquee.tsx`, `sticky-header.tsx`: provide additional reusable scroll effects.

**Why it matters**

Although it is a browser runtime rather than Remotion, the primitives identify the exact contracts needed for scroll-effect templates: normalized scene progress, sticky/pinned duration, reduced-motion fallback, and a no-rerender transform path. The video scrubber and compare slider are especially strong additions beyond ordinary parallax.

**Recommended adaptation**

For Remotion, replace browser `scrollY` with `useCurrentFrame()` and map frame progress to the same scene-progress API. Keep the same variant vocabulary: vertical/horizontal parallax, pinned video scrub, scroll-driven compare, horizontal gallery, marquee, sticky chapter, and reveal. Preserve accessibility metadata in the website demo, even though render-time video has no keyboard interaction.

**Port cost:** Low/medium.  
**Verdict:** steal-now (mechanics, not runtime code).

### 5. `Solez-ai/looma` — editor-grade camera and device mockups

**Source evidence inspected**

- `types/camera.types.ts`, `types/zoom.types.ts`, `types/mockup.types.ts`, and `types/timeline.types.ts`: model camera/zoom fragments, mockup modes, timeline tracks, and editor state as separate types.
- `app/components/ui/editor/mockups-3d/Phone3DViewer.tsx`, `IPhone13ProMax3DViewer.tsx`, `DoubleIPhone3DViewer.tsx`, `Laptop3DViewer.tsx`, and `IPadMini63DViewer.tsx`: show a device catalog instead of one hard-coded phone treatment.
- `app/components/ui/editor/mockups/MockupWrapper.tsx`, `IPhoneSlimMockup.tsx`, `ChromeMockup.tsx`, `MacosMockup.tsx`, `VSCodeMockup.tsx`, and related files: provide reusable 2D browser/OS/editor frames.
- `app/components/ui/editor/VideoCanvas.tsx`, `Timeline.tsx`, `ZoomFragmentEditor.tsx`, and `CameraMenu.tsx`: connect canvas presentation with timeline/camera editing.

**Why it matters**

This is useful prior art for the requested iPhone app and website showcase families: phone, tablet, laptop, browser, Chrome, macOS, and IDE frames are modeled as swappable mockup components. The separation of timeline fragments from the canvas suggests an agent-friendly composition format.

**Recommended adaptation**

Create procedural `DeviceFrame` variants (`phone`, `tablet`, `laptop`, `browser`, `ide`, `dual-device`) with common screen inset, bezel, radius, rotation, shadow, and camera props. Keep actual 3D assets optional; use CSS/SVG/procedural geometry as defaults. Borrow the catalog idea and type boundaries, not the repository’s media assets.

**Port cost:** Medium/high for true 3D; medium for CSS/SVG frames.  
**Verdict:** steal-now (architecture), bank true 3D.

### 6. `Girskorr/screenshot-studio` — deterministic screenshot/device renderer

**Source evidence inspected**

- `src/render/chassis.ts`: one `chassisSpec()` source controls bezel, radius, camera punch, and aspect behavior for both 2D and 3D devices.
- `src/render/phone3d.ts`: constructs a rounded/extruded phone body procedurally with Three.js, uses an emissive screen texture, caches textures, supports device kinds, lighting, rotation, and a placeholder screenshot.
- `src/render/render.ts`: runs background, phone, and rich text through one `renderTo()` compositor; chooses 2D vs 3D mode while preserving the same layout contract.
- `src/render/types.ts` and `src/render/constants.ts`: define render settings, output formats, device kinds, frame styles, typography, and placement as data.

**Why it matters**

The single-source chassis spec prevents thumbnail, preview, and export drift. The emissive screen avoids lighting that changes screenshot colors. A procedural placeholder means the template remains usable before a screenshot is supplied.

**Recommended adaptation**

For our `iphone-mockups` family, use a shared device geometry record and a screen-inset function consumed by every variant. Offer 2D procedural defaults first; allow an optional Three.js/WebGL path only when the render environment supports it. Validate screenshot aspect and keep screen texture fit/crop explicit.

**Port cost:** Medium for 2D, high for WebGL.  
**Verdict:** steal-now for geometry contracts; bank WebGL.

### 7. `parsajiravand/react-scroll-narrator` — chapter-based scroll narrative

**Source evidence inspected**

- `src/components/ScrollNarrator.tsx`: derives container progress with Framer Motion, supports sticky mode, parallax, step callbacks, imperative `scrollToStep`, keyboard/touch navigation, and cloned child step props.
- `src/utils/animations.ts`: defines fade, slide, slide-up/down/left/right, scale, reveal via clip-path, parallax, spring/bounce, stagger, and reduced-complexity “none” variants.
- `src/hooks/useScrollNarrator.ts`, `useKeyboardNavigation.ts`, and `useTouchNavigation.ts`: isolate observer and navigation behavior.

**Why it matters**

This is a useful content model for “website tour”: a sequence of chapters with active step, progress, direction, and animation selection. It is less suitable as a direct Remotion dependency because it is interactive/browser-bound.

**Recommended adaptation**

Translate each step into a frame interval and select animation variants from the same finite vocabulary. Keep chapter IDs, labels, and transition direction in registry metadata so an agent can compose a tour without guessing.

**Port cost:** Low.  
**Verdict:** bank.

## 34 deduplicated template/variant ideas

These are proposed ideas, not claims that every repository implements all of them. Each is a concrete candidate for a future Remotion family or a variant in one of the four requested families. “Port” is estimated implementation cost using the current asset-free, deterministic family architecture.

| # | Variant idea | Primary source mechanic | Suggested family | Port |
|---:|---|---|---|---|
| 1 | Browser hero: full-window screenshot eases from backdrop into a confident 1.2–1.5x focus | programatic-demo camera easing + remotion-cinematic camera | website-showcase | M |
| 2 | Click-to-focus tour: each named target gets a bounded zoom and return-to-base trail | programatic-demo `frameFor`/`buildCameraTrack` | screenshot-ui | M |
| 3 | Cursor click pulse: squash pointer for 2 frames and expand a ripple | remotion-cinematic `computeClickPulse`; programatic-demo `cursorAt` | screenshot-ui | L |
| 4 | Human-like cursor arc between two targets with direction-aware rotation | remotion-cinematic `interpolateArc` | screenshot-ui | L |
| 5 | Drag walkthrough: move, hold, drag to destination, release, then settle | remotion-cinematic `ProductReveal` cursor actions | screenshot-ui | M |
| 6 | Typing handoff: cursor fades while text types, returns after caret settles | programatic-demo `cursorOpacity` | screenshot-ui | L |
| 7 | Smart click clusters: nearby actions share a frame; distant actions route through base | programatic-demo `clusterize`/`stickify` | website-showcase | M |
| 8 | Focus framing with menu-room and click-visibility guard | programatic-demo `frameFor` | screenshot-ui | M |
| 9 | Annotation chip anchored to a target corner and timed to the click | remotion-cinematic anchor resolver + `ChipOverlay` pattern | screenshot-ui | L |
| 10 | State-change callout: click opens a panel and the camera holds until expansion completes | remotion-cinematic UI keyframes + ProductReveal | website-showcase | M |
| 11 | Reserved caption zone: auto-place labels around UI without collisions | remotion-cinematic `defineZones` | screenshot-ui | M |
| 12 | Multi-window staged reveal: dashboard, top panel, and side panel enter with synchronized pops | remotion-cinematic `DynamicWindows`/ProductReveal | website-showcase | M |
| 13 | Scene-relative camera beats: author camera at scene start/end or normalized progress | remotion-cinematic `resolveTimeline` | all UI families | L |
| 14 | Pinned chapter scroll: scene stays fixed while frame progress drives content | react-kino `pin-engine` | scroll-effects | L |
| 15 | Vertical parallax stack: background at 0.5x, foreground at 1.2x, reduced-motion fallback | react-kino `Parallax` | scroll-effects | L |
| 16 | Horizontal gallery scrub: frame progress translates a row of screenshots/cards | react-kino `horizontal-scroll` | scroll-effects | M |
| 17 | Scroll-scrubbed product video inside a sticky viewport | react-kino `VideoScroll` | scroll-effects | M |
| 18 | Scroll-driven before/after slider with explicit reveal handle | react-kino `CompareSlider` | scroll-effects | L |
| 19 | Infinite ticker/marquee of feature labels over a website screenshot | react-kino `marquee` | scroll-effects | L |
| 20 | Chapter reveal using clip-path, slide, scale, and stagger variants | react-scroll-narrator `animations.ts` | scroll-effects | L |
| 21 | Keyboard/touch-style chapter affordances represented as visual arrow/hint overlays | react-scroll-narrator navigation contract | scroll-effects | L |
| 22 | Procedural 2D phone hero with screenshot-fit screen and bezel/chassis choices | screenshot-studio `chassis.ts`/`phone.ts` | iphone-mockups | M |
| 23 | Tilted phone carousel: successive screens rotate/scale around a shared chassis spec | screenshot-studio chassis + Looma mockup catalog | iphone-mockups | M |
| 24 | Dual-phone compare: two device frames with synchronized screen transitions | Looma `DoubleIPhone3DViewer` concept | iphone-mockups | M/H |
| 25 | Phone-to-tablet responsive lineup with aspect-aware screen inset | Looma device kinds + screenshot-studio `defaultAspect` | iphone-mockups | M |
| 26 | Laptop/browser/IDE frame switcher for a single website capture | Looma `ChromeMockup`, `MacosMockup`, `VSCodeMockup` | website-showcase | M |
| 27 | 3D phone rotation with emissive screen texture and controlled studio lights | screenshot-studio `phone3d.ts` | iphone-mockups | H |
| 28 | Screenshot region crop with recorded padding, scale, and target-resolution metadata | programatic-demo `ShotSpec`/`ShotMeta` | screenshot-ui | M |
| 29 | Social-format exporter: wide, OG, square, portrait, and story variants with a common short edge | programatic-demo `STILL_PRESETS` | screenshot-ui | L |
| 30 | Preview/export parity: one compositor for thumbnail, Remotion still, and MP4 overlay | screenshot-studio `renderTo` | all UI families | M |
| 31 | Responsive breakpoint tour: same page shown at desktop/tablet/mobile frames with chapter labels | Looma device catalog + remotion-cinematic windows | website-showcase | M |
| 32 | Recorded Playwright tour as a reusable JSON recipe that an agent can edit before rendering | programatic-demo `tour.ts` + matinee `Script` | screenshot-ui / website-showcase | H |
| 33 | Stateful browser walkthrough with named target anchors rather than raw coordinates | matinee target resolution + remotion-cinematic anchors | screenshot-ui | M |
| 34 | Deterministic capture sidecar validator that refuses malformed viewport/region/scale data | programatic-demo `shotProblem`/`shotMetaProblem` | all UI families | L |

## Recommended implementation waves

### Wave A — immediate, no external assets

1. Add shared `uiChoreography` primitives: normalized rectangles, anchors, camera pose interpolation, arc cursor, click pulse, typing handoff, reserved zones, and UI-state keyframes.
2. Implement variants 1–12 in `screenshot-ui`/`website-showcase` using procedural browser windows and screenshot placeholders.
3. Implement variants 14–21 in `scroll-effects` using frame progress rather than browser scroll.
4. Implement variants 22–26 in `iphone-mockups` with CSS/SVG/procedural devices.

### Wave B — quality and composition contracts

1. Add `UiTourSpec` and `UiShotSpec` schemas with runtime validation and explicit source/target metadata.
2. Add agent-catalog recipes for every variant: target IDs, beat timing, input slots, expected aspect, safe areas, and composability.
3. Add visual tests for click visibility, camera bounds, reserved-zone collision, screen crop, and deterministic frame output.
4. Add a provenance field per future template: `original`, `official-inspired`, `github-inspired`, source URL, source commit, license, and whether any code was copied.

### Wave C — optional capture and 3D

1. Keep Playwright capture as a separate pipeline that emits sidecars; never import Playwright into a Remotion render.
2. Add 3D phone/device rendering behind an optional dependency/profile only after 2D variants pass the existing gate.
3. Add motion blur only after cursor/camera paths are deterministic and bounded; sample cursor tracks with binary search or equivalent.

## High-confidence steal list

- **Port now:** normalized camera poses, cubic-bezier camera tracks, click clustering, base routing for large pans, cursor target anchors, click squash/ripple, typing handoff, reserved layout zones, UI-state keyframes, pinned/scroll progress, frame-scrubbed video, compare-slider reveal, shared 2D/3D chassis spec, capture sidecar validation, common compositor for preview/export.
- **Bank:** full Playwright recording pipeline, editor-grade timeline UI, 3D device catalog, touch/keyboard interaction layer, high-resolution still capture pipeline.
- **Avoid copying:** repository demo media, product branding, font files, 3D models, screenshots, and any code whose dependency/license terms cannot be traced. The existing library’s procedural placeholders and system-font policy should remain the default.

## Verification record

Repositories source-inspected: 7 (exceeds the requested 5):

- `ashrafchowdury/programatic-demo` — `src/lib/camera.ts`, `src/lib/zoom.ts`, `src/lib/cursor.ts`, `scripts/lib/tour.ts`, `scripts/lib/shot.ts`, `src/Root.tsx`, `src/lib/still.ts`.
- `codeverbojan/remotion-cinematic` — `src/engine/camera/*`, `src/engine/cursor/*`, `src/engine/layout/zones.ts`, `src/scenes/ProductReveal.tsx`, `src/schema.ts`.
- `benhowdle89/matinee` — `src/cursor.tsx`, `src/script.ts`, `src/actor.ts`.
- `btahir/react-kino` — `packages/core/src/scroll-tracker.ts`, `pin-engine.ts`, `packages/react/src/parallax.tsx`, `video-scroll.tsx`, `compare-slider.tsx`.
- `Solez-ai/looma` — `types/*camera*`, `*zoom*`, `*mockup*`, `*timeline*`, mockup components, `VideoCanvas.tsx`, `Timeline.tsx`.
- `Girskorr/screenshot-studio` — `src/render/chassis.ts`, `phone3d.ts`, `render.ts`, `types.ts`.
- `parsajiravand/react-scroll-narrator` — `src/components/ScrollNarrator.tsx`, `src/utils/animations.ts`, navigation/observer hooks.

The report contains 34 distinct candidate variants, ranked mechanics, source paths, license/activity snapshots, port estimates, and provenance-aware verdicts.
