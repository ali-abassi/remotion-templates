/** Every template, rendered in plain Node through Remotion's own contexts: all 1,000 in seconds, without a browser. */
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("../src/", import.meta.url));
const require = createRequire(import.meta.url);
const { buildSync } = createRequire(require.resolve("@remotion/bundler"))("esbuild");

const outfile = path.join(mkdtempSync(path.join(os.tmpdir(), "templates-")), "templates.cjs");
buildSync({
  stdin: {
    resolveDir: src,
    contents: `
      export { createElement } from "react";
      export { renderToStaticMarkup } from "react-dom/server";
      export { Internals } from "remotion";
      export { COMPONENT_MAP } from "./components";`,
  },
  outfile,
  bundle: true,
  platform: "node",
  jsx: "automatic",
});
const { createElement: h, renderToStaticMarkup, Internals, COMPONENT_MAP } = require(outfile);
const templates = JSON.parse(readFileSync(path.join(src, "registry.json"), "utf8"));

const render = (template, { at = 0.5, props = template.defaultProps, ...size } = {}) => {
  const { id, width, height, fps, durationInFrames } = { ...template, ...size };
  const config = { id, width, height, fps, durationInFrames, defaultProps: props, props };
  const { CanUseRemotionHooksProvider, CompositionManager, TimelineContext } = Internals;
  return renderToStaticMarkup(
    h(CanUseRemotionHooksProvider, null,
      h(CompositionManager.Provider, { value: { compositions: [config], folders: [], canvasContent: { type: "composition", compositionId: id }, currentCompositionMetadata: config } },
        h(TimelineContext.Provider, { value: { frame: { [id]: Math.round(at * (durationInFrames - 1)) } } },
          h(COMPONENT_MAP[id], props)))),
  );
};

/** Runs the check on every template and reports all that fail, not only the first. */
const everyTemplate = (check) => {
  const failures = templates.flatMap((template) => {
    try {
      check(template);
      return [];
    } catch (error) {
      return [`${template.id}: ${error.message.split("\n")[0]}`];
    }
  });
  assert.equal(failures.length, 0, `${failures.length} of ${templates.length} templates fail:\n${failures.slice(0, 20).join("\n")}`);
};

test("every template draws its first, middle and last frame, with no NaN or undefined in it", () => {
  everyTemplate((template) => {
    for (const at of [0, 0.5, 1]) {
      const styles = render(template, { at }).match(/<[^>]*(NaN|undefined|Infinity)[^>]*>/);
      assert.equal(styles, null, `${styles?.[1]} at ${at * 100}%`);
    }
  });
});

test("every template can be shortened to 60, 30 or 15 frames", () => {
  everyTemplate((template) => {
    for (const durationInFrames of [60, 30, 15]) render(template, { durationInFrames });
  });
});

test("every template falls back to a palette when none is named", () => {
  everyTemplate((template) => {
    const { paletteName, ...props } = template.defaultProps;
    render(template, { props });
  });
});
