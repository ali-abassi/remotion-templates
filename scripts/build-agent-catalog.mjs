#!/usr/bin/env node
/**
 * Build the agent-facing catalog consumed by the static library UI.
 *
 * The registry is the authoritative source for IDs, timing, defaults, and tags.
 * This generator adds deterministic composition guidance without executing or
 * interpreting registry strings as instructions.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registryPath = path.join(root, "src", "registry.json");
const outputPath = path.join(root, "site", "data", "agent-catalog.json");

const CATEGORY_GUIDANCE = {
  "background-loops": {
    role: "A seamless ambient motion plate that creates atmosphere behind foreground content.",
    uses: ["product or brand openers", "looping backgrounds behind captions, logos, or UI demos"],
    sequence: "Use as a bed: establish the loop, layer the foreground element, then hand off on a clean beat while the plate continues or fades.",
    composability: ["lower-thirds", "title-cards", "logo-stings", "kinetic-typography"],
    handoff: "Keep foreground copy in a high-contrast safe area and cut on a loop boundary when a hard transition is needed.",
    constraints: ["The motion is atmospheric; do not rely on it to communicate a narrative on its own.", "Check text contrast against the moving palette at the brightest frame."],
  },
  "calendars-events": {
    role: "An event or calendar information card that turns dates, sessions, and reminders into a timed visual sequence.",
    uses: ["conference schedules and launch countdowns", "event promotion, agenda recaps, and reminder clips"],
    sequence: "Lead with the event identity, reveal date/time details in priority order, then land on the call to action or registration cue.",
    composability: ["title-cards", "lower-thirds", "stats-counters", "outro-endcards"],
    handoff: "Use the final frame as a self-contained agenda card or transition into a speaker/title lower third.",
    constraints: ["Verify dates, time zones, and hierarchy before rendering.", "Keep long event names short enough to preserve the intended line breaks."],
  },
  "channel-intros": {
    role: "A branded channel opener that establishes identity, tone, and recurring show language.",
    uses: ["YouTube or social series openers", "podcast, livestream, and recurring editorial packages"],
    sequence: "Create anticipation with a short reveal, introduce the mark or channel name, then resolve into a stable title lockup.",
    composability: ["logo-stings", "title-cards", "podcast-audio", "news-broadcast"],
    handoff: "Trim or extend the resolved title hold before cutting into the episode content.",
    constraints: ["Brand marks and names should remain legible on small screens.", "Do not overload the opener with episode-specific detail."],
  },
  "countdowns-timers": {
    role: "A time-based display that makes urgency, progress, or a scheduled moment visually explicit.",
    uses: ["launch and event countdowns", "limited-time offers, timers, and interstitial pacing"],
    sequence: "Set context, animate the time units with a clear focal rhythm, then land on zero or the completion state with a deliberate hold.",
    composability: ["calendars-events", "pricing-comparison", "social-announcements", "outro-endcards"],
    handoff: "Use the completion frame as the cue for a logo sting, CTA, or next-scene reveal.",
    constraints: ["Confirm the intended frame rate and unit semantics; never imply real-time accuracy if the clip is illustrative.", "Avoid placing important copy where changing digits can collide with it."],
  },
  "data-viz": {
    role: "An animated chart or KPI composition that turns structured values into a readable visual argument.",
    uses: ["product metrics and investor updates", "research explainers, dashboards, and performance recaps"],
    sequence: "Establish the metric and unit, animate the comparison or trend, emphasize the takeaway, then hold the final reading long enough to scan.",
    composability: ["stats-counters", "minimal-corporate", "news-broadcast", "title-cards"],
    handoff: "Pair one chart with one headline insight; follow with a detail card or source note rather than another dense chart.",
    constraints: ["Preserve scale, units, labels, and series order; never imply a false comparison by changing axes silently.", "Long labels and large series arrays may require shortened copy or a longer duration."],
  },
  "glitch-chroma": {
    role: "A deliberately unstable chromatic or glitch treatment for impact, disruption, and digital texture.",
    uses: ["music, gaming, and creator-brand intros", "error states, beat-synced transitions, and high-energy interstitials"],
    sequence: "Start clean enough to establish the subject, introduce signal breakup, peak the distortion, and resolve before the next scene.",
    composability: ["transitions", "logo-stings", "retro-vhs", "sports-highlights"],
    handoff: "Cut at the peak or immediately after resolution; avoid stacking multiple aggressive distortion layers without a quiet reset.",
    constraints: ["Glitch effects reduce readability and may trigger motion sensitivity; provide a calmer alternative where needed.", "Keep logos and legal text outside the most distorted frames."],
  },
  "gradient-mesh": {
    role: "A rich procedural gradient field that supplies premium depth and controlled color movement.",
    uses: ["brand systems and presentation backplates", "abstract product, AI, and technology visuals"],
    sequence: "Build the color field, introduce the title or object over the quietest region, then let the mesh drift into the next color state.",
    composability: ["title-cards", "minimal-corporate", "product-showcase", "lower-thirds"],
    handoff: "Choose text and logo colors from the darkest or least saturated region of the palette; use a matching palette across adjacent scenes.",
    constraints: ["Check contrast throughout the animation, not just at frame zero.", "High intensity can overpower fine UI or small typography."],
  },
  "kinetic-typography": {
    role: "A text-led motion composition where timing, hierarchy, and rhythm carry the message.",
    uses: ["social hooks and quote cards", "manifestos, feature callouts, and lyric or narration-driven edits"],
    sequence: "Reveal one idea at a time, use motion to mark emphasis, then hold the complete phrase long enough to read before clearing it.",
    composability: ["background-loops", "logo-stings", "transitions", "social-announcements"],
    handoff: "Match the final text baseline or accent color to the next scene for a motivated transition.",
    constraints: ["Measure copy length against the timing; do not substitute long paragraphs without extending the duration.", "Keep emphasis styles consistent with the brand voice."],
  },
  "logo-stings": {
    role: "A compact logo reveal or brand punctuation beat designed to bookend a scene.",
    uses: ["openers, closers, and sponsor marks", "chapter separators and branded transitions"],
    sequence: "Create a short entrance, reveal the mark cleanly, hold the lockup, and exit with enough negative space for the cut.",
    composability: ["channel-intros", "outro-endcards", "glitch-chroma", "background-loops"],
    handoff: "Use the resolved logo frame as a visual punctuation mark; avoid cutting before the mark has fully resolved.",
    constraints: ["Supply a simple mark or wordmark that remains legible at the target size.", "Do not let decorative effects obscure the brand silhouette."],
  },
  "lower-thirds": {
    role: "A screen-safe identity or context label that introduces a person, place, role, or key fact without stopping the scene.",
    uses: ["speaker and guest identification", "news, interview, tutorial, and product-demo captions"],
    sequence: "Enter from the least distracting edge, reveal the primary name before the secondary detail, hold for reading, then exit cleanly.",
    composability: ["news-broadcast", "podcast-audio", "minimal-corporate", "photo-stories"],
    handoff: "Keep the lower-third in a consistent anchor position across a series and reserve the exit for a natural pause in the footage.",
    constraints: ["Respect title-safe margins and avoid covering faces, controls, or subtitles.", "Long names and role labels need explicit line-break or truncation decisions."],
  },
  "minimal-corporate": {
    role: "A restrained information composition for clear, credible business and product communication.",
    uses: ["case studies and company announcements", "B2B explainers, investor updates, and internal communications"],
    sequence: "State the claim, support it with one visual or metric, then resolve to the implication or next action.",
    composability: ["data-viz", "stats-counters", "lower-thirds", "outro-endcards"],
    handoff: "Use consistent spacing, palette, and type scale across a sequence so each card reads as part of one system.",
    constraints: ["Avoid decorative motion that competes with business facts.", "Validate every number, label, and logo before publishing."],
  },
  "news-broadcast": {
    role: "A broadcast-style information panel built for urgent headlines, tickers, anchors, and live update language.",
    uses: ["breaking-news and market updates", "editorial packages, election graphics, and live-show transitions"],
    sequence: "Establish the channel or urgency cue, prioritize the headline, add supporting data, then cycle or resolve to the next bulletin.",
    composability: ["lower-thirds", "data-viz", "countdowns-timers", "sports-highlights"],
    handoff: "Maintain a stable graphic grammar across bulletins; use ticker or accent motion as a secondary layer, never as the headline.",
    constraints: ["Check factual accuracy, timestamps, and contrast at broadcast-safe sizes.", "Do not use simulated urgency to present unverified information."],
  },
  "outro-endcards": {
    role: "A closing frame that makes the next action, brand destination, or episode relationship explicit.",
    uses: ["subscribe, follow, and register CTAs", "campaign closers, credits, and series end slates"],
    sequence: "Resolve the preceding idea, reveal the CTA or destination, hold the action long enough to scan, then fade or loop.",
    composability: ["logo-stings", "channel-intros", "social-announcements", "pricing-comparison"],
    handoff: "Keep the final action stable in the last third of the duration; export a clean still if the platform may pause on the final frame.",
    constraints: ["Use one primary action and a short destination.", "Check safe areas and platform-specific end-screen overlays."],
  },
  "particle-systems": {
    role: "A procedural field of particles, sparks, dust, or nodes that conveys energy, depth, or connectivity.",
    uses: ["science and technology explainers", "celebrations, transitions, atmospheric reveals, and audio-reactive-style motion"],
    sequence: "Establish the field, guide attention with a controlled burst or flow, then settle or clear around the subject.",
    composability: ["logo-stings", "gradient-mesh", "glitch-chroma", "title-cards"],
    handoff: "Use particles as an accent around a clear focal layer; fade their density before introducing dense copy.",
    constraints: ["High particle density can hurt compression and readability.", "Deterministic seeds are important when matching a render to edit timing."],
  },
  "photo-stories": {
    role: "A paced photographic layout that turns still images into a narrative sequence through framing, movement, and editorial rhythm.",
    uses: ["case studies and memory reels", "travel, event, portfolio, and testimonial photo sequences"],
    sequence: "Establish each image, apply one motivated camera move or layout change, preserve a readable hold, and transition on a beat or visual relation.",
    composability: ["lower-thirds", "kinetic-typography", "background-loops", "outro-endcards"],
    handoff: "Use images with related color or geometry to motivate the next transition; reserve captions for the quietest frame region.",
    constraints: ["Supply images with adequate resolution and crop tolerance.", "Do not assume a face or subject remains safe under an automatic crop."],
  },
  "podcast-audio": {
    role: "A visual episode identity or waveform treatment that gives spoken audio a structured, shareable visual home.",
    uses: ["podcast clips and guest introductions", "chapter cards, audiograms, and live recording announcements"],
    sequence: "Lead with show or episode identity, establish speaker or waveform context, emphasize the quote or chapter, then resolve to the destination.",
    composability: ["lower-thirds", "channel-intros", "kinetic-typography", "outro-endcards"],
    handoff: "Keep speaker names and episode numbers consistent across the series; align visual pulses with known audio beats when available.",
    constraints: ["Visual meters are illustrative unless driven by real audio data.", "Reserve enough time for names and episode titles to be read on mobile."],
  },
  "pricing-comparison": {
    role: "A plan, tier, or offer comparison that makes a purchase decision legible through hierarchy and contrast.",
    uses: ["SaaS pricing and feature comparisons", "offer explainers, upgrade prompts, and package announcements"],
    sequence: "Introduce the decision, reveal tiers or before/after states, spotlight the recommended option, then finish with price and action.",
    composability: ["stats-counters", "product-showcase", "outro-endcards", "minimal-corporate"],
    handoff: "Follow the comparison with one clear CTA; preserve the selected tier's visual accent into the button or endcard.",
    constraints: ["Prices, billing periods, and feature checkmarks must be current and unambiguous.", "Avoid presenting legal or plan limitations as decorative microcopy."],
  },
  "product-showcase": {
    role: "A product-led reveal that combines hero framing, feature emphasis, and a clear value proposition.",
    uses: ["launch videos and paid social ads", "feature releases, ecommerce product moments, and app demonstrations"],
    sequence: "Reveal the product silhouette, introduce one benefit at a time, add proof or detail, then resolve to brand and CTA.",
    composability: ["iphone-mockups", "website-showcase", "pricing-comparison", "gradient-mesh"],
    handoff: "Use a product angle, color, or motion direction that can continue into the next feature or CTA scene.",
    constraints: ["Keep the product as the focal point; avoid adding claims not supported by the input.", "Provide transparent or sufficiently padded product artwork when replacing procedural defaults."],
  },
  "quotes-testimonials": {
    role: "A quote or testimonial card that gives a person, statement, and proof point a memorable editorial frame.",
    uses: ["customer testimonials and social proof", "founder quotes, review cards, and pull-quote sequences"],
    sequence: "Establish the quote mark or speaker, reveal the statement in readable chunks, then identify the source and outcome.",
    composability: ["photo-stories", "lower-thirds", "kinetic-typography", "outro-endcards"],
    handoff: "End on the attribution or proof point, not an incomplete sentence; match the next scene's typography to the quote treatment.",
    constraints: ["Keep quoted language accurate and attributed.", "Long testimonials need editing or multiple beats rather than tiny type."],
  },
  "retro-vhs": {
    role: "A nostalgic analog-video treatment with tracking, scanline, and tape-era visual language.",
    uses: ["music and culture pieces", "retro campaigns, throwback reels, and intentionally lo-fi transitions"],
    sequence: "Establish the tape texture, reveal the content through a signal change, let the artifact peak briefly, then stabilize or cut.",
    composability: ["glitch-chroma", "photo-stories", "channel-intros", "transitions"],
    handoff: "Use the tracking or scan direction as a motivated wipe into the next scene.",
    constraints: ["Artifacts are aesthetic, not evidence of real recording quality.", "Keep essential text in a stable, readable region."],
  },
  "social-announcements": {
    role: "A compact, mobile-first announcement built for fast comprehension and one social action.",
    uses: ["follow, giveaway, milestone, and new-post announcements", "story cards, creator CTAs, and share prompts"],
    sequence: "Hook immediately, reveal the announcement or benefit, reinforce the handle or action, then hold the CTA for a clean tap/scan moment.",
    composability: ["kinetic-typography", "outro-endcards", "particle-systems", "product-showcase"],
    handoff: "Keep the handle and action in a consistent location across a campaign; reuse the final CTA frame as a thumbnail candidate.",
    constraints: ["Design for vertical/mobile crops when applicable.", "Use one primary action and avoid unsupported growth or prize claims."],
  },
  "sports-highlights": {
    role: "A high-energy sports graphic for scores, player moments, matchups, and replay-style emphasis.",
    uses: ["scorecards and highlight reels", "team announcements, tournament packages, and fan social clips"],
    sequence: "Set the matchup or athlete, hit the key moment with kinetic emphasis, display the score or stat, then resolve to team/league identity.",
    composability: ["news-broadcast", "stats-counters", "glitch-chroma", "logo-stings"],
    handoff: "Match motion direction and team palette across consecutive highlights to make the package feel continuous.",
    constraints: ["Verify scores, names, records, and team colors.", "Fast motion can reduce accessibility; provide a calmer edit for broad audiences."],
  },
  "stats-counters": {
    role: "A number-led reveal that turns one or more metrics into a memorable proof point.",
    uses: ["growth and performance announcements", "case studies, fundraising, product benefits, and KPI recaps"],
    sequence: "Label the metric, count or reveal it with a clear unit, add context or comparison, then hold the completed value.",
    composability: ["data-viz", "minimal-corporate", "pricing-comparison", "outro-endcards"],
    handoff: "Use the final number as the headline for a supporting chart, quote, or CTA rather than adding another competing metric.",
    constraints: ["Define units, rounding, date range, and direction of change.", "Do not animate a number in a way that implies unsupported precision."],
  },
  "title-cards": {
    role: "A focused title or chapter card that gives the viewer orientation before the next content beat.",
    uses: ["chapter openers and section breaks", "campaign headlines, episode names, and explainer scene titles"],
    sequence: "Create a visual entrance, reveal title and optional kicker in hierarchy order, hold for reading, then transition with the established accent.",
    composability: ["background-loops", "gradient-mesh", "kinetic-typography", "logo-stings"],
    handoff: "Carry one typographic or color cue into the next scene so the title card functions as an intentional bridge.",
    constraints: ["Keep the title concise and preserve safe margins.", "Do not treat the default sample copy as a production claim."],
  },
  "transitions": {
    role: "A visual bridge that changes scenes while preserving momentum, hierarchy, or a shared graphic motif.",
    uses: ["editorial cuts and chapter changes", "brand wipes, UI scene changes, and beat-synced interstitials"],
    sequence: "Establish the outgoing frame, introduce the transition force or shape, cover the cut, then reveal the incoming frame cleanly.",
    composability: ["all categories"],
    handoff: "Provide matching direction, palette, or geometry on both sides of the cut; transitions work best when the edit supplies the incoming content.",
    constraints: ["A transition is not a complete scene; test it against the actual outgoing and incoming frames.", "Do not hide a continuity problem with excessive motion."],
  },
};

function humanize(value) {
  return String(value)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function valueSummary(value) {
  if (Array.isArray(value)) return `array (${value.length} items)`;
  if (value && typeof value === "object") return `object (${Object.keys(value).length} keys)`;
  if (typeof value === "string") return `string, default “${value}”`;
  if (typeof value === "number") return `number, default ${value}`;
  if (typeof value === "boolean") return `boolean, default ${value}`;
  return `${typeof value}, default ${String(value)}`;
}

function propGuidance(key, value) {
  const label = humanize(key);
  const lower = key.toLowerCase();
  const type = Array.isArray(value) ? "array" : value === null ? "null" : typeof value;
  let purpose = `Controls ${label.toLowerCase()} for this variant.`;
  let advice = `Keep the default shape and replace it with a value from your scene data.`;
  if (lower.includes("palette") || lower.includes("color")) {
    purpose = `Sets the color treatment for ${label.toLowerCase()}.`;
    advice = "Choose a palette with enough contrast for the foreground copy and adjacent scenes.";
  } else if (lower.includes("speed") || lower.includes("duration") || lower.includes("frame")) {
    purpose = `Controls the timing or motion rate of ${label.toLowerCase()}.`;
    advice = "Adjust this together with the edit beat; slower values need a longer readable hold.";
  } else if (lower.includes("text") || lower.includes("title") || lower.includes("label") || lower.includes("name") || lower.includes("headline") || lower.includes("caption")) {
    purpose = `Supplies on-screen ${label.toLowerCase()} copy.`;
    advice = "Keep copy concise; test the longest production string at the target aspect ratio.";
  } else if (lower.includes("image") || lower.includes("src") || lower.includes("url") || lower.includes("logo")) {
    purpose = `Supplies the visual asset for ${label.toLowerCase()}.`;
    advice = "Use a stable local or public asset URL with enough resolution for the composition's crop.";
  } else if (lower.includes("items") || lower.includes("series") || lower.includes("data") || lower.includes("points") || lower.includes("events")) {
    purpose = `Provides the structured ${label.toLowerCase()} rendered by the template.`;
    advice = "Keep item order intentional and validate the shape before rendering; shorten labels rather than shrinking type.";
  } else if (lower.includes("intensity") || lower.includes("amount") || lower.includes("count") || lower.includes("scale") || lower.includes("size")) {
    purpose = `Controls the visual density or scale of ${label.toLowerCase()}.`;
    advice = "Increase gradually and check the busiest frame for overlap, clipping, and readability.";
  }
  return { name: key, label, type, default: value, summary: valueSummary(value), purpose, advice };
}

function buildEntry(template) {
  const guide = CATEGORY_GUIDANCE[template.category] ?? {
    role: `A reusable ${humanize(template.category)} composition for structured motion design.`,
    uses: [`${humanize(template.category)} scenes`, "short-form explainers and branded edits"],
    sequence: "Establish the visual subject, reveal the primary information, hold the takeaway, then resolve into the next scene.",
    composability: ["title-cards", "lower-thirds", "outro-endcards"],
    handoff: "Match the next scene's palette or motion direction to the final resolved frame.",
    constraints: ["Validate production copy and values before publishing.", "Check the busiest frame at the target output size."],
  };
  const defaults = template.defaultProps && typeof template.defaultProps === "object" ? template.defaultProps : {};
  const props = Object.entries(defaults).map(([key, value]) => propGuidance(key, value));
  const required = props.filter((prop) => prop.default === undefined).map(({ name, label, type, purpose, advice }) => ({ name, label, type, purpose, advice }));
  const optional = props.filter((prop) => prop.default !== undefined);
  const seconds = template.durationInFrames / template.fps;
  const beatOne = Math.max(1, Math.round(template.durationInFrames * 0.18));
  const beatTwo = Math.max(beatOne + 1, Math.round(template.durationInFrames * 0.55));
  const beatThree = Math.max(beatTwo + 1, Math.round(template.durationInFrames * 0.82));
  const usageName = humanize(template.title);
  const examples = [
    {
      scenario: `${guide.uses[0]} using ${usageName}`,
      recipe: `Use ${template.id} as the ${guide.role.toLowerCase()} Start with the default composition, replace the relevant props with production values, and keep the final hold for the viewer to read.`,
      props: defaults,
    },
    {
      scenario: `${guide.uses[1]} in a multi-scene sequence`,
      recipe: `Precede it with a ${guide.composability[0]} scene, use ${template.id} for the focal beat, then hand off with this template's resolved palette or motion direction into a ${guide.composability[guide.composability.length > 1 ? 1 : 0]} scene.`,
      props: defaults,
    },
  ];
  const agentPrompt = [
    `Use Remotion template ${template.id} (“${template.title}”) for ${guide.uses[0]}.`,
    `Visual role: ${guide.role}`,
    `Timing: ${seconds.toFixed(1)} seconds at ${template.fps} fps (${template.durationInFrames} frames). Story beats: establish by frame ${beatOne}, reveal/emphasize by frame ${beatTwo}, resolve and hold by frame ${beatThree}.`,
    `Inputs: ${required.length ? `required ${required.map((p) => p.name).join(", ")}` : "no required overrides; defaults render immediately"}; optional ${optional.length ? optional.map((p) => p.name).join(", ") : "none"}.`,
    `Composition: ${guide.sequence} ${guide.handoff}`,
    `Constraints: ${guide.constraints.join(" ")}`,
    `Example: ${examples[0].scenario}.`,
  ].join(" ");
  return {
    id: template.id,
    title: template.title,
    category: template.category,
    tags: template.tags,
    visualRole: guide.role,
    bestUseCases: guide.uses,
    inputs: { required, optional },
    timing: {
      fps: template.fps,
      durationInFrames: template.durationInFrames,
      durationSeconds: Number(seconds.toFixed(3)),
      storyBeats: [
        { atFrame: 0, label: "establish", guidance: "Let the visual system and subject enter without competing copy." },
        { atFrame: beatOne, label: "introduce", guidance: "Reveal the first meaningful label, subject, or motion change." },
        { atFrame: beatTwo, label: "emphasize", guidance: "Place the primary message or focal state here." },
        { atFrame: beatThree, label: "resolve", guidance: "Hold the resolved state long enough to read before the handoff." },
      ],
    },
    composability: {
      worksWith: guide.composability,
      sequencePattern: guide.sequence,
      handoff: guide.handoff,
    },
    customizationNotes: [
      ...optional.slice(0, 4).map((prop) => `${prop.label}: ${prop.advice}`),
      "Keep the provided variant value stable unless the family engine documents another variant; it selects the intended visual treatment.",
      "Preview the longest real copy and the brightest/busiest frame before accepting the composition.",
    ],
    constraints: guide.constraints,
    usageExamples: examples,
    defaultProps: defaults,
    agentPrompt,
  };
}

function validate(catalog, registry) {
  const requiredFields = ["id", "title", "category", "visualRole", "bestUseCases", "inputs", "timing", "composability", "customizationNotes", "constraints", "usageExamples", "agentPrompt"];
  const ids = new Set();
  const errors = [];
  for (const [index, entry] of catalog.entries()) {
    if (ids.has(entry.id)) errors.push(`duplicate id ${entry.id}`);
    ids.add(entry.id);
    for (const field of requiredFields) {
      const value = entry[field];
      if (value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0)) errors.push(`${entry.id}: missing/non-empty ${field}`);
    }
    if (!entry.usageExamples || entry.usageExamples.length < 2) errors.push(`${entry.id}: fewer than 2 usageExamples`);
    if (!entry.inputs || !Array.isArray(entry.inputs.required) || !Array.isArray(entry.inputs.optional)) errors.push(`${entry.id}: invalid inputs contract`);
    if (!entry.timing?.storyBeats?.length) errors.push(`${entry.id}: missing timing storyBeats`);
  }
  if (catalog.length !== registry.length) errors.push(`count mismatch catalog=${catalog.length} registry=${registry.length}`);
  const registryIds = new Set(registry.map((entry) => entry.id));
  for (const id of ids) if (!registryIds.has(id)) errors.push(`catalog id not in registry: ${id}`);
  if (errors.length) throw new Error(`Agent catalog validation failed (${errors.length}):\n${errors.slice(0, 20).join("\n")}`);
}

const registry = JSON.parse(readFileSync(registryPath, "utf8"));
const catalog = registry.map(buildEntry);
validate(catalog, registry);
mkdirSync(path.dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${JSON.stringify({ version: 1, generatedAt: "deterministic", templateCount: catalog.length, templates: catalog }, null, 2)}\n`);
console.log(`[agent-catalog] validated and wrote ${catalog.length} records to ${path.relative(root, outputPath)}`);
