#!/usr/bin/env node
/**
 * Renders one thumbnail per registered template into site/thumbnails/.
 * Usage: node scripts/render-thumbs.mjs [--only id1,id2]
 */
import { execSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const onlyArg = process.argv.includes("--only")
  ? process.argv[process.argv.indexOf("--only") + 1].split(",")
  : null;

execSync("npx tsc --noEmit", { cwd: root, stdio: "inherit" });

const registry = JSON.parse(readFileSync(path.join(root, "src", "registry.json"), "utf8"));
const entries = onlyArg ? registry.filter((t) => onlyArg.includes(t.id)) : registry;
console.log(`[thumbs] ${entries.length} templates`);

const { bundle } = await import(path.join(root, "node_modules/@remotion/bundler/dist/index.js"));
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), onProgress: () => {} });
const { selectComposition, renderStill } = await import(
  path.join(root, "node_modules/@remotion/renderer/dist/index.js")
);

const outDir = path.join(root, "site", "thumbnails");
mkdirSync(outDir, { recursive: true });

let cursor = 0;
let done = 0;
async function worker() {
  while (cursor < entries.length) {
    const entry = entries[cursor++];
    try {
      const config = await selectComposition({ serveUrl, id: entry.id });
      const scale = Math.min(1, 800 / entry.width);
      await renderStill({
        composition: {
          ...config,
          width: Math.round(config.width * scale),
          height: Math.round(config.height * scale),
          scale,
        },
        output: path.join(outDir, `${entry.id}.png`),
        frame: Math.floor(entry.durationInFrames * 0.55),
        serveUrl,
      });
      done++;
      if (done % 25 === 0) console.log(`[thumbs] ${done}/${entries.length}`);
    } catch (err) {
      console.error(`[thumbs] FAIL ${entry.id}: ${String(err?.message ?? err).slice(0, 300)}`);
    }
  }
}
await Promise.all(Array.from({ length: Math.max(2, Math.min(8, os.cpus().length - 1)) }, worker));
console.log(`[thumbs] DONE ${done}/${entries.length}`);
