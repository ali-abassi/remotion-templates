# Template library site

This directory is a dependency-free static site. Run the commands below from the project root.

## Regenerate site data

Rebuild the source registry and generated component map, then copy the registry consumed by the site:

```sh
node scripts/merge-registry.mjs
cp src/registry.json site/data/registry.json
```

## Render thumbnails

Render all still-thumbnail fallbacks:

```sh
node scripts/render-thumbs.mjs
```

Render only selected thumbnails:

```sh
node scripts/render-thumbs.mjs --only kinetic-impact-sting,dataviz-bar-race
```

Thumbnails are written to `site/thumbnails/<id>.png`.

## Render video previews

Bundle Remotion once and render all previews with the default bounded concurrency:

```sh
npm run previews
```

Render only selected previews and choose one to four workers:

```sh
npm run previews -- --only kinetic-impact-sting,dataviz-bar-race --concurrency 2
```

Previews are muted, short H.264 MP4s written to `site/previews/<id>.mp4`.

## Build the agent catalog

Generate the detailed, agent-facing recipes (visual role, inputs, timing, composition guidance, constraints, and usage examples) and validate all records:

```sh
npm run catalog
```

The deterministic output is `site/data/agent-catalog.json`. Open any template in the site to inspect or copy its agent prompt and recipe.

## Serve locally

The site uses `fetch()`, so serve it over HTTP rather than opening `index.html` directly:

```sh
python3 -m http.server 4173 --directory site
```

Then open <http://localhost:4173/>.
