# Expansion roadmap: 250 → 1,000 Remotion templates

## Goal and measurable target

The current library has 250 templates in 25 ten-template families. This manifest proposes exactly 75 new ten-template families (750 additions), bringing the target to 100 families / 1,000 templates. The JSON is a planning artifact: no proposed family is accepted until its engine, registry, render gate, and visual review all pass.

## Evidence from the current repository

- `src/registry.json` parses to 250 entries across 25 categories, each currently represented by 10 templates.
- Existing categories are: `background-loops`, `calendars-events`, `channel-intros`, `countdowns-timers`, `data-viz`, `glitch-chroma`, `gradient-mesh`, `kinetic-typography`, `logo-stings`, `lower-thirds`, `minimal-corporate`, `news-broadcast`, `outro-endcards`, `particle-systems`, `photo-stories`, `podcast-audio`, `pricing-comparison`, `product-showcase`, `quotes-testimonials`, `retro-vhs`, `social-announcements`, `sports-highlights`, `stats-counters`, `title-cards`, and `transitions`.
- The proposal intentionally fills composition gaps around screenshot/UI evidence, mobile devices, scrolling, website tours, explainers, reporting, accessibility/localization, and production overlays rather than cloning the existing family names.
- Every proposed ID is family-prefixed. A validation pass checks `75` families, `750` variant IDs, uniqueness, and no intersection with current IDs.

## Priority and waves

### Wave 0 — Foundation and provenance — 10 families / 100 templates

- **`screenshot-ui`** (P0, high; original): Makes product screenshots composable evidence instead of static cards: controlled framing, focus, annotation, and comparison beats are reusable across demos and launch videos.
- **`iphone-mockups`** (P0, high; original): Adds a dedicated device language for app launches and mobile walkthroughs, a gap not covered by the existing product-showcase family.
- **`scroll-effects`** (P0, high; original): Captures the temporal grammar of scrolling interfaces—wheel, snap, parallax, feed, code, and document motion—without forcing agents to invent scroll math.
- **`website-showcase`** (P0, high; original): Provides browser-first website tours and responsive product reveals, complementing rather than duplicating product-showcase cards.
- **`browser-chrome`** (P1, medium; original): Standardizes realistic browser-window framing so any screenshot or website scene can be dropped into a believable desktop context.
- **`cursor-demos`** (P1, medium; original): Turns pointer movement and clicks into reusable teaching beats for SaaS demos and interface tutorials.
- **`ui-annotations`** (P1, medium; original): Makes explanatory overlays—brackets, arrows, magnifiers, and numbered steps—first-class reusable components for product communication.
- **`accessibility-captions`** (P0, medium; original): Makes accessible caption treatments, speaker labels, emphasis, and safe contrast easy to select instead of reinventing them per project.
- **`localization-layouts`** (P1, high; original): Tests and demonstrates language expansion, RTL direction, dual-language subtitles, and script fallback before localization reaches production.
- **`vertical-safe-zones`** (P1, low; original): Provides production-safe overlays and layouts for vertical platforms, camera cutouts, subtitles, and interaction chrome.

### Wave 1 — Product and conversion — 9 families / 90 templates

- **`app-onboarding`** (P1, high; original): Covers the multi-screen onboarding narrative common to product launches, with explicit step sequencing and progress cues.
- **`responsive-design`** (P1, high; original): Shows one interface adapting across desktop, tablet, and phone, a high-value agent composition pattern absent from current 25 families.
- **`code-product-demos`** (P1, medium; original): Bridges developer tools and product marketing with animated code, terminal, diff, and output states that can compose beside UI screenshots.
- **`ad-vertical`** (P0, high; original): Encodes short-form ad pacing—hook, proof, benefit, CTA—in vertical-safe compositions for agents building performance creative.
- **`social-reels`** (P1, high; original): Offers repeatable reel structures with beat markers and rapid visual changes without making each agent design a timeline from scratch.
- **`stories-interactive`** (P1, medium; original): Models story-native polls, taps, sliders, and reply prompts as visual states that can be composed into campaigns.
- **`creator-ugc`** (P1, high; original): Provides a controlled UGC frame system—captions, jump cuts, product inserts, and authenticity cues—without requiring real footage defaults.
- **`app-install-ads`** (P1, high; original): Specializes in install conversion scenes: problem, app screen, feature proof, store badge, and install CTA.
- **`ecommerce-ads`** (P1, medium; original): Covers product-focused commerce beats with price, variants, shipping, reviews, and cart action.

### Wave 2 — Explanation and data — 16 families / 160 templates

- **`explainer-diagrams`** (P0, high; original): Makes complex systems legible with camera-led diagram reveals, labels, and controlled emphasis.
- **`process-flows`** (P1, medium; original): Encodes repeatable process storytelling from intake to output, including branching and exception states.
- **`timeline-history`** (P1, medium; original): Provides date-driven historical and product timeline scenes with scalable density and focus windows.
- **`map-journeys`** (P1, high; original): Makes route and journey narratives reusable for travel, logistics, customer stories, and geography explainers.
- **`lesson-cards`** (P1, medium; original): Provides modular micro-learning cards with concept, example, exercise, and recap beats.
- **`science-visuals`** (P1, high; official-inspired): Adds procedural science metaphors for cells, particles, waves, systems, and experiments without external footage.
- **`math-visuals`** (P1, high; original): Turns equations and geometric relationships into animated constructions suitable for teaching and explainers.
- **`finance-explainers`** (P1, high; original): Provides neutral, configurable explanations of budgeting, investing, cash flow, and compounding.
- **`dashboards`** (P0, high; original): Builds multi-panel dashboard narratives with coordinated entrance, focus, and drill-down behavior missing from the single-chart data-viz family.
- **`chart-animations`** (P1, high; official-inspired): Extends chart grammar beyond current variants with reusable race, slope, waterfall, funnel, and uncertainty patterns.
- **`infographics`** (P1, medium; original): Creates coherent infographic compositions where multiple fact modules share a visual grid and narrative sequence.
- **`maps-data`** (P1, high; original): Adds choropleth-like and point-density abstractions for geographic data without external map tiles.
- **`network-graphs`** (P2, high; original): Visualizes relationships, dependencies, and influence with deterministic node layouts and focus traversal.
- **`tables-rankings`** (P1, medium; original): Makes tabular data dynamic and readable through row reveals, ranking changes, highlights, and comparison.
- **`kpi-reports`** (P1, medium; original): Creates recurring-report scenes with period comparison, target status, variance, and next-action emphasis.
- **`survey-results`** (P2, medium; original): Packages survey and poll storytelling with question context, distribution, segment comparison, and insight callouts.

### Wave 3 — Editorial, broadcast, and audio — 14 families / 140 templates

- **`editorial-headlines`** (P1, medium; original): Adds magazine/news editorial pacing with headline stacks, pull quotes, source tags, and section transitions beyond news-broadcast presets.
- **`documentary-frames`** (P1, medium; original): Provides restrained documentary title, lower-third, chapter, and archival-caption grammar for long-form storytelling.
- **`interview-frames`** (P1, medium; original): Standardizes interview speaker IDs, question cards, dual frames, and quote emphasis for editorial video.
- **`quote-cards-premium`** (P2, medium; original): Creates cinematic, editorial quote treatments that are intentionally distinct from testimonials and generic title cards.
- **`election-graphics`** (P2, high; original): Adds neutral results and turnout communication primitives with clear provisional/final states and uncertainty labels.
- **`traffic-updates`** (P2, medium; original): Makes route congestion, incident, closure, and ETA updates composable for local and logistics video.
- **`live-bugs`** (P2, low; original): Supplies persistent channel bugs, live labels, tickers, and alert overlays as reusable broadcast infrastructure.
- **`music-visualizers`** (P1, high; official-inspired): Expands current podcast-audio visualizers into music-specific frequency, radial, spectrum, and beat structures.
- **`lyric-videos`** (P1, high; original): Encodes lyric timing, emphasis, line wraps, and chorus/refrain states for reusable music storytelling.
- **`waveform-stories`** (P1, medium; original): Turns spoken audio or music into narrative waveform cards with chapter, quote, and progress beats.
- **`album-reveals`** (P2, medium; original): Provides cover-art, tracklist, vinyl, and release-date reveal sequences for artists and labels.
- **`dj-set-visuals`** (P2, high; original): Creates club/set interstitials with BPM labels, decks, transitions, and abstract energy beds.
- **`beat-synced-type`** (P1, medium; original): Makes typography react to beat markers in several controlled styles without requiring an agent to hand-author easing.
- **`podcast-clips`** (P1, high; original): Specializes the existing podcast family for shareable vertical clips with speaker, quote, waveform, and caption rhythm.

### Wave 4 — Cinematic, brand, and production — 15 families / 150 templates

- **`cinematic-credits`** (P1, medium; original): Provides professional title and credit systems with pacing, hierarchy, and long-copy handling beyond title-cards.
- **`film-trailers`** (P1, high; original): Encodes teaser escalation, title beats, review cards, release date, and final lockup for trailer-like edits.
- **`photo-montage`** (P1, medium; original): Expands photo-stories with editorial montage structures: grids, wipes, contact sheets, and memory pacing.
- **`travel-films`** (P2, high; original): Offers travel-specific sequence grammar combining route, place cards, photo/video beats, and itinerary cues.
- **`wedding-films`** (P2, medium; original): Provides tasteful wedding narrative blocks for names, date, vows, gallery, and reception beats.
- **`fashion-editorial`** (P2, high; original): Adds editorial fashion motion language with look labels, crop choreography, product details, and collection lockups.
- **`real-estate-films`** (P2, high; original): Supports property tours with room cards, feature callouts, floor plans, location, and contact CTA.
- **`food-films`** (P2, medium; original): Encodes recipe, menu, ingredient, chef, and plating sequences for food brands and creators.
- **`brand-systems`** (P1, high; original): Shows a flexible identity system—logo, palette, type, applications—as a coherent sequence for brand launches.
- **`typography-systems`** (P1, medium; original): Makes typographic scale, pairing, hierarchy, and kinetic rules directly reusable for brand and editorial work.
- **`icon-stories`** (P2, medium; original): Provides icon-set assembly, feature mapping, and stroke/fill transformations for product and brand communication.
- **`packaging-reveals`** (P2, high; original): Creates packaging and label reveal structures for physical products without requiring real 3D assets.
- **`brand-guidelines`** (P2, medium; original): Turns static guideline concepts into concise motion documentation agents can compose into internal or client-facing videos.
- **`end-screen-variants`** (P1, medium; original): Expands outro-endcards with platform-aware end screens, subscription slots, related content, and accessible CTA hierarchy.
- **`production-overlays`** (P2, low; original): Adds reusable timecode, slate, calibration, guide, and review overlays useful in production workflows without polluting creative families.

### Wave 5 — Depth and scale — 11 families / 110 templates

- **`3d-device-stages`** (P1, high; original): Adds depth-aware hero stages for devices and screens without requiring a full 3D asset pipeline.
- **`object-turntables`** (P1, medium; original): Provides reusable rotational product beats for packaging, hardware, collectibles, and logos with deterministic camera easing.
- **`product-exploded`** (P1, high; original): Exploded-view choreography explains product internals and feature relationships more clearly than flat product cards.
- **`isometric-scenes`** (P1, high; official-inspired): Supplies a flexible isometric visual language for cloud systems, workflows, operations, and abstract product architectures.
- **`abstract-geometry`** (P2, medium; original): Expands procedural motion vocabulary with clean geometric objects for title beds, transitions, and brand interstitials.
- **`launch-campaign`** (P1, high; original): Coordinates teaser, reveal, benefit, and availability beats into modular campaign outputs.
- **`testimonial-cuts`** (P1, medium; original): Turns a quote, speaker, proof point, and CTA into a polished testimonial sequence distinct from static quotes-testimonials.
- **`sale-promos`** (P2, medium; original): Creates reusable sale urgency mechanics while keeping discount, dates, and terms legible and replaceable.
- **`event-promo`** (P2, medium; original): Supports conference, webinar, concert, and meetup promotion with agenda, speaker, venue, and RSVP structure.
- **`legal-explainers`** (P2, medium; original): Makes legal process and document concepts easier to communicate while keeping claims and disclaimers explicit.
- **`onboarding-tutorials`** (P1, high; original): Provides step-by-step product teaching sequences with explicit action, result, and next-step states.

## Remaining proposed families not assigned to a first wave

The manifest remains the source of truth for all 75 families. The first waves above deliberately prioritize the four user-named families and the highest-reuse primitives. The remaining families should be scheduled after the first canary has proven the shared contracts; do not bulk-create 750 files before validating the pattern.


## Canonical ID reconciliation

The four pre-existing P0 UI families (`screenshot-ui`, `iphone-mockups`, `scroll-effects`, and `website-showcase`) were accepted and published before the expansion manifest was frozen. Their live registry IDs are canonical because thumbnails, previews, catalog records, and site links already reference them. The manifest variant IDs were intentionally normalized to those accepted registry IDs; no source, registry, site, or generated asset was renamed.

## Shared architecture and dependency plan

1. **Keep one engine + one registry per family.** Each engine exports `FAMILY_COMPONENTS`; each registry contains ten exact variants. Generated `src/registry.json` and `src/components.ts` remain parent-owned and are never edited by workers.
2. **Add primitives only when at least three families need them.** Likely shared primitives: `ViewportFrame`/browser chrome; `DeviceShell`; `SafeZoneOverlay`; `CaptionTrack`; `CalloutAnchor`; `ScrollViewport`; `DataScale`; `TimelineTrack`; `CardGrid`; `PosterFrame`; and `LocaleText`. Avoid a generic abstraction until three concrete families expose the same contract.
3. **Use asset-free defaults.** External screenshots, photos, audio, maps, fonts, and logos are optional inputs. Defaults must render from procedural placeholders and system fonts, so the acceptance gate stays deterministic and offline.
4. **Keep data contracts explicit.** Registry defaults should exercise the engine, while optional props document image/audio/data slots. Validate arrays, numeric domains, colors, and long text before rendering.
5. **Prefer composition over monoliths.** A proposed family should express one visual grammar with ten parameterized variants, not ten unrelated mini-apps. If a family needs incompatible props, split it before implementation.

## Provenance and license ledger

- `original`: implement mechanics from first principles in this repository; no copied source.
- `official-inspired`: use official Remotion examples only as behavioral/architectural inspiration; record repository URL, commit SHA, file paths, package version, and license in a provenance record before adapting code.
- `github-inspired`: inspect third-party source for ideas, but reimplement mechanics unless the license is compatible and attribution obligations are recorded.
- `research-pending`: do not implement or ship until a source-backed review establishes provenance and license.
- Every accepted family should add a ledger row containing family ID, inspiration/source, URL, commit or release, license, adaptation notes, author attribution requirement, and reviewer/date. Unknown license is a blocker, not permission.

## Acceptance gates per family

### Mechanical gate

- Registry has exactly ten unique IDs and exact variant-to-component mapping.
- `node scripts/merge-registry.mjs` succeeds with the expected total count.
- `npx tsc --noEmit` is clean.
- Bundle and reduced-scale render smoke pass for all ten new templates.
- Defaults use no network and no nondeterministic randomness; repeated renders are byte/still-stable enough for comparison.
- Input validation rejects malformed arrays/ranges with actionable errors.

### Visual review and polish

- Render at least two representative frames per template: early entrance and settled/late state. For loops, inspect the seam.
- Build contact sheets by family and review every thumbnail. Record pass/fail, defect class, frame, and fix commit in a QA report.
- Specifically inspect safe areas, long labels, dark/light palettes, optional asset fallback, crop/focal-point behavior, reduced motion, and 16:9 plus vertical compositions where supported.
- A reviewer finding is not an acceptance decision until reproduced or dismissed with a frame-level note. Re-gate after each fix.

### Agent usability gate

- Every entry has a visual role, required/optional inputs, timing beats, composability guidance, constraints, and two concrete usage examples in the detailed catalog.
- Props examples must be copyable and defaults must correspond to a renderable composition.

## Rendering and review strategy at scale

1. Canary one family (ten templates) and one contact sheet before launching a wave.
2. Process at most 6–8 families in a verification wave; parent merges registries and runs the authoritative gate centrally.
3. Keep MP4 previews short, muted, H.264, and low-resolution; render full previews only after still-smoke and typecheck pass.
4. Use deterministic seeded geometry and stable placeholder assets. Never use `Math.random()` in an engine.
5. Preserve failure artifacts (`dist/failures.json`, stills, contact sheets, and logs). Do not retry blindly; fix the general contract or isolate the failing family.
6. Promote a wave only when all ten-template family gates and visual QA records are green. The target count alone is not quality evidence.

## Stop conditions

- Stop a family if its ten variants collapse to the same visual output, if defaults require network assets, or if the registry/engine mapping is ambiguous.
- Stop and request a design decision when a family overlaps an existing category by more than half its variants without a materially different visual grammar.
- Stop expansion if two consecutive waves add no new reusable primitive or coverage area; consolidate instead of inflating the catalog.
- Stop at 1,000 accepted templates. Do not add a nominal 1,001st template to satisfy a future idea; open a new versioned expansion plan with fresh evidence.
- A family with an unresolved render crash, license uncertainty, or unreviewed visual defect is proposed—not accepted—and must not count toward the 1,000.

## Validation command

From the repository root:

```sh
node - <<'NODE'
const fs = require('fs');
const current = JSON.parse(fs.readFileSync('src/registry.json','utf8'));
const m = JSON.parse(fs.readFileSync('research/expansion-manifest.json','utf8'));
const families = m.families;
const ids = families.flatMap(f => f.variants.map(v => v.id));
const currentIds = new Set(current.map(x => x.id));
if (families.length !== 75) throw new Error(`families=${families.length}`);
if (ids.length !== 750) throw new Error(`additions=${ids.length}`);
if (new Set(families.map(f => f.id)).size !== 75) throw new Error('duplicate family ids');
if (new Set(ids).size !== 750) throw new Error('duplicate variant ids');
if (ids.some(id => currentIds.has(id))) throw new Error('overlap with current registry');
if (current.length + ids.length !== 1000) throw new Error('target mismatch');
for (const f of families) { if (f.variants.length !== 10) throw new Error(`${f.id} has ${f.variants.length}`); }
console.log(`VALID: ${families.length} families, ${ids.length} additions, ${current.length + ids.length} total; no duplicate or current-ID overlap`);
NODE
```

Expected result: `VALID: 75 families, 750 additions, 1000 total; no duplicate or current-ID overlap`.
