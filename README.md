# Kapil Paudel — Portfolio

Personal portfolio focused on **Backend Engineering, Linux Infrastructure, and Open-Source Systems**. Built with vanilla HTML, CSS, and JavaScript—zero frameworks, zero build steps.

**Live:** [kapilpaudel.is-a.dev](https://kapilpaudel.is-a.dev/)

![Kapil Paudel Portfolio Preview](assets/og-image.png)

## Features

- **Zero-dependency stack:** Pure HTML5, modular CSS custom properties, and vanilla JavaScript.
- **Systems-first showcase:** Highlights `vps-hardened-stack`, `ini-doomsday-watcher`, and `NetBack` with interactive architecture previews, failure-mode notes, and roadmap.
- **Data-driven content:** All projects, pipelines, notes, roadmap, earlier web work, and stack metadata live in `js/data.js`.
- **Light & dark themes:** Alabaster & Cobalt (light default) and Matte Obsidian (dark), persisted via `localStorage`.
- **Accessible interactions:** Slide-over case-study drawer, `Ctrl+K` / `⌘K` command palette with focus trapping, one-click email copy, and a live local clock (`UTC+5:45`).

## Project Structure

```text
.
├── index.html          # Semantic layout, SEO/JSON-LD metadata, and dialogs
├── assets/
│   ├── favicon.svg     # Vector favicon
│   └── og-image.png    # Social preview banner
├── css/
│   ├── tokens.css      # Light (Alabaster & Cobalt) and dark (Matte Obsidian) tokens
│   └── main.css        # Layout, architecture previews, notes/roadmap, responsive styles
└── js/
    ├── data.js         # Centralized systems, notes, roadmap, and profile data
    └── app.js          # DOM rendering, drawer, command palette, and interactions
```
