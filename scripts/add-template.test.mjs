import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./add-template.mjs", import.meta.url));
const famDir = fileURLToPath(new URL("../src/families/", import.meta.url));

const project = (dependencies = { react: "19", remotion: "4" }) => {
  const dir = mkdtempSync(path.join(os.tmpdir(), "add-template-"));
  mkdirSync(path.join(dir, "src"));
  writeFileSync(path.join(dir, "package.json"), JSON.stringify({ dependencies }));
  writeFileSync(path.join(dir, "src/Root.tsx"), "");
  return dir;
};
const add = (cwd, ...args) => {
  const { status, stdout, stderr } = spawnSync(process.execPath, [script, ...args], { cwd, encoding: "utf8" });
  return { status, stdout, stderr };
};
const filesIn = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => path.relative(dir, path.join(e.parentPath, e.name)))
    .sort();

test("copies the family file and what it imports, nothing else, and prints the Root.tsx lines", () => {
  const dir = project();
  const { status, stdout } = add(dir, "3d-device-stages-turntable-hero", "src/templates");
  assert.equal(status, 0);
  assert.deepEqual(filesIn(path.join(dir, "src/templates")), ["families/3d-device-stages.tsx", "lib/primitives.tsx"]);
  assert.match(stdout, /import \{ FAMILY_COMPONENTS as T3dDeviceStages \} from "\.\/templates\/families\/3d-device-stages";/);
  assert.match(stdout, /component=\{T3dDeviceStages\["3d-device-stages-turntable-hero"\]\}/);
  assert.match(stdout, /"variant": "turntable-hero"/);
  assert.doesNotMatch(stdout, /install first/);
});

test("prints the Composition import only when Root.tsx does not have it yet", () => {
  const dir = project();
  const line = /^import \{ Composition \} from "remotion";$/m;
  assert.match(add(dir, "kinetic-impact-sting", "src/templates").stdout, line);
  writeFileSync(path.join(dir, "src/Root.tsx"), 'import { Composition, Still } from "remotion";');
  assert.doesNotMatch(add(dir, "kinetic-impact-sting", "src/templates").stdout, line);
});

test("a second template reuses the shared file it already copied", () => {
  const dir = project();
  assert.equal(add(dir, "kinetic-impact-sting", "src/templates").status, 0);
  const { status, stdout } = add(dir, "dataviz-bar-race", "src/templates");
  assert.equal(status, 0);
  assert.match(stdout, /already there {2}src\/templates\/lib\/primitives\.tsx/);
});

test("refuses to overwrite a changed file, and then copies nothing at all", () => {
  const dir = project();
  const mine = path.join(dir, "src/templates/lib/primitives.tsx");
  mkdirSync(path.dirname(mine), { recursive: true });
  writeFileSync(mine, "// mine");
  const { status, stderr } = add(dir, "kinetic-impact-sting", "src/templates");
  assert.equal(status, 1);
  assert.match(stderr, /never overwrites:\n {2}src\/templates\/lib\/primitives\.tsx/);
  assert.equal(readFileSync(mine, "utf8"), "// mine");
  assert.equal(existsSync(path.join(dir, "src/templates/families")), false);
});

test("an unknown id gives near matches; a family name lists its templates", () => {
  const dir = project();
  const typo = add(dir, "kinetic-impct-sting", "src/templates");
  assert.equal(typo.status, 1);
  assert.match(typo.stderr, /No template is called "kinetic-impct-sting"\. Close to it:\n {2}kinetic-impact-sting\n/);
  assert.match(add(dir, "bar-race", "src/templates").stderr, /dataviz-bar-race/);
  assert.equal(add(dir, "data-viz", "src/templates").stderr.match(/^ {2}dataviz-/gm).length, 10);
  assert.equal(existsSync(path.join(dir, "src/templates")), false);
});

test("stops when the target is not in a project, and names packages the project lacks", () => {
  const nowhere = mkdtempSync(path.join(os.tmpdir(), "add-template-"));
  const { status, stderr } = add(nowhere, "kinetic-impact-sting", "typo/src");
  assert.equal(status, 1);
  assert.match(stderr, /No package\.json/);
  assert.equal(existsSync(path.join(nowhere, "typo")), false);
  assert.match(add(project({ react: "19" }), "kinetic-impact-sting", "src/t").stdout, /install first: remotion\n/);
});

test("one template of every family can be copied into the same folder", () => {
  const dir = project();
  const registries = readdirSync(famDir).filter((f) => f.endsWith(".registry.json"));
  for (const f of registries) {
    const [{ id }] = JSON.parse(readFileSync(path.join(famDir, f), "utf8"));
    const { status, stdout, stderr } = add(dir, id, "src/templates");
    assert.equal(status, 0, `${id}: ${stderr}`);
    assert.doesNotMatch(stdout, /install first/, id);
  }
  assert.equal(filesIn(path.join(dir, "src/templates/families")).length, registries.length);
});
