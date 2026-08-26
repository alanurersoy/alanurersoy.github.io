# alanurersoy.github.io

My personal portfolio.  — just hand-written HTML, CSS, and vanilla JavaScript.

**Live:** https://alanurersoy.github.io

## What's in it

- **Terminal intro** — a mock shell that prints a real `Last login` timestamp
  generated at page load. Clicking the red close button sets off a fake
  "you've been hacked" sequence.
- **Tabbed experience timeline** — a vertical rail of roles; selecting one
  swaps the detail panel. Built on the ARIA tabs pattern, so it works with
  arrow keys as well as clicks.
- **Scroll-snap project gallery** — horizontally scrollable cards that snap
  into place, with prev/next controls that disable themselves at either end.
- **Copy-to-clipboard email** in the contact section.

## Built with

- HTML, CSS, vanilla JavaScript
- [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google Fonts
- Hosted on GitHub Pages

No bundler, no package manager. The files you see are the files that ship.

## Running locally

Any static file server works. With Python:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

A server is used rather than opening `index.html` directly because the
`file://` protocol blocks parts of the Clipboard API.

## Structure

```
index.html        markup + inline SVG icon sprite
styles/style.css  design tokens, layout, components
js/main.js        last-login clock, hack animation, tabs, gallery, clipboard
assets/           images and documents
```

CSS custom properties are declared once in `:root` — colors, fonts, spacing,
and the container width all live there. The site is dark-only by design.
