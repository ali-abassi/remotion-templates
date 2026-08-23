# Wave D code review — expansion families 65–74

**Scope:** `brand-systems` through `production-overlays` (10 families / 100 templates), corresponding to expansion-manifest indices 65–74.
**Review mode:** read-only source and registry review; no product or generated files changed; no full renders run.

## Checks run

- Per-family focused TypeScript compile for all 10 engines:
  `npx tsc --noEmit --jsx react-jsx --esModuleInterop --skipLibCheck --target ES2022 --module ESNext --moduleResolution Bundler --lib ES2022,DOM src/families/<family>.tsx`
  **Result: 10/10 exit 0.**
- Project typecheck: `npm run typecheck` (**exit 0**).
- Registry/manifest/component validation script: **10/10** registries have 10 entries, 10 unique IDs, exact manifest IDs, complete required metadata/default props, 10 matching `defaultProps.variant` values, and 10 matching component-dispatch keys.
- Prop-shape validation using the TypeScript `*Props` interfaces: **10/10** registries supply every required prop and no unknown default-prop keys.
- Determinism/network scan: **10/10** contain no `Math.random`, `fetch`, or `Date.now`; defaults are procedural/asset-free unless optional media is supplied.

## Family verdicts

| Family | Verdict | Findings |
|---|---|---|
| `brand-systems` | PASS with minor | Exact registry/dispatch and deterministic asset-free defaults. `IdentityOpen`/`Wordmark` render caller-controlled `brandName` at fixed 92px without a max width or fit/wrap policy (`src/families/brand-systems.tsx:136`); very long names can clip the lockup. Add bounded wrapping/fit logic for production inputs. No default blocker found. |
| `typography-systems` | PASS with minor | Exact dispatch/defaults and focused compile pass. `WeightSpectrum` renders arbitrary `p.title` at fixed 47px with no wrapping or ellipsis (`src/families/typography-systems.tsx:180-183`), while `PairingShowcase` likewise uses a large scaled title (`:155-158`). Add text fitting or an explicit bounded-copy contract. Defaults are safe. |
| `icon-stories` | PASS with minor | Exact dispatch/defaults and inline procedural SVG; public wrappers are complete. SVG labels/lockups are fixed-position, non-wrapping text (`src/families/icon-stories.tsx:138-144`), so long custom labels or brand names can extend outside cells/viewBox. Add truncation/fit logic or clip/wrap labels. No default failure found. |
| `packaging-reveals` | PASS with minor | Exact dispatch/defaults, procedural package mockups, optional artwork/logo support, and focused compile pass. `PackagingLockup` uses fixed 66px product text and a fixed 500px text column without fitting (`src/families/packaging-reveals.tsx:229-232`); long product names/subtitles/claims can collide with the package. Bound copy or add fit/wrap behavior. Defaults are complete and render-independent of assets. |
| `brand-guidelines` | PASS with minor | Exact dispatch/defaults and deterministic guideline scenes. The voice panel places caller-controlled `doDont` strings directly into fixed rows with no wrapping/ellipsis (`src/families/brand-guidelines.tsx:153-155`); long guidance can overflow the panel. Add bounded text layout. No default blocker. |
| `accessibility-captions` | PASS with minor | Exact dispatch/defaults, safe-area-aware layouts, deterministic timing, and focused compile pass. When custom `wordTimings` are supplied, `wordsFor` returns the entire array for every active segment (`src/families/accessibility-captions.tsx:75-79`); karaoke can therefore show words belonging to other segments. Associate timings with segments or filter them to the active interval. Long caption/description strings also need a bounded font/line policy in the non-large-type treatments. |
| `localization-layouts` | PASS with minor | Exact dispatch/defaults and deterministic locale formatting with fallbacks. `CjkFallback` treats an explicitly supplied empty `cjkText` as an empty glyph list rather than falling back (`src/families/localization-layouts.tsx:222-224`); use a non-empty check. Several fixed-size localization cards intentionally demonstrate expansion but do not cap extreme caller copy; keep bounded-copy or fit logic for production use. |
| `vertical-safe-zones` | PASS with minor | Exact dispatch/defaults, responsive 9:16 sizing, and focused compile pass. `PlatformCompare` hardcodes three safe-inset strings (`src/families/vertical-safe-zones.tsx:199-201`) instead of deriving them from `safeInsets`; customized platform values can therefore disagree with the displayed audit. Drive labels from props or label them as illustrative. Long titles still need bounded fit/wrap behavior. No default blocker. |
| `end-screen-variants` | **FAIL — major** | The QR placeholder's top-right finder is positioned outside its own 10×10 module canvas: `finder(6, 0)` becomes `left: 120%`, and its inner square becomes `left: 144%` (`src/families/end-screen-variants.tsx:100-106`). This is not merely optional: the registry enables `showQr: true` for `end-screen-variants-newsletter-end` and `end-screen-variants-contact-end`. Use 10% module units (or a correct 3×3 finder coordinate system) and re-render both default QR variants. |
| `production-overlays` | PASS with minor | Exact dispatch/defaults, deterministic production primitives, and focused/full typecheck pass. `showTimecode` exists in `ProductionOverlayProps` but is ignored: `TimecodeOverlay` always renders the badge and `Footer` always renders the timecode (`src/families/production-overlays.tsx:113-134`). Respect the flag or remove it from the public contract. Also guard non-positive custom `frameRate` before timecode math. Defaults are unaffected because all registry entries set it true. |

## Acceptance recommendation

**CONDITIONAL FAIL.** The structural/mechanical contract is strong: all 100 registry entries match the manifest, all 10 engines focused-typecheck cleanly, the full project typecheck is green, component mappings and prop shapes are complete, and no nondeterministic/network-required default path was found.

Do not accept this wave as fully reviewed/polished until the QR defect is fixed and rechecked:

1. Correct `QRPlaceholder` finder geometry in `end-screen-variants` and run the targeted render smoke for all 20 end-screen QR-enabled/default-sensitive cases (at minimum the two registry entries with `showQr: true`).
2. Re-run the full 100-ID targeted gate and inspect the resulting contact-sheet/stills for the fixed typography/overflow risks.

The remaining findings are minor robustness issues for extreme/custom props, except for the QR geometry defect, which affects accepted defaults.