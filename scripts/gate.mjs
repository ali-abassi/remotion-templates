#!/usr/bin/env node
/**
 * Mechanical acceptance gate for the template library.
 * 1. tsc --noEmit
 * 2. Bundle the Remotion project once
 * 3. For every registry entry: verify composition + render 2 stills (first/mid frame) at reduced scale
 * 4. Copy src/registry.json -> dist/registry.json for the website
 *
 * Usage: node scripts/gate.mjs [--only id1,id2]
 */
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const onlyArg = process.argv.includes("--only")
  ? process.argv[process.argv.indexOf("--only") + 1].split(",")
  : null;

console.log("[gate] typecheck...");
execSync("npx tsc --noEmit", { cwd: root, stdio: "inherit" });

const regPath = path.join(root, "src", "registry.json");
const registry = JSON.parse(readFileSync(regPath, "utf8"));
const entries = onlyArg ? registry.filter((t) => onlyArg.includes(t.id)) : registry;
console.log(`[gate] ${entries.length}/${registry.length} templates to smoke`);

console.log("[gate] bundling...");
const { bundle } = await import(
  path.join(root, "node_modules/@remotion/bundler/dist/index.mjs").replace(".mjs", ".js")
);
const bundleResult = await bundle({
  entryPoint: path.join(root, "src/index.ts"),
  onProgress: () => {},
});

const { selectComposition, renderStill } = await import(
  path.join(root, "node_modules/@remotion/renderer/dist/index.js")
);

const outDir = path.join(root, "dist", "smoke");
mkdirSync(outDir, { recursive: true });

const concurrency = Math.max(2, Math.min(8, os.cpus().length - 1));
let pass = 0;
const failures = [];

async function smoke(entry) {
  try {
    const config = await selectComposition({
      serveUrl: bundleResult,
      id: entry.id,
    });
    const scale = Math.min(1, 640 / entry.width);
    const frames = [Math.floor(entry.durationInFrames * 0.25), Math.floor(entry.durationInFrames * 0.75)];
    for (const f of frames) {
      await renderStill({
        composition: { ...config, width: Math.round(config.width * scale), height: Math.round(config.height * scale), scale },
        output: path.join(outDir, `${entry.id}-f${f}.png`),
        frame: f,
        serveUrl: bundleResult,
      });
    }
    return null;
  } catch (err) {
    return String(err?.message ?? err).slice(0, 500);
  }
}

// simple worker pool
let cursor = 0;
async function worker() {
  while (cursor < entries.length) {
    const entry = entries[cursor++];
    const err = await smoke(entry);
    if (err) {
      failures.push({ id: entry.id, error: err });
      console.error(`[gate] FAIL ${entry.id}: ${err.split("\n")[0]}`);
    } else {
      pass++;
      if (pass % 25 === 0) console.log(`[gate] progress ${pass}/${entries.length}`);
    }
  }
}
await Promise.all(Array.from({ length: concurrency }, worker));

mkdirSync(path.join(root, "dist"), { recursive: true });
cpSync(regPath, path.join(root, "dist", "registry.json"));

if (failures.length) {
  writeFileSync(
    path.join(root, "dist", "failures.json"),
    JSON.stringify(failures, null, 2),
  );
  console.error(`[gate] RESULT: ${pass} pass / ${failures.length} FAIL — see dist/failures.json`);
  process.exit(1);
}
console.log(`[gate] RESULT: ALL ${pass} templates passed render smoke`);
