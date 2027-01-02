# kapil2618.github.io

Static personal portfolio site presenting Kapil Paudel's backend engineering, Linux infrastructure, and open-source projects without a frontend framework or build step.

Live site: kapilpaudel.is-a.dev

## Architecture & Trade-offs

- **Zero-dependency static site:** Uses semantic HTML (`index.html`), modular CSS (`css/tokens.css`, `css/main.css`), and vanilla JavaScript (`js/data.js`, `js/app.js`). Served directly by GitHub Pages with `.nojekyll` and a custom domain via `CNAME`.
- **Data/presentation separation:** Structured content (projects, pipelines, notes, roadmap, earlier web work, and stack metadata) is centralized in `js/data.js` and rendered by `js/app.js`.
- **Client-side interactions:** Includes light/dark themes persisted in `localStorage`, a slide-over case-study drawer, a `Ctrl+K` / `Cmd+K` command palette with focus trapping, one-click email copy, and a live UTC+5:45 clock.
- **Root verification artifacts:** Contains `google96aca67fa35f35db.html` and `zohoverify/` directly at the repository root for domain verification.
- **Trade-off:** Avoiding a bundler and framework keeps deployment instantaneous and dependency-free, at the cost of manual DOM rendering, no TypeScript/build-time checks, and no automated asset bundling or minification.

## How to Run & Test

No build step or package installation is required.

1. Clone this repository and move into the repo root:
   ```bash
   cd kapil2618.github.io
   ```
2. Serve the root directory with any static HTTP server (for example):
   ```bash
   python3 -m http.server 8000
   ```
3. Open `http://localhost:8000` in a browser.

Live URL: https://kapilpaudel.is-a.dev/

## Known Limitations

- **No automated tests or CI workflows:** The repository has no `.github/workflows/` directory, unit tests, link checkers, or accessibility checks.
- **No `LICENSE` file or `.gitignore`:** Licensing terms are not declared at the repository root.
- **Manual content maintenance:** Adding or updating projects requires editing `js/data.js` directly.
- **Root clutter:** Domain verification files (`google96aca67fa35f35db.html`, `zohoverify/`) sit in the repo root alongside application source.
