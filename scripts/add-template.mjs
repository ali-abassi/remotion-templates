#!/usr/bin/env node
/**
 * Copies one template, with only the files it imports, into another Remotion project
 * and prints the lines to paste into that project's Root.tsx.
 * Needs nothing but Node: no npm install in this repo.
 *
 * Usage: node scripts/add-template.mjs <template-id> <target-folder>
 *   e.g. node scripts/add-template.mjs kinetic-impact-sting ../my-video/src/templates
 */
import { constants, copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
const famDir = path.join(src, "families");

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

/** Every template, with the family file it lives in (same pairing as merge-registry.mjs). */
const loadTemplates = () =>
  readdirSync(famDir)
    .filter((f) => f.endsWith(".registry.json"))
    .sort()
    .flatMap((f) => {
      const family = f.replace(".registry.json", "");
      return JSON.parse(readFileSync(path.join(famDir, f), "utf8")).map((entry) => ({ ...entry, family }));
    });

const editDistance = (a, b) => {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
};

const nearMatches = (wanted, templates) => {
  const query = wanted.toLowerCase();
  const inFamily = templates.filter((t) => t.family === query);
  if (inFamily.length) return inFamily.map((t) => t.id);
  const words = query.split(/[^a-z0-9]+/).filter((w) => w.length > 2);
  return templates
    .map(({ id }) => ({ id, score: editDistance(query, id) - 6 * words.filter((w) => id.includes(w)).length }))
    .sort((a, b) => a.score - b.score || a.id.localeCompare(b.id))
    .slice(0, 5)
    .map((t) => t.id);
};

const IMPORT = /^\s*(?:import|export)\b(?:[^;'"`]*?\bfrom)?\s*["']([^"']+)["']|\b(?:import|require)\(\s*["']([^"']+)["']\s*\)/gm;

/** Follows relative imports from one file. Returns the files, and the packages they import. */
const resolveImports = (entry) => {
  const files = [entry];
  const packages = new Set();
  for (const file of files) {
    for (const match of readFileSync(file, "utf8").matchAll(IMPORT)) {
      const spec = match[1] ?? match[2];
      if (!spec.startsWith(".")) {
        packages.add(spec.split("/").slice(0, spec.startsWith("@") ? 2 : 1).join("/"));
        continue;
      }
      const base = path.resolve(path.dirname(file), spec);
      const found = ["", ".tsx", ".ts", ".jsx", ".js", ".json", "/index.tsx", "/index.ts"]
        .map((ext) => base + ext)
        .find((p) => existsSync(p) && statSync(p).isFile());
      if (!found) fail(`${path.relative(src, file)} imports "${spec}", which is not in this repo. Nothing was copied.`);
      if (!files.includes(found)) files.push(found);
    }
  }
  return { files, packages: [...packages] };
};

const findUp = (dir, name, stop) => {
  for (let at = dir; ; at = path.dirname(at)) {
    if (existsSync(path.join(at, name))) return path.join(at, name);
    if (at === stop || at === path.dirname(at)) return null;
  }
};

const [id, targetArg, ...rest] = process.argv.slice(2);
if (!id || !targetArg || rest.length || id.startsWith("-")) {
  fail(
    "Usage: node scripts/add-template.mjs <template-id> <target-folder>\n" +
      "  e.g. node scripts/add-template.mjs kinetic-impact-sting ../my-video/src/templates",
  );
}

const templates = loadTemplates();
const template = templates.find((t) => t.id === id);
if (!template) {
  fail(`No template is called "${id}". Close to it:\n${nearMatches(id, templates).map((n) => `  ${n}`).join("\n")}`);
}

const target = path.resolve(targetArg);
const packageJson = findUp(target, "package.json");
if (!packageJson) fail(`No package.json in or above ${target}. Is that inside your Remotion project? Nothing was copied.`);

const entry = path.join(famDir, `${template.family}.tsx`);
const { files, packages } = resolveImports(entry);
const copies = files.map((from) => {
  const to = path.join(target, path.relative(src, from));
  const exists = existsSync(to);
  return { from, to, exists, same: exists && readFileSync(from).equals(readFileSync(to)) };
});

const show = (p) => path.relative(process.cwd(), p);
const blocked = copies.filter((c) => c.exists && !c.same);
if (blocked.length) {
  fail(
    `Nothing was copied. These files exist and are different, and this script never overwrites:\n` +
      `${blocked.map((c) => `  ${show(c.to)}`).join("\n")}\nChoose another target folder, or move them first.`,
  );
}

for (const { from, to, exists } of copies) {
  if (!exists) {
    mkdirSync(path.dirname(to), { recursive: true });
    copyFileSync(from, to, constants.COPYFILE_EXCL);
  }
  console.log(`${exists ? "already there" : "copied       "}  ${show(to)}`);
}

const { dependencies, devDependencies, peerDependencies } = JSON.parse(readFileSync(packageJson, "utf8"));
const installed = { ...dependencies, ...devDependencies, ...peerDependencies };
const missing = packages.filter((p) => !(p in installed));
if (missing.length) console.log(`\nNot in ${show(packageJson)} yet, install first: ${missing.join(" ")}`);

const projectDir = path.dirname(packageJson);
const root = findUp(target, "Root.tsx", projectDir) ?? path.join(path.dirname(target), "Root.tsx");
const modulePath = path
  .relative(path.dirname(root), path.join(target, "families", template.family))
  .split(path.sep)
  .join("/");
const name = template.family
  .split("-")
  .map((w) => w[0].toUpperCase() + w.slice(1))
  .join("")
  .replace(/^(?=\d)/, "T");
const hasComposition =
  existsSync(root) && /import\s*\{[^}]*\bComposition\b[^}]*\}\s*from\s*["']remotion["']/.test(readFileSync(root, "utf8"));
const props = JSON.stringify(template.defaultProps ?? {}, null, 2).replace(/\n/g, "\n  ");

console.log(`
Add to ${show(root)}, at the top:

${hasComposition ? "" : 'import { Composition } from "remotion";\n'}import { FAMILY_COMPONENTS as ${name} } from "${modulePath.startsWith(".") ? modulePath : `./${modulePath}`}";

and next to your other <Composition> tags:

<Composition
  id="${template.id}"
  component={${name}["${template.id}"]}
  durationInFrames={${template.durationInFrames}}
  fps={${template.fps}}
  width={${template.width}}
  height={${template.height}}
  defaultProps={${props}}
/>

"${name}" holds the whole family of ${templates.filter((t) => t.family === template.family).length}. For a second template from it, add only the <Composition>.`);
