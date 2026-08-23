# Visual QA — contact sheets 01–05

**Scope:** templates `0001`–`0125` (five contact sheets, 25 labeled thumbnails each), covering 13 family engines.

**Evidence/method:** Opened and inspected the pixels of `dist/sheets-1000/sheet-01.jpg` through `sheet-05.jpg`, then opened the individual PNGs for every suspected defect. The sheets are 5×5 grids labeled with the registry ID, so all 125 tiles were covered. This is a thumbnail/static-frame review, not a claim of continuous-video review. No product files were edited.

## Verdicts

| Family | IDs covered | Verdict | Finding |
|---|---:|---|---|
| `3d-device-stages` | 10 (`0001–0010`) | **FAIL — minor** | `3d-device-stages-turntable-hero` has the main `Aperture` title visibly clipped at the left canvas edge. The other nine are visually coherent. |
| `abstract-geometry` | 10 (`0011–0020`) | **PASS** | All ten show distinct, legible procedural geometry with no blank/error tile or obvious overlap. |
| `accessibility-captions` | 10 (`0021–0030`) | **FAIL — major** | `accessibility-captions-caption-endcard` is effectively blank at the catalog thumbnail frame: only the radial background/progress rail is visible. The portrait `large-type-captions` letterboxing is expected from its `1080×1920` composition. |
| `ad-vertical` | 10 (`0031–0040`) | **PASS** | All ten are valid portrait compositions; black side bars are the expected thumbnail treatment for `1080×1920`. |
| `album-reveals` | 10 (`0041–0050`) | **PASS** | All ten have a discernible cover/track/date/record treatment; no blank or crash output. |
| `app-install-ads` | 10 (`0051–0060`) | **PASS** | All ten portrait ads render with legible hooks, device mockups, and CTA/content hierarchy. |
| `app-onboarding` | 10 (`0061–0070`) | **FAIL — major** | Four templates have title/card collisions or contrast failures; see exact findings below. |
| `background-loops` | 10 (`0071–0080`) | **FAIL — major** | `bg-loop-cloud-parallax` thumbnail is near-total white/gray cloud texture with no useful contrast. Registry currently says `paletteName: "ocean"`; the served thumbnail appears stale or the renderer still produces a whiteout and must be re-rendered/verified. |
| `beat-synced-type` | 10 (`0081–0090`) | **PASS** | All ten typography treatments are distinct and legible in the inspected frame. |
| `brand-guidelines` | 10 (`0091–0100`) | **PASS** | All ten guideline cards show a clear hierarchy and usable visual examples. |
| `brand-systems` | 10 (`0101–0110`) | **PASS** | All ten identity/system scenes are visually coherent; the motion/text overlays are intentional treatments, not blank/error output. |
| `browser-chrome` | 10 (`0111–0120`) | **FAIL — minor** | `browser-chrome-address-bar-zoom` has the large `Workspace` title clipped on the left (`kspace.` visible). The minimal-window sparsity in `browser-chrome-minimal-window` is intentional for that variant. |
| `event-promo` | 10 (`0121–0125` in this sheet) | **PASS** | All five visible event-promo templates have distinct, legible date/venue/badge compositions. |

## Exact defects and fixes

### Major

1. **`accessibility-captions-caption-endcard`** (`site/thumbnails/accessibility-captions-caption-endcard.png`)
   - **Observed:** At the standard thumbnail frame (`0.55 × duration`), the image is only a dark radial gradient with a progress rail; the caption/end-card content is invisible.
   - **Fix:** Make the end-card enter early enough to be visible at the catalog thumbnail frame (or keep a low-opacity end-card/title present before the final 38-frame entrance). Re-render and inspect the resulting PNG.

2. **`app-onboarding-permission-steps`**
   - **Observed:** The oversized `Give your workspace right context` title is drawn under/through the permission UI and clipped at the right edge (`site/thumbnails/app-onboarding-permission-steps.png`).
   - **Fix:** Reserve a text column, reduce/wrap the display size, and layer the phone/card separately; do not allow the card to cover the title.

3. **`app-onboarding-feature-tour`**
   - **Observed:** `A product tour with momentum` is visibly stacked over the feature card and intersects the secondary copy/button (`site/thumbnails/app-onboarding-feature-tour.png`).
   - **Fix:** Give the title its own region and constrain its max width/line count before placing the tour card.

4. **`app-onboarding-signup-to-dashboard`**
   - **Observed:** `The shortest path to useful` collides with the first state card and the `SIGNUP TO DASHBOARD` eyebrow; the title occupies the card region and is partially occluded (`site/thumbnails/app-onboarding-signup-to-dashboard.png`).
   - **Fix:** Move the title to a dedicated left column or shift the state cards right; clamp display font size to the available width.

5. **`app-onboarding-handoff-to-home`**
   - **Observed:** `Ready for the real work` is extremely low contrast under the large dark panel, while the phone and greeting toast cover the lower content (`site/thumbnails/app-onboarding-handoff-to-home.png`).
   - **Fix:** Raise title/text contrast and reserve a non-overlapping title zone above the handoff panel/toast.

6. **`bg-loop-cloud-parallax`** (`site/thumbnails/bg-loop-cloud-parallax.png`)
   - **Observed:** The inspected current thumbnail is nearly white/gray edge-to-edge, with only faint cloud texture. This reproduces the known cloud-parallax whiteout symptom despite the registry's `ocean` palette setting.
   - **Fix:** Re-render this targeted thumbnail from the current source first. If it remains white, darken the cloud variant's background/contrast or prevent white clouds from covering the ocean background. Do not accept the existing thumbnail until the output is visibly non-white and the asset timestamp reflects the fix.

### Minor

7. **`3d-device-stages-turntable-hero`**
   - **Observed:** The `Aperture` headline begins outside the left canvas edge; the first glyph is clipped (`site/thumbnails/3d-device-stages-turntable-hero.png`).
   - **Fix:** Add a horizontal safe inset or clamp the animated title x-position to the canvas bounds.

8. **`browser-chrome-address-bar-zoom`**
   - **Observed:** The zoomed `Workspace` headline is clipped at the left edge; only the tail `kspace.` is visible in the inspected frame (`site/thumbnails/browser-chrome-address-bar-zoom.png`).
   - **Fix:** Clamp the zoom transform/translation so the title remains intentionally readable, or reduce the maximum zoom scale.

## Acceptance recommendation

**Conditional fail pending the six major fixes above and re-rendered targeted thumbnails.** After fixes, rerun the affected-family render smoke and regenerate the contact-sheet rows. Then re-open those exact PNGs to verify: (1) no title/card overlap, (2) no left-edge clipping, (3) `caption-endcard` has visible content at the catalog frame, and (4) cloud-parallax is not a whiteout.
