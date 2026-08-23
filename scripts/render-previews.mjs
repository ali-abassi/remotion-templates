#!/usr/bin/env node
/**
 * Renders short, low-resolution MP4 previews into site/previews/.
 * The Remotion project is bundled once per invocation.
 *
 * Usage:
 *   node scripts/render-previews.mjs
 *   node scripts/render-previews.mjs --only id1,id2
 *   node scripts/render-previews.mjs --only id1,id2 --concurrency 2
 */
import { mkdirSync, readFileSync, renameSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registryPath = path.join(root, "src", "registry.json");
const entryPoint = path.join(root, "src", "index.ts");
const outputDir = path.join(root, "site", "previews");
const maxWorkers = 4;
const defaultWorkers = Math.min(2, Math.max(1, os.availableParallelism?.() ?? os.cpus().length));

function parseArgs(argv) {
  let only = null;
  let concurrency = defaultWorkers;

  const takeValue = (arg, index, flag) => {
    if (arg.startsWith(`${flag}=`)) return [arg.slice(flag.length + 1), index];
    const value = argv[index + 1];
    if (!value || value.startsWith("--")) throw new Error(`${flag} requires a value`);
    return [value, index + 1];
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--only" || arg.startsWith("--only=")) {
      const [value, nextIndex] = takeValue(arg, i, "--only");
      only = [...new Set(value.split(",").map((id) => id.trim()).filter(Boolean))];
      if (only.length === 0) throw new Error("--only must contain at least one template ID");
      i = nextIndex;
      continue;
    }
    if (arg === "--concurrency" || arg.startsWith("--concurrency=")) {
      const [value, nextIndex] = takeValue(arg, i, "--concurrency");
      concurrency = Number(value);
      if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > maxWorkers) {
        throw new Error(`--concurrency must be an integer from 1 to ${maxWorkers}`);
      }
      i = nextIndex;
      continue;
    }
    throw new Error(`Unknown argument: ${arg}`);
  }

  return { only, concurrency };
}

async function runPool(items, concurrency, worker) {
  let nextIndex = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (nextIndex < items.length) {
      const item = items[nextIndex++];
      await worker(item);
    }
  });
  await Promise.all(workers);
}

async function main() {
  const { only, concurrency } = parseArgs(process.argv.slice(2));
  const registry = JSON.parse(readFileSync(registryPath, "utf8"));
  const registryById = new Map(registry.map((entry) => [entry.id, entry]));

  if (only) {
    const missing = only.filter((id) => !registryById.has(id));
    if (missing.length > 0) throw new Error(`Unknown template ID${missing.length === 1 ? "" : "s"}: ${missing.join(", ")}`);
  }

  const entries = only ? only.map((id) => registryById.get(id)) : registry;
  mkdirSync(outputDir, { recursive: true });

  console.log(`[previews] Bundling once for ${entries.length} template${entries.length === 1 ? "" : "s"}...`);
  const serveUrl = await bundle({ entryPoint });
  console.log(`[previews] Rendering with ${concurrency} worker${concurrency === 1 ? "" : "s"} (max ${maxWorkers})`);

  const failures = [];
  let completed = 0;

  await runPool(entries, concurrency, async (entry) => {
    const output = path.join(outputDir, `${entry.id}.mp4`);
    const temporaryOutput = path.join(outputDir, `${entry.id}.rendering.mp4`);
    // Remove any prior final output before starting so a failed rerender cannot
    // leave a stale preview that the site would continue to serve.
    rmSync(temporaryOutput, { force: true });
    rmSync(output, { force: true });

    try {
      const composition = await selectComposition({
        serveUrl,
        id: entry.id,
        inputProps: entry.defaultProps ?? {},
      });
      const previewFrames = Math.min(composition.durationInFrames, Math.max(1, Math.round(composition.fps * 3)));
      const startFrame = Math.floor((composition.durationInFrames - previewFrames) / 2);
      const endFrame = startFrame + previewFrames - 1;
      const scale = Math.min(1, 640 / Math.max(composition.width, composition.height));

      await renderMedia({
        serveUrl,
        composition,
        inputProps: entry.defaultProps ?? {},
        codec: "h264",
        pixelFormat: "yuv420p",
        crf: 28,
        x264Preset: "veryfast",
        muted: true,
        frameRange: [startFrame, endFrame],
        scale,
        concurrency: 1,
        overwrite: true,
        outputLocation: temporaryOutput,
        logLevel: "warn",
      });

      renameSync(temporaryOutput, output);
      completed++;
      console.log(`[previews] ${completed}/${entries.length} ${entry.id} (frames ${startFrame}-${endFrame})`);
    } catch (error) {
      rmSync(temporaryOutput, { force: true });
      failures.push({ id: entry.id, error });
      console.error(`[previews] FAILED ${entry.id}: ${error instanceof Error ? error.message : String(error)}`);
    }
  });

  if (failures.length > 0) {
    console.error(`[previews] ${failures.length}/${entries.length} preview${failures.length === 1 ? "" : "s"} failed: ${failures.map(({ id }) => id).join(", ")}`);
    process.exitCode = 1;
    return;
  }

  console.log(`[previews] Rendered ${completed} preview${completed === 1 ? "" : "s"} to ${path.relative(root, outputDir)}/`);
}

main().catch((error) => {
  console.error(`[previews] ${error instanceof Error ? error.stack ?? error.message : String(error)}`);
  process.exitCode = 1;
});
