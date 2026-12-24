# Cadence — provisional React/Vite reconstruction

Reference: https://cadence-55bab1.webflow.io/

This is a clean-room reconstruction from the rendered homepage text, not recovered original source. CSS, scripts, images, animations and API contracts remain unverified. Do not deploy as an exact clone.

## Run
Node.js 22.12+ recommended.
```sh
npm install
npm run dev
npm run build
```

## Recover original assets
```sh
python3 scripts/capture.py
```
The script saves public HTML, assets, source maps, and extracted sources under recovery/capture/ (ignored by Git). Inspect inventory.json and check usage rights before committing assets. It does not submit forms or authenticate.

Unverified routes link back to the original site rather than fabricating content. The email form is a local disabled integration stub. See recovery/report.md.
