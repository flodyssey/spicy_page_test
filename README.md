# spicy_page_test 🌶️

A tiny **interactive one-page website** — a single, self-contained `index.html`
with no frameworks and no build step.

## Features

- **Reactive particle canvas** background that repels away from your cursor
- **🔥 Heat meter** — a live spice-level slider with pepper icons and labels
- **🔢 Click counter** — stateful and persisted across reloads via `localStorage`
- **🎨 Color mixer** — blend RGB channels and click the swatch to copy the hex
- **Light/dark theme toggle** that remembers your choice
- Respects `prefers-reduced-motion`

## Running it

Just open `index.html` in a browser, or serve it locally:

```bash
python3 -m http.server
# then visit http://localhost:8000
```

## GitHub Pages

Enable Pages for this repo (Settings → Pages → deploy from the `main` branch,
root) and the site will be served straight from `index.html`.
