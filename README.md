# Cadence — recovered production source

Reference: https://cadence-55bab1.webflow.io/

Recovered 15 published Webflow pages, original authored CSS and JavaScript, and production assets. The original is an HTML/CSS/ES5 Webflow site, not a React/Vite SPA. This repository uses React static rendering and Vite multi-page production builds to retain its original DOM and behavior. No client-side React migration is claimed.

## Source layout

- `src/recovered/pages/`: 15 page modules and document shells
- `src/recovered/components/`: 82 deduplicated semantic markup components, with React render adapters
- `src/recovered/styles/`: original inline CSS blocks
- `src/recovered/behaviors/`: original shared-context JS fragments, concatenated in source order
- `src/recovered/manifest.json`: route and module mapping
- `recovery/original/`: preserved production HTML, assets and inventory
- `recovery/verified-report.md`: evidence and known limitations
- `scripts/`: capture, source extraction, rendering and browser regression tests

## Development

Node.js 22.12+.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The build validates exact HTML reassembly before localizing archived asset URLs. Recovered sources are checked in; run `npm run recover` only when intentionally regenerating them from the archive, since it overwrites edits. The earlier approximate prototype is retained separately as `npm run dev:prototype`.

## Scope and limitations

The original JavaScript explicitly describes the forms as demos without a backend. No API is invented. Source maps returned HTTP 403; readable application code was extracted directly from inline HTML. Some external fonts and icons may remain remote. The original Webflow editor project, server-side code, and original React components were not available. Verify rights to original content and assets before public deployment.

See the verified report and GitHub Actions for build and test evidence.
