/** The library site in a real browser: what it downloads, finds and shows. */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createReadStream, existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { createServer } from "node:http";
import os from "node:os";
import path from "node:path";
import { before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { ensureBrowser } from "@remotion/renderer";

const site = fileURLToPath(new URL("../site/", import.meta.url));
const templates = JSON.parse(readFileSync(path.join(site, "data/registry.json"), "utf8")).length;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };

/** One visit. Each step it reports carries the paths the page requested since the step before. */
const visitor = async () => {
  const $ = (selector) => document.querySelector(selector);
  const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
  const until = async (ready) => { while (!ready()) await sleep(20); };
  const report = (step, value) => fetch("/", { method: "POST", body: JSON.stringify({ step, value }) });
  const cards = () => document.querySelectorAll(".card").length;

  await until(cards);
  await sleep(1500);
  await report("home", cards());

  const open = async (id) => {
    $(`[data-id="${id}"]`).click();
    await until(() => !$("#modal-role").textContent.startsWith("Loading"));
    const shown = { role: $("#modal-role").textContent, prompt: $("#modal-agent-prompt").textContent, inputs: $("#modal-inputs").textContent, copyOff: $("#copy-agent-prompt").disabled };
    $("#modal-close").click();
    return shown;
  };
  await report("offline", await open("abstract-geometry-ribbon-knot"));
  await report("opened", await open("kinetic-impact-sting"));

  const search = (query) => {
    $("#search").value = query;
    $("#search").dispatchEvent(new Event("input"));
    return cards();
  };
  await report("found", ["kinetic typography", "lower thirds", "race bar", "bar-race", "no such thing", ""].map(search));

  const card = $('[data-id="ad-vertical-three-second-hook"]');
  await report("fit", [...card.querySelectorAll("img, video"), $("#modal-img"), $("#modal-video")].map((media) => getComputedStyle(media).objectFit));
  await report("cover", getComputedStyle(card.querySelector("video")).backgroundColor);
  await report("end");
};

const steps = {};
before(async () => {
  const { path: browser } = await ensureBrowser({ logLevel: "error" });
  const profile = mkdtempSync(path.join(os.tmpdir(), "site-test-"));
  let requests = [];
  let failed = 0;
  let finish;
  const finished = new Promise((resolve) => (finish = resolve));
  const server = createServer(async (request, response) => {
    if (request.method === "POST") {
      const { step, value } = JSON.parse(Buffer.concat(await request.toArray()).toString());
      steps[step] = { value, requests };
      requests = [];
      if (step === "end") finish();
      return response.end();
    }
    const name = new URL(request.url, "http://site").pathname.replace(/\/$/, "/index.html");
    const file = path.join(site, name);
    requests.push(name);
    const failFirst = name === "/data/agent-catalog.json" && !(failed++);
    if (failFirst || !existsSync(file) || !statSync(file).isFile()) return response.writeHead(404).end();
    response.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
    if (name !== "/index.html") return createReadStream(file).pipe(response);
    response.end(`${readFileSync(file, "utf8")}<script type="module">(${visitor})();</script>`);
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  // Not --dump-dom: that mode switches lazy loading off, which is what the first test is about.
  const page = spawn(browser, ["--no-sandbox", "--remote-debugging-port=0", "--window-size=1440,900", `--user-data-dir=${profile}`, `http://127.0.0.1:${server.address().port}/`], { stdio: "ignore" });
  const closed = once(page, "close").then(finish);
  const limit = setTimeout(finish, 60_000);
  await finished;
  clearTimeout(limit);
  page.kill();
  await closed;
  server.closeAllConnections();
  server.close();
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
});

const step = (name) => steps[name] ?? assert.fail(`the page never got to "${name}"`);

test("opening the site loads the pictures in view, not all 1,000 thumbnails or the recipes", () => {
  const { value, requests } = step("home");
  assert.equal(value, templates);
  const thumbnails = requests.filter((name) => name.startsWith("/thumbnails/")).length;
  assert.ok(thumbnails > 0 && thumbnails < 100, `${thumbnails} thumbnails requested`);
  assert.ok(!requests.includes("/data/agent-catalog.json"), "the recipes were loaded before a template was opened");
});

test("a recipe that fails to load says so, and the next template shows its own", () => {
  const offline = step("offline").value;
  assert.match(offline.role, /could not be loaded \(HTTP 404\)/);
  assert.equal(offline.copyOff, true);
  const { prompt, inputs, copyOff } = step("opened").value;
  assert.match(prompt, /kinetic-impact-sting/);
  assert.match(inputs, /Palette Name/);
  assert.equal(copyOff, false);
});

test("search finds a template by its words, in any order, with or without hyphens", () => {
  const [category, plural, reversed, hyphen, none, all] = step("found").value;
  assert.ok(category >= 10, `kinetic typography: ${category}`);
  assert.ok(plural >= 10, `lower thirds: ${plural}`);
  assert.ok(reversed > 0 && hyphen > 0, `race bar: ${reversed}, bar-race: ${hyphen}`);
  assert.equal(none, 0);
  assert.equal(all, templates);
});

test("a vertical template is shown whole, on its card and when opened", () => {
  assert.deepEqual(step("fit").value, ["contain", "contain", "contain", "contain"]);
  assert.equal(step("cover").value, "rgba(0, 0, 0, 0)", "the video hides the picture below it");
});
