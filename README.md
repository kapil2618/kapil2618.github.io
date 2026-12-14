# Kapil Paudel — Portfolio

Personal developer portfolio showcasing web applications, automation tools, and self-hosted infrastructure. Built with vanilla HTML, CSS, and JavaScript—zero frameworks, zero build steps.

**Live:** [kapil2618.github.io](https://kapil2618.github.io/)

![Kapil Paudel Portfolio Preview](assets/og-image.png)

## Features

- **Zero-dependency stack:** Pure HTML5, modular CSS custom properties, and vanilla JavaScript.
- **Data-driven content:** Featured builds, systems/CLI repos, and contact metadata are managed in `js/data.js`.
- **Command palette:** Quick keyboard navigation via `Ctrl+K` / `⌘K`.
- **Micro-interactions:** Cursor-tracked radial card spotlight, scroll-reveal transitions, one-click email copy, and a live local clock (`UTC+5:45`).
- **Responsive & accessible:** Mobile-safe `svh` viewport sizing, `tabular-nums slashed-zero` monospace alignment, and keyboard focus states.

## Project Structure

```text
.
├── index.html          # Semantic layout, hero terminal card, and Open Graph metadata
├── assets/
│   └── og-image.png    # 1200×630 Open Graph / social preview banner
├── css/
│   ├── tokens.css      # Obsidian & emerald color palette, typography, and spacing tokens
│   └── main.css        # Layout, spotlight effects, and responsive styles
└── js/
    ├── data.js         # Centralized project, repo, and profile data
    └── app.js          # DOM rendering, command palette, and UI interactions