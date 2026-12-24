# Recovery report — 2026-12-25
## Evidence
- GitHub repository had zero files/commits before this recovery.
- Browser tab rendered homepage and links. Webflow branding present; original React/Vite not established.
- Direct web fetch failed; local network DNS lookup failed. No raw HTML, CSS, JS, source map, font or image bytes were obtained. No bundle module graph can be established yet.
## Classification
- OBSERVED: homepage section order, visible text, dashboard example metrics, funnel and retention values, footer hrefs.
- INFERRED: all React components, folder names, lazy loading of Home, anchors, styles, responsiveness and chart layouts. No claim of visual equivalence.
- STUB: form submission (disabled), line chart (only observed point), statistics (final animated values unknown).
- MISSING: original source maps, original animations, CSS, SVGs, fonts, images, network/API contracts, route bodies, CMS and server-side source.
- Original source files EXACT: 0.
## Module map
See module-map.json; these are rendered sections, not extracted bundle modules.
## Routes
Home observed. Other paths are href-only and link to production; no guessed content. No original router confirmed.
## Dependencies
React, React DOM, Vite, TypeScript chosen for the port, not recovered versions.
## Verification
Build/runtime/visual parity not executed in this environment. Capture raw assets first, then compare screenshot and interaction behavior. Do not publish without checking original content/asset rights and replacing unverified integration stubs.
