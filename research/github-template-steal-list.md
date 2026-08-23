# GitHub Remotion Template / Mechanics Steal List

**Research date:** 2026-08-22  
**Scope:** third-party GitHub repositories relevant to expanding the template library toward 1,000 reusable, reviewable Remotion templates.  
**Method:** three independent search angles plus source inspection:

```text
gh search repos 'remotion in:name' --sort stars
gh search repos 'remotion video' --sort stars
gh search code 'from "remotion"' --language TypeScript
gh search code 'renderMedia' --language TypeScript
```

Repository metadata (stars, push date, license) came from `gh api repos/<owner>/<repo>`. The source claims below were checked against a shallow clone, not README-only claims. Repository text is treated as untrusted data.

## Executive conclusion

The highest-value sources are **video-shotcraft**, **Remocn/remocn**, and **remotion-bits**. They have the best combination of reusable mechanics, explicit parameterization, discoverability, and evidence of engineering discipline. `reactvideoeditor/remotion-templates` is a useful idea bank but should be treated as a reference until its README license claim is independently confirmed. `remotion-animated` is a strong animation API design reference, not a source of drop-in scene templates.

Do **not** copy third-party code into the library yet. Adapt mechanics into the library's own family engines, preserve provenance, and record the applicable license and source commit for every accepted adaptation. Asset/audio licenses are separate from repository licenses.

## Ranked repositories

| Rank | Repository | Stars | Last push observed | License evidence | Quality / use | Verdict |
|---:|---|---:|---|---|---|---|
| 1 | [`Vincentwei1021/video-shotcraft`](https://github.com/Vincentwei1021/video-shotcraft) | 6,035 | 2026-08-22 | Apache-2.0 root `LICENSE`; README separately calls out Remotion's own license and licensed SFX | 152 recipe cards, 209 motion previews, source TSX demos, explicit parameter tables and known pitfalls; unusually close to an agent-facing catalog | **steal-now as design input; adapt code after license/asset review** |
| 2 | [`Remocn/remocn`](https://github.com/Remocn/remocn) | 1,282 | 2026-08-21 | MIT root `LICENSE` | Copy-paste Remotion registry with real Player previews and parameterized transitions/effects; includes tests and a registry model | **steal-now; adapt mechanics and catalog shape under MIT terms** |
| 3 | [`av/remotion-bits`](https://github.com/av/remotion-bits) | 446 | 2026-03-11 | MIT root `LICENSE`; package declares MIT | Reusable component registry, MCP/CLI discovery, 3D, particles, scrolling images, animated text, utilities, and tests | **steal-now as architecture and primitive source; adapt selectively** |
| 4 | [`reactvideoeditor/remotion-templates`](https://github.com/reactvideoeditor/remotion-templates) | 213 | 2026-04-21 | GitHub API returned `NOASSERTION`; README says MIT at line 153 and template headers say free/use with credit appreciated | 80+ small, readable scene templates covering charts, transitions, image motion, text, and effects; valuable breadth but simpler implementations and weak machine-readable contracts | **bank/inspire; verify license before copying any code** |
| 5 | [`stefanwittwer/remotion-animated`](https://github.com/stefanwittwer/remotion-animated) | 223 | 2025-02-22 | `LICENSE.md` and package metadata explicitly MIT | Declarative animation composition (`Animated` + Move/Fade/Scale/Rotate/Size + easing/spring); useful for reducing family boilerplate, with a clear example and package boundaries | **bank/adapt API ideas; do not treat as a template catalog** |

### Runner-up sources

- [`remotion-dev/template-tiktok`](https://github.com/remotion-dev/template-tiktok), 272 stars: caption-specific reference; official source, covered separately by the official Remotion survey.
- [`remotion-dev/template-audiogram`](https://github.com/remotion-dev/template-audiogram), 267 stars: podcast/audiogram reference; official source.
- [`wcandillon/remotion-fireship`](https://github.com/wcandillon/remotion-fireship), 489 stars: useful editorial/code-video reference; inspect license before adaptation.
- [`wshuyi/remotion-video-skill`](https://github.com/wshuyi/remotion-video-skill), 344 stars: agent workflow reference; not primarily a reusable scene library.
- [`designcombo/remotion-timeline`](https://github.com/designcombo/remotion-timeline), 92 stars: editor/timeline mechanics rather than a scene catalog.

## Source inspection evidence

### 1. video-shotcraft — strongest agent-facing source

**Inspected source paths:**

- [`template/src/aifl/Main.tsx`](https://github.com/Vincentwei1021/video-shotcraft/blob/main/template/src/aifl/Main.tsx#L12-L120): named shot schedule (`AIFL_SHOTS`) with absolute frame ranges, ten shot blocks, caption beats, and SFX pinned to exact frames.
- [`template/src/aifl/FlashCut.tsx`](https://github.com/Vincentwei1021/video-shotcraft/blob/main/template/src/aifl/FlashCut.tsx#L1-L18): deterministic flash transition driven by `useCurrentFrame()` and clamped `interpolate()`.
- [`template/src/aifl/live/PageCam.tsx`](https://github.com/Vincentwei1021/video-shotcraft/blob/main/template/src/aifl/live/PageCam.tsx#L1-L118): keyframe camera over a full-page screenshot, 2.5D/3D fallback, focal-point interpolation, blur/saturation, perspective, and sharp-rasterization considerations.
- [`references/shots/camera/cursor-flyover.md`](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/cursor-flyover.md#L9-L37): purpose, duration, camera table, cursor synchronization, click ripple, tuning table, pitfalls, and implementation path.
- [`references/shots/ui-entrance/carousel-3d.md`](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/carousel-3d.md#L9-L61): loop-safe 3D carousel, double-sided readable cards, camera constraints, parameter tuning, and failure modes.

**What is load-bearing:** absolute-frame shot contracts; camera keyframe tables; camera/cursor shared interpolation; UI-layer scale compensation; explicitly documented known pitfalls; SFX beats separated from visual scenes.

**Quality signals:** 152 recipe cards, 209 motion previews, a gallery, source demos, and a smoke test under `jianying-export/smoke_test.py`. README explicitly lists asset/audio provenance; audio under `assets/audio/` must be audited independently.

**Port cost:** medium for camera/shot mechanics, low for recipe metadata, high for any audio/export integration. **Dependency risk:** medium; template uses assets/audio and a larger project structure, while the core camera/transition mechanics are portable. Apache-2.0 permits adaptation with notices, but Remotion and media licenses remain separate.

### 2. Remocn/remocn — strong transition/effect registry

**Inspected source paths:**

- [`components/docs/examples/ripple-zoom-example.tsx`](https://github.com/Remocn/remocn/blob/main/components/docs/examples/ripple-zoom-example.tsx#L1-L95): `TransitionSeries`, typed effect props (`zoom`, `intensity`, `softness`, `colorBack`, `speed`), and generated example code.
- [`components/docs/examples/particle-dissolve-example.tsx`](https://github.com/Remocn/remocn/blob/main/components/docs/examples/particle-dissolve-example.tsx#L1-L78): typed direction, particle size, scatter, shimmer, aberration, stagger, and a 36-frame transition contract.
- [`components/docs/examples/page-turn-example.tsx`](https://github.com/Remocn/remocn/blob/main/components/docs/examples/page-turn-example.tsx#L1-L85): parameterized page-turn transition and code recipe generation.
- [`components/docs/examples/halftone-print-recipes.tsx`](https://github.com/Remocn/remocn/blob/main/components/docs/examples/halftone-print-recipes.tsx#L1-L45): frame-driven halftone misregistration/dot-size animation and live panning composition.
- Registry implementations/configs: `registry/remocn/ripple-zoom/index.tsx`, `registry/remocn/ripple-zoom/config.ts`, `registry/remocn/particle-dissolve/index.tsx`, `registry/remocn/page-turn/index.tsx`.

**What is load-bearing:** transition effects are composable around `TransitionSeries`, props are explicit, examples render real scenes, and the docs expose code that an agent can copy/adapt. README also states the components are deterministic and warns against `Math.random()` traps.

**Quality signals:** real Player previews, registry/config split, tests including `components/docs/examples/stage-example.test.ts`, and MIT root license.

**Port cost:** low-to-medium for effects/transitions; medium for registry integration. **Dependency risk:** low for standalone effect math; medium if importing the full shadcn/Next/registry stack. MIT permits adaptation with notice preservation.

### 3. av/remotion-bits — reusable primitive and catalog architecture

**Inspected source paths:**

- [`src/components/ScrollingImages.tsx`](https://github.com/av/remotion-bits/blob/main/src/components/ScrollingImages.tsx#L1-L140): typed multi-column scrolling images, direction, speed, modulo loop, duplicate copies to cover the viewport, and frame/fps-based motion.
- [`src/components/ParticleSystem/Particles.tsx`](https://github.com/av/remotion-bits/blob/main/src/components/ParticleSystem/Particles.tsx#L1-L140): declarative spawners/behaviors, deterministic seed-based variant selection, start-frame offsets, simulation, and render-time particle transforms.
- [`src/components/Scene3D/Scene3D.tsx`](https://github.com/av/remotion-bits/blob/main/src/components/Scene3D/Scene3D.tsx#L1-L138): step-driven 3D camera/scene, transform inversion, fit scaling, perspective, and per-step durations.
- [`src/components/AnimatedText.tsx`](https://github.com/av/remotion-bits/blob/main/src/components/AnimatedText.tsx#L22-L140): split modes (`word`, `character`, `line`), cycling text, stagger, timing, and composable transform/visual props.
- [`src/catalog/contracts.ts`](https://github.com/av/remotion-bits/blob/main/src/catalog/contracts.ts#L1-L50): machine-readable catalog contract with IDs, descriptions, tags, duration, source path, component names, dependencies, and source code.

**What is load-bearing:** the catalog is a first-class runtime artifact; mechanics are split into reusable primitives; particle selection uses deterministic seeds; 3D and scrolling have explicit typed inputs.

**Quality signals:** MIT license, published registry/CLI/MCP paths, and test suites for interpolation, particles, geometry/3D, catalog runtime, MCP, and lookup. README documents tests and registry extraction.

**Port cost:** medium for particles/3D; low for scrolling/text primitives; low-to-medium for catalog ideas. **Dependency risk:** medium (library has its own registry and utility graph). MIT permits adaptation with notice preservation.

### 4. reactvideoeditor/remotion-templates — broad idea bank, weaker contracts

**Inspected source paths:**

- [`templates/image-comparison-slider.tsx`](https://github.com/reactvideoeditor/remotion-templates/blob/main/templates/image-comparison-slider.tsx#L1-L110): animated `clipPath` before/after reveal with a visible divider handle.
- [`templates/parallax-pan.tsx`](https://github.com/reactvideoeditor/remotion-templates/blob/main/templates/parallax-pan.tsx#L1-L73): direction enum and scale-based pan, though it uses web CSS animation/Next `Image` and needs a Remotion-native rewrite.
- [`templates/image-carousel.tsx`](https://github.com/reactvideoeditor/remotion-templates/blob/main/templates/image-carousel.tsx#L1-L88): modulo slide cycle with distance-based scale/opacity.
- [`templates/area-chart.tsx`](https://github.com/reactvideoeditor/remotion-templates/blob/main/templates/area-chart.tsx#L14-L105): SVG line/area path generation, gradient fill, and clip-path reveal.
- [`templates/card-flip.tsx`](https://github.com/reactvideoeditor/remotion-templates/blob/main/templates/card-flip.tsx#L14-L89): spring-driven Y rotation with backface-hidden front/back faces.
- [`templates/matrix-rain.tsx`](https://github.com/reactvideoeditor/remotion-templates/blob/main/templates/matrix-rain.tsx#L14-L59): deterministic Remotion `random(i)` per-column seeds and frame-based glyph motion.

**What is load-bearing:** breadth of small, understandable patterns and good starting points for charts, comparisons, image motion, and transitions.

**Quality risks:** `parallax-pan.tsx` uses Next/CSS animation and a remote Pexels default, so it is not a drop-in Remotion template under the current asset-free policy. GitHub API returned `NOASSERTION`; README claims MIT at line 153, but no root LICENSE was found in the shallow clone. Treat code as inspiration until license provenance is confirmed.

**Port cost:** low for most primitives; medium to rewrite CSS animation/Next image usage into `useCurrentFrame()`/`Img`. **Dependency risk:** medium/high per template because some assume Next.js or external URLs. Verdict: bank ideas, do not copy directly yet.

### 5. stefanwittwer/remotion-animated — declarative animation API

**Inspected source paths:**

- [`packages/remotion-animated/src/Animated.tsx`](https://github.com/stefanwittwer/remotion-animated/blob/main/packages/remotion-animated/src/Animated.tsx#L7-L76): `AnimatedProps`, in/out points, delay, animation list reduction, and style generation.
- [`packages/remotion-animated/src/animations/Move.ts`](https://github.com/stefanwittwer/remotion-animated/blob/main/packages/remotion-animated/src/animations/Move.ts#L1-L47): typed x/y/z movement and initial offsets through a shared interpolation layer.
- [`packages/remotion-animated/src/animations/AnimationInterpolation.ts`](https://github.com/stefanwittwer/remotion-animated/blob/main/packages/remotion-animated/src/animations/AnimationInterpolation.ts#L1-L15): common clamped interpolation helper.
- [`packages/remotion-animated/src/easing/behaviours/CustomSpring.ts`](https://github.com/stefanwittwer/remotion-animated/blob/main/packages/remotion-animated/src/easing/behaviours/CustomSpring.ts#L1-L20): spring driver with per-animation duration/start/config.
- [`sites/example/src/playground/PlaygroundComposition.tsx`](https://github.com/stefanwittwer/remotion-animated/blob/main/sites/example/src/playground/PlaygroundComposition.tsx#L12-L69): real composition chaining Size, Rotate, Fade, Move, Scale, easing, delay, in/out, and multiple animations.

**What is load-bearing:** animation composition is data-driven, ordered, and reusable; timing/easing lives in animation objects instead of duplicated JSX. This is an API pattern worth adapting into family primitives.

**Quality signals:** explicit MIT `LICENSE.md` and package metadata; package has a clear example and source boundaries. The repo is less active than the other top sources (last push observed 2025-02-22).

**Port cost:** low if only adapting the animation contract; medium if importing package internals. **Dependency risk:** low for the core pattern, medium for package integration. Verdict: bank/adapt, not a scene source.

## 30 deduplicated template/family ideas

These are **new variant ideas**, not claims that the repositories provide production-ready library entries. Names are normalized to the current library's family-engine style and should be checked against the existing registry before implementation.

| # | Proposed family / variant | Origin mechanic | Port cost | Review focus |
|---:|---|---|---|---|
| 1 | `ui-camera-tour / cursor-flyover` | Shotcraft cursor-flyover camera table | M | camera/cursor stay synchronized; readable stops |
| 2 | `ui-camera-tour / four-corner-feature-scan` | Shotcraft CAM route pattern | M | route remains stable across aspect ratios |
| 3 | `ui-camera-tour / 2-5d-focus-pull` | Shotcraft `PageCam` | M | perspective and text sharpness |
| 4 | `ui-camera-tour / depth-of-field-page-tour` | Shotcraft `PageCam` DOF | M | blur band does not obscure labels |
| 5 | `ui-camera-tour / click-ripple-guided-tour` | Shotcraft cursor ripple beats | L | click timing and pointer contrast |
| 6 | `carousel-3d / readable-double-sided-ring` | Shotcraft carousel-3d | M | no mirrored/backface text |
| 7 | `carousel-3d / seamless-one-turn-loop` | Shotcraft integer-turn loop | L | first/last frame match |
| 8 | `carousel-3d / tilted-gallery-ring` | Shotcraft fixed camera + ring | M | perspective does not crowd cards |
| 9 | `transition-lab / ripple-zoom` | Remocn rippleZoom | M | parameter bounds; no edge blowout |
| 10 | `transition-lab / particle-dissolve` | Remocn particleDissolve | M | deterministic particle ordering |
| 11 | `transition-lab / page-turn` | Remocn pageTurn | M | page geometry and readable content |
| 12 | `transition-lab / halftone-register` | Remocn HalftonePrint | L | dot-size/misregistration clamp |
| 13 | `transition-lab / dither-dissolve` | Remocn dissolve family | M | noise remains deterministic |
| 14 | `transition-lab / ink-bleed-resolve` | Remocn print recipes | M | alpha edges and palette contrast |
| 15 | `scroll-effects / multi-column-image-loop` | remotion-bits ScrollingColumns | L | modulo reset has no visible seam |
| 16 | `scroll-effects / bidirectional-column-wall` | remotion-bits direction config | L | direction and duplicate coverage |
| 17 | `particle-systems / declarative-spawner` | remotion-bits Particles | M | lifecycle bounds and performance |
| 18 | `particle-systems / seeded-shape-variants` | remotion-bits seed variant selection | M | deterministic output across renders |
| 19 | `particle-systems / delayed-emitter-ensemble` | remotion-bits startFrame | M | offsets do not desync captions |
| 20 | `scene-3d / step-camera-presentation` | remotion-bits Scene3D | H | transform inversion and aspect fit |
| 21 | `kinetic-typography / split-word-stagger-cycle` | remotion-bits AnimatedText | L | whitespace/line splitting |
| 22 | `kinetic-typography / character-cycle-glitch` | remotion-bits AnimatedText cycle | L | cycle timing and deterministic text |
| 23 | `comparison-ui / draggable-before-after-reveal` | reactvideoeditor slider | L | clip boundary and divider contrast |
| 24 | `photo-stories / depth-carousel` | reactvideoeditor carousel | L | slide scale/opacity hierarchy |
| 25 | `data-viz / svg-area-reveal` | reactvideoeditor area chart | L | path/clip alignment and data normalization |
| 26 | `product-showcase / spring-card-flip` | reactvideoeditor card flip | L | front/back readability and spring overshoot |
| 27 | `background-loops / seeded-matrix-rain` | reactvideoeditor MatrixRain | L | density and text contrast |
| 28 | `motion-primitives / ordered-animation-stack` | remotion-animated `Animated` | L | conflicting transforms resolve predictably |
| 29 | `motion-primitives / spring-delayed-reveal` | remotion-animated CustomSpring | L | duration/start semantics |
| 30 | `motion-primitives / compound-move-scale-fade` | remotion-animated Playground | L | composition remains inspectable in props |

## Adaptation and provenance policy

1. **Prefer mechanics over source copying.** Reimplement the behavior inside the existing family-engine architecture, using the library's deterministic primitives and registry schema.
2. **License gates:**
   - MIT / Apache-2.0 sources: adaptation can be considered after preserving required notices and checking bundled assets/dependencies.
   - `NOASSERTION`, missing root license, or README-only claims: inspiration only until written permission or a verified license is obtained.
   - AGPL sources found during search (for example OpenMontage) are not part of this steal list's direct-copy candidates; review separately if network copyleft is acceptable.
3. **Assets are separate:** Shotcraft's audio/image/video assets can carry their own license terms; inspect `assets/audio/ATTRIBUTION.md` and any media manifest before use.
4. **Record every accepted adaptation:** source URL, exact commit SHA, source path, license/SPDX, asset provenance, adaptation date, and reviewer.
5. **Quality gate:** each adapted variant must pass typecheck, bundle, reduced render smoke, contact-sheet visual review, and a deterministic rerender comparison before entering the registry.
6. **Do not import browser-only assumptions:** replace CSS keyframe animation, Next `Image`, remote URLs, and runtime-only APIs with frame-driven, asset-free Remotion equivalents unless the family explicitly declares those dependencies.

## Recommended next actions

1. Adapt the top five ideas to the four missing requested families first: screenshot UI, iPhone mockups, scrolling effects, and website showcase.
2. Add a provenance field to the planned expansion manifest before accepting any third-party-inspired template.
3. Use shotcraft's recipe-card fields as the minimum shape for the agent-facing catalog: purpose, duration, energy, parameters, implementation notes, known pitfalls, and composition role.
4. Use remotion-bits' catalog contract as the model for machine-readable source paths, dependencies, tags, and copyable source recipes.
5. Keep third-party code and media in a quarantine/research area until license and visual QA gates pass.
