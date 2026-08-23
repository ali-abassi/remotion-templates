# Remotion Template Library

A searchable static library of 1,000 reusable Remotion templates with generated thumbnails, muted MP4 previews, and agent-facing recipes.

## Browse locally

```sh
python3 -m http.server 4173 --directory site
```

Open <http://localhost:4173/>.

## Validate and regenerate

```sh
npm install
npm run typecheck
npm run gate
npm run previews
npm run catalog
```

The deployable website is the `site/` directory. See [`site/README.md`](site/README.md) for details.
