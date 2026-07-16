# Bolly — Landing Page

A pixel-focused recreation of the Bolly "Knock Out Flakes" cosmetics landing hero, built with plain HTML5, CSS3, and vanilla JavaScript (no frameworks, no build step).

## Running locally

Any static file server works, e.g.:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Then open `http://localhost:8080` (or the printed port).

## Project structure

```
project/
├── index.html            Semantic markup: navbar, hero (left / center / right)
├── css/
│   ├── reset.css          Low-specificity base reset
│   ├── variables.css      Design tokens (color, type, spacing, motion)
│   ├── style.css          Component + layout styles
│   └── responsive.css     Breakpoint overrides (1440 → 1280 → 768 → 390)
├── js/
│   ├── script.js          Mobile nav toggle + hover camera-orbit nudge
│   │                        on the 3D product stage
│   └── vendor/
│       └── model-viewer.min.js   Self-hosted (not CDN) — see below
├── assets/
│   ├── images/              (reserved for future product/marketing images)
│   ├── icons/              (reserved — current UI icons are inlined SVG for
│   │                        currentColor theming; add standalone icon files
│   │                        here if the icon set grows)
│   ├── textures/           feTurbulence-based grain texture
│   ├── models/             diamond_pattern_shampoo_bottle.glb — the hero's
│   │                        interactive 3D bottle
│   └── fonts/              (reserved — Archivo Black and Playfair Display
│                             load from Google Fonts, Satoshi from Fontshare;
│                             self-host here if offline support is needed)
└── README.md
```

## The 3D bottle

The hero's center column renders `assets/models/diamond_pattern_shampoo_bottle.glb`
via [`<model-viewer>`](https://modelviewer.dev/), loaded from
`js/vendor/model-viewer.min.js` — self-hosted rather than pulled from a CDN,
so ad blockers, privacy extensions, or an offline dev server can't silently
block the script and leave `<model-viewer>` undefined.

```html
<div class="product-stage" id="productStage">
  <div class="product-stage__glow"></div>
  <div class="product-stage__float">
    <model-viewer class="product-stage__bottle" id="productBottle"
      src="assets/models/diamond_pattern_shampoo_bottle.glb"
      camera-controls interaction-policy="allow-when-focused" ...>
    </model-viewer>
  </div>
</div>
```

- **Drag** to orbit the model (`camera-controls`); it only captures scroll
  once focused (`interaction-policy="allow-when-focused"`), so it never
  hijacks page scrolling.
- **Hover** nudges the camera a few degrees via `initProductStage()` in
  `js/script.js`, which sets `bottle.cameraOrbit` — a real 3D turn.
- `.product-stage__float` still owns the floating bob animation.

To swap in a different model, replace the `.glb` in `assets/models/` and
update the `src` attribute — no other markup changes needed.

## Design tokens

All colors, fonts, spacing, and motion timings live in `css/variables.css`.
Update the palette or type scale there rather than hunting through
`style.css`.

## Accessibility notes

- Landmarks: `<header>`, `<main>`, `<nav>` with `aria-label`s.
- Skip link to `#main-content`.
- Descriptive `alt` text on the 3D model.
- Cart and icon-only buttons carry `aria-label`s.
- Mobile nav toggle exposes `aria-expanded`/`aria-controls` and closes on
  `Escape` or outside click.
- Respects `prefers-reduced-motion` (reset disables animations; the
  camera-orbit hover handler in `initProductStage()` is skipped entirely).

## Fonts

- **Archivo Black** — display headline ("KNOCK OUT FLAKES")
- **Satoshi** — nav, body, buttons (loaded via Fontshare, not Google Fonts)
- **Playfair Display (italic)** — the "wonderful" accent word

Archivo Black and Playfair Display are loaded via Google Fonts; Satoshi is
loaded via [Fontshare](https://api.fontshare.com) since it isn't distributed
through Google Fonts. Self-host in `assets/fonts/` if the project needs to
run offline.
