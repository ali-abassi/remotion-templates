# Provenance and license ledger — official-inspired expansion families

**Reviewed:** 2026-08-22  
**Reviewer:** `official-provenance-ledger` (Luna xhigh child)  
**Workspace:** `/Users/aliabassi/video-use/workflows/template-library`

This ledger records the source review for the four families that were initially marked `official-inspired`. “Inspired” means behavioral or architectural reference only; it is not permission to copy source code, assets, or dependencies. The four local engines were inspected directly. Each local engine imports only `remotion` plus this repository's `src/lib/primitives`; none imports an official example or third-party template.

## Decision summary

| Family | Final manifest status | Decision | External code copied? | Attribution required for the local implementation? |
|---|---|---|---:|---|
| `isometric-scenes` | `original` | No honest official source in the surveyed material directly supports this procedural isometric SVG grammar. Reclassified rather than fabricating provenance. | No | No external attribution; internal first-principles implementation. |
| `science-visuals` | `original` | No honest official source in the surveyed material directly supports the cell/particle/orbit/cycle teaching grammar. Reclassified rather than fabricating provenance. | No | No external attribution; internal first-principles implementation. |
| `chart-animations` | `official-inspired` | Official Remotion `BarChart` example supports staggered bar growth, labels, and interpolated chart staging. Local family is a clean-room reimplementation. | No | No source-code attribution obligation; source acknowledgment is retained below. |
| `music-visualizers` | `official-inspired` | Official Remotion `AudioVisualization` example supports audio-data/waveform visualization concepts and frame interpolation. Local family is a clean-room procedural reimplementation with optional supplied arrays. | No | No source-code attribution obligation; source acknowledgment is retained below. |

The two reclassifications are recorded in `research/expansion-manifest.json` by changing only their `provenanceStatus` values from `official-inspired` to `original`. `chart-animations` and `music-visualizers` remain `official-inspired` because the cited official examples provide a direct, honest behavioral analogue.

## Verified official source record: `chart-animations`

- **Source repository:** [remotion-dev/remotion](https://github.com/remotion-dev/remotion)
- **Immutable source commit:** `10db9de07356446fb0edb3c3ae211369b693d18b`
- **Commit verification:** `gh api repos/remotion-dev/remotion/commits/10db9de --jq .sha` returned the full SHA above.
- **Relevant source URL:** [packages/example/src/BarChart.tsx at 10db9de](https://github.com/remotion-dev/remotion/blob/10db9de07356446fb0edb3c3ae211369b693d18b/packages/example/src/BarChart.tsx)
- **Inspected file paths:**
  - `packages/example/src/BarChart.tsx` — per-item frame windows, eased interpolation, staggered bars/labels, and chart staging.
  - `packages/example/package.json` — source example package metadata.
  - `packages/core/package.json` — core package metadata.
  - `LICENSE.md` — governing Remotion license.
- **Verified package/version:** `@remotion/example@4.0.515`; core package `remotion@4.0.515` at the inspected commit. The library being built here pins local `remotion@4.0.514`.
- **Verified license:** `packages/example/package.json` and `packages/core/package.json` say `SEE LICENSE IN LICENSE.md`. The repository GitHub API reports SPDX `NOASSERTION`; the inspected `LICENSE.md` blob is `d655e2df830bbe19285e55607aefff636ed93d7b` and is the Remotion Free/Company License, not an MIT/Apache grant for copying Remotion source.
- **Adaptation:** The local `src/families/chart-animations.tsx` reimplements chart variants with local `ChartDatum`/`ChartSeries` data contracts, deterministic fallback data, local SVG/CSS layout, and this repository's primitives. It does not import `BarChart.tsx`, `@remotion/example`, or copied helper code.
- **Copy/asset status:** No code, assets, or dependency files copied. The local source imports `remotion` and `../lib/primitives` only.
- **Attribution requirement:** No source-code attribution is triggered by this clean-room implementation. If future work copies any Remotion code, stop and record the applicable Remotion license obligations before distribution; do not treat this row as a sublicense.
- **Review focus:** Scale domains, zero baselines, legends, and data-shape validation remain the family review concerns.

## Verified official source record: `music-visualizers`

- **Source repository:** [remotion-dev/remotion](https://github.com/remotion-dev/remotion)
- **Immutable source commit:** `10db9de07356446fb0edb3c3ae211369b693d18b`
- **Commit verification:** `gh api repos/remotion-dev/remotion/commits/10db9de --jq .sha` returned the full SHA above.
- **Relevant source URL:** [packages/example/src/AudioVisualization/index.tsx at 10db9de](https://github.com/remotion-dev/remotion/blob/10db9de07356446fb0edb3c3ae211369b693d18b/packages/example/src/AudioVisualization/index.tsx)
- **Inspected file paths:**
  - `packages/example/src/AudioVisualization/index.tsx` — `useAudioData`, `visualizeAudio`, `visualizeAudioWaveform`, and frame-based interpolation for reactive visual output.
  - `packages/media-utils/package.json` — package/version/license signal for the audio visualization helpers.
  - `packages/example/package.json` — source example package metadata.
  - `LICENSE.md` — governing Remotion license for the example/core source.
- **Verified package/version:** `@remotion/example@4.0.515`; `@remotion/media-utils@4.0.515` (MIT package metadata) at the inspected commit. The library being built here pins local `remotion@4.0.514` and intentionally does not add an audio-analysis dependency for the default gate.
- **Verified license:** The example package says `SEE LICENSE IN LICENSE.md`; the repository GitHub API reports SPDX `NOASSERTION`. The governing `LICENSE.md` blob is `d655e2df830bbe19285e55607aefff636ed93d7b` and is the Remotion Free/Company License. `@remotion/media-utils` declares MIT in its package metadata, but no source from it was copied or imported here.
- **Adaptation:** The local `src/families/music-visualizers.tsx` uses a deterministic procedural fallback plus optional `audioData`/`amplitude` arrays and renders ten local SVG visual grammars (radial, mirror, ring, mountains, oscilloscope, particles, vinyl, equalizer, stereo, tunnel). This preserves the behavioral idea while avoiding an asset/audio dependency in default renders.
- **Copy/asset status:** No code, assets, or dependency files copied. The local source imports `remotion` and `../lib/primitives` only.
- **Attribution requirement:** No source-code attribution is triggered by this clean-room implementation. If future work imports or copies official helper code, re-open the applicable package/license terms and add the required notices before distribution.
- **Review focus:** Deterministic fallback behavior, frequency scaling, beat response, and text-safe regions.

## Reclassified original record: `isometric-scenes`

- **Final status:** `original` in `research/expansion-manifest.json`.
- **Why reclassified:** The official source survey contains relevant official examples for devices, paths, maps, charts, audio, and scene choreography, but no verified official source that directly supports this family's procedural isometric projection, node kinds, isometric edge routing, or cloud/workflow/service scene grammar. The closest visually adjacent `template-three` material is a 3D device scene, not an isometric scene system; using it as a provenance claim would be misleading.
- **Inspected local implementation:** `src/families/isometric-scenes.tsx` uses local `iso()` projection math, deterministic pattern tables, SVG primitives, local `GradientMeshBackground`/`FadeEdges`, and explicit `nodes`/`edges` props. It imports only `remotion` and `../lib/primitives`.
- **Source URL / commit / package / license:** `N/A — no external source is being claimed after reclassification.`
- **Copy/asset status:** No external code, assets, or dependencies copied.
- **Attribution requirement:** None for the first-principles implementation. The source survey remains as historical design research, not a code provenance claim.
- **Reviewer/date:** `official-provenance-ledger` (Luna xhigh), 2026-08-22.

## Reclassified original record: `science-visuals`

- **Final status:** `original` in `research/expansion-manifest.json`.
- **Why reclassified:** The official source survey verifies audio, chart, path, transition, map, and scene-graph mechanics, but no honest official source directly supports this family's cell, particle-collision, orbit, ecosystem, molecule, energy-transfer, rock-cycle, or weather-cycle teaching grammar. Retaining `official-inspired` without a family-specific source would fabricate provenance.
- **Inspected local implementation:** `src/families/science-visuals.tsx` uses local SVG circles/paths/labels, deterministic frame interpolation, factual-neutral copy defaults, and local `Grid`/`Header`/`FrameLabel` components. It imports only `remotion` and `../lib/primitives`.
- **Source URL / commit / package / license:** `N/A — no external source is being claimed after reclassification.`
- **Copy/asset status:** No external code, assets, or dependencies copied.
- **Attribution requirement:** None for the first-principles implementation.
- **Reviewer/date:** `official-provenance-ledger` (Luna xhigh), 2026-08-22.

## Verification record

Commands and observed results:

```text
$ gh api repos/remotion-dev/remotion/commits/10db9de --jq .sha
10db9de07356446fb0edb3c3ae211369b693d18b

$ gh api repos/remotion-dev/remotion/contents/packages/example/src/AudioVisualization/index.tsx?ref=10db9de --jq '{path:.path,sha:.sha}'
{"path":"packages/example/src/AudioVisualization/index.tsx","sha":"5687f806bc578f0a3752e830ddebef29d8b900a6"}

$ gh api repos/remotion-dev/remotion/contents/packages/example/src/BarChart.tsx?ref=10db9de --jq '{path:.path,sha:.sha}'
{"path":"packages/example/src/BarChart.tsx","sha":"1dff1dda25b06fdd35eddd8cd020d5b43d6eb99f"}

$ gh api repos/remotion-dev/remotion --jq '.license.spdx_id // "null"'
NOASSERTION

$ npx tsc --noEmit
exit 0

$ node -e '...read expansion-manifest.json and print the four statuses...'
isometric-scenes original
science-visuals original
chart-animations official-inspired
music-visualizers official-inspired
```

The official template `remotion-dev/template-music-visualization` was also checked as a possible source. Its immutable commit is `b5d3113ee020f6fafb3b48802675b6f7d6d51c59`, its `package.json` declares version `1.0.0` and `UNLICENSED`, and therefore it is **not** used as a copy/provenance source. The official monorepo example above is the cleaner behavioral reference for `music-visualizers`.

## Scope boundary

This ledger does not grant a license, settle Remotion's Free/Company License eligibility, or authorize copying official source. It records clean-room behavioral inspiration and the evidence used to classify the four accepted families. Any future source copying, dependency import, bundled media, or asset adaptation requires a fresh license review and an updated ledger row.
