(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ARROW_SVG = `
    <svg class="icon icon--arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5m0 0H5.75m5.75 0v5.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `;

  const CHEVRON_SVG = `
    <svg class="icon system-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 6.25 8 10.25l4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `;

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ========================================================================
     Bespoke Architectural UI Previews (pure HTML/CSS/SVG)
     ======================================================================== */
  function renderPreview(project) {
    if (project.preview === "vps") {
      return `
        <div class="mock-shell" aria-hidden="true">
          <div class="mock-chrome">
            <span class="mock-chrome__url">ssh vps &middot; docker compose</span>
            <span class="mock-chrome__pill">Restore Verified</span>
          </div>
          <div class="mock-body sys-body">
            <div class="sys-zone">
              <div class="sys-zone__head">
                <strong>internal bridge</strong>
                <span>0 public DB ports</span>
              </div>
              <div class="sys-services">
                <div class="sys-svc"><b>caddy:2</b><span>TLS :443</span></div>
                <div class="sys-svc"><b>n8n + worker</b><span>1024m</span></div>
                <div class="sys-svc"><b>redis:7</b><span>AOF &middot; 256m</span></div>
                <div class="sys-svc"><b>postgres:16</b><span>512m</span></div>
              </div>
            </div>
            <div class="sys-term">
              <div class="sys-term__line"><span class="sys-prompt">$</span> ./scripts/restore-test.sh</div>
              <div class="sys-term__line is-muted">restic check &rarr; ok &middot; pg_restore --exit-on-error</div>
              <div class="sys-term__line is-ok">&#10003; RESTORE TEST PASSED &middot; cleanup trap ran</div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.preview === "watcher") {
      return `
        <div class="mock-shell" aria-hidden="true">
          <div class="mock-chrome">
            <span class="mock-chrome__url">systemctl --user status ini-watcher</span>
            <span class="mock-chrome__pill">active</span>
          </div>
          <div class="mock-body sys-body">
            <div class="sys-term">
              <div class="sys-term__line is-ok">&#9679; ini-watcher.service &mdash; active (running)</div>
              <div class="sys-term__line is-muted">Restart=always &middot; RestartSec=10 &middot; jitter 60s+5..20s</div>
              <div class="sys-term__line"><span class="sys-prompt">&gt;</span> state file: dedupe armed &middot; timeout 10s</div>
            </div>
            <div class="sys-kv-grid">
              <div class="sys-kv"><span>Watchdog</span><strong>3-strike alert</strong></div>
              <div class="sys-kv"><span>Heartbeats</span><strong>10:00&ndash;20:00 NPT</strong></div>
              <div class="sys-kv"><span>Channels</span><strong>Telegram + ntfy</strong></div>
              <div class="sys-kv"><span>Self-test</span><strong>--canary</strong></div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.preview === "netback") {
      return `
        <div class="mock-shell" aria-hidden="true">
          <div class="mock-chrome">
            <span class="mock-chrome__url">${escapeHTML(project.host)}</span>
            <span class="mock-chrome__pill">Client-Side</span>
          </div>
          <div class="mock-body">
            <div class="nb-head">
              <div>
                <strong>Rebate Tier Audit</strong>
                <span>Integer-cent &middot; ERP CSV</span>
              </div>
              <span class="nb-badge">11/11 Tests</span>
            </div>
            <div class="nb-rows">
              <div class="nb-row">
                <span class="nb-row__k">Tier 2 Volume</span>
                <div class="nb-track"><i style="width: 78%"></i></div>
                <span class="nb-row__v">Matched</span>
              </div>
              <div class="nb-row">
                <span class="nb-row__k">Tier 3 Cliff</span>
                <div class="nb-track"><i class="is-warn" style="width: 92%"></i></div>
                <span class="nb-row__v is-warn">Flagged</span>
              </div>
              <div class="nb-row">
                <span class="nb-row__k">Vendor Payout</span>
                <div class="nb-track"><i style="width: 64%"></i></div>
                <span class="nb-row__v">Reconciled</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.preview === "synq") {
      return `
        <div class="mock-shell" aria-hidden="true">
          <div class="mock-chrome">
            <span class="mock-chrome__url">${escapeHTML(project.host)}</span>
            <span class="mock-chrome__pill">Live Agent</span>
          </div>
          <div class="mock-body">
            <div class="synq-wave-card">
              <div class="synq-wave-info">
                <strong>Missed Call Handled</strong>
                <span>Retell AI &middot; Calendar Connected</span>
              </div>
              <div class="synq-bars"><i></i><i></i><i></i><i></i><i></i><i></i></div>
            </div>
            <div class="synq-transcript">
              <div class="synq-msg synq-msg--in">“Do you have an opening tomorrow afternoon?”</div>
              <div class="synq-msg synq-msg--out">“Thursday 2:30 PM is open — booking it now.”</div>
            </div>
            <div class="synq-slot">
              <span>Booking confirmed &amp; synced via n8n</span>
              <span>&#10003;</span>
            </div>
          </div>
        </div>
      `;
    }

    if (project.preview === "shree") {
      return `
        <div class="mock-shell" aria-hidden="true">
          <div class="mock-chrome">
            <span class="mock-chrome__url">${escapeHTML(project.host)}</span>
            <span class="mock-chrome__pill">Storefront</span>
          </div>
          <div class="mock-body">
            <div class="shree-layout">
              <div class="shree-grid">
                <div class="shree-item"><div class="shree-swatch"></div><div class="shree-line"></div><div class="shree-line shree-line--short"></div></div>
                <div class="shree-item"><div class="shree-swatch shree-swatch--b"></div><div class="shree-line"></div><div class="shree-line shree-line--short"></div></div>
                <div class="shree-item"><div class="shree-swatch shree-swatch--c"></div><div class="shree-line"></div><div class="shree-line shree-line--short"></div></div>
                <div class="shree-item"><div class="shree-swatch shree-swatch--d"></div><div class="shree-line"></div><div class="shree-line shree-line--short"></div></div>
              </div>
              <div class="shree-qr-panel">
                <svg class="shree-qr" viewBox="0 0 28 28" fill="none">
                  <rect x="2" y="2" width="8" height="8" rx="1" fill="#0E1117"/>
                  <rect x="4" y="4" width="4" height="4" fill="#FFFFFF"/>
                  <rect x="18" y="2" width="8" height="8" rx="1" fill="#0E1117"/>
                  <rect x="20" y="4" width="4" height="4" fill="#FFFFFF"/>
                  <rect x="2" y="18" width="8" height="8" rx="1" fill="#0E1117"/>
                  <rect x="4" y="20" width="4" height="4" fill="#FFFFFF"/>
                  <rect x="12" y="2" width="4" height="2" fill="#0E1117"/>
                  <rect x="12" y="6" width="2" height="6" fill="#0E1117"/>
                  <rect x="16" y="12" width="4" height="4" fill="#1D4ED8"/>
                  <rect x="12" y="16" width="2" height="6" fill="#0E1117"/>
                  <rect x="18" y="18" width="8" height="2" fill="#0E1117"/>
                  <rect x="20" y="22" width="6" height="4" fill="#0E1117"/>
                  <rect x="14" y="22" width="4" height="4" fill="#0E1117"/>
                  <rect x="2" y="12" width="8" height="4" fill="#0E1117"/>
                  <rect x="22" y="12" width="4" height="4" fill="#0E1117"/>
                </svg>
                <strong>eSewa QR</strong>
                <span>Order Checkout</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="mock-shell" aria-hidden="true">
        <div class="mock-chrome">
          <span class="mock-chrome__url">${escapeHTML(project.host)}</span>
          <span class="mock-chrome__pill">Mobile-First</span>
        </div>
        <div class="mock-body">
          <div class="plumb-layout">
            <div class="plumb-desktop">
              <div class="plumb-hero-block">
                <div class="plumb-tag"></div>
                <div class="plumb-h1"></div>
                <div class="plumb-h1 plumb-h1--sm"></div>
                <div class="plumb-sub"></div>
              </div>
              <div class="plumb-cards">
                <div></div><div></div><div></div>
              </div>
              <div class="plumb-cta"></div>
            </div>
            <div class="plumb-phone">
              <div class="plumb-phone__notch"></div>
              <div class="plumb-phone__card"></div>
              <div class="plumb-phone__card"></div>
              <div class="plumb-phone__btn"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     Focus Trap Helper for Accessible Dialogs
     ======================================================================== */
  function trapFocus(container, event) {
    if (event.key !== "Tab") return;
    const focusables = [...container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )].filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ========================================================================
     1. Theme Switcher (Alabaster Light <-> Matte Obsidian Dark)
     ======================================================================== */
  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function setTheme(next) {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("kp-theme", next);
    } catch {}
    const meta = document.getElementById("meta-theme-color");
    if (meta) meta.content = next === "dark" ? "#0E1014" : "#F3F4F0";
    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
  }

  function initTheme() {
    setTheme(getTheme());
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      const next = getTheme() === "dark" ? "light" : "dark";
      setTheme(next);
      showToast(next === "dark" ? "Dark theme enabled" : "Light theme enabled");
    });
  }

  /* ========================================================================
     2. Render Dynamic Portfolio Content
     ======================================================================== */
  function renderContent() {
    const { profile, projects, systems, notes, roadmap, earlierWork, stack } = data;

    document.getElementById("hero-name").textContent = profile.name;
    document.getElementById("hero-tagline").textContent = profile.tagline;
    document.getElementById("hero-status-text").textContent = profile.status;
    document.getElementById("hero-github-link").href = profile.github;
    document.getElementById("rail-domain").textContent = profile.domain;
    document.getElementById("rail-location").textContent = profile.location;
    document.getElementById("about-copy").textContent = profile.about;

    const emailLink = document.getElementById("contact-email-link");
    emailLink.textContent = profile.email;
    emailLink.href = `mailto:${profile.email}`;

    document.getElementById("footer-year").textContent = new Date().getFullYear();

    // Alternating Selected Work Spreads
    const workList = document.getElementById("work-list");
    workList.innerHTML = projects
      .map((item) => {
        const mod = item.layout === "reverse"
          ? "work-spread--reverse"
          : item.layout === "compact"
          ? "work-spread--compact"
          : "";
        return `
          <article class="work-spread ${mod} reveal" data-project-id="${escapeHTML(item.id)}">
            <div class="work-media" data-open-case="${escapeHTML(item.id)}" role="button" tabindex="0" aria-label="Inspect ${escapeHTML(item.title)} case study">
              ${renderPreview(item)}
            </div>
            <div class="work-content">
              <div>
                <p class="work-kind">${escapeHTML(item.kind)}</p>
                <h3 class="work-title">${escapeHTML(item.title)}</h3>
                <p class="work-subtitle">${escapeHTML(item.subtitle)}</p>
                <p class="work-desc">${escapeHTML(item.description)}</p>
                <div class="tag-row">
                  ${item.stack.map((tech) => `<span class="tag">${escapeHTML(tech)}</span>`).join("")}
                </div>
              </div>
              <div class="work-actions">
                <button type="button" class="btn btn--ink" data-open-case="${escapeHTML(item.id)}">
                  <span>Case Study</span>
                </button>
                <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" class="text-link">
                  <span>${escapeHTML(item.primaryLabel || "Live")}</span>
                  ${ARROW_SVG}
                </a>
                ${item.repo && item.repo !== item.url ? `<a href="${escapeHTML(item.repo)}" target="_blank" rel="noopener noreferrer" class="text-link"><span>Source</span>${ARROW_SVG}</a>` : ""}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Expandable Systems & Automation Ledger
    const systemsList = document.getElementById("systems-list");
    systemsList.innerHTML = systems
      .map((repo, idx) => {
        const openClass = idx === 0 ? "is-open" : "";
        const expanded = idx === 0 ? "true" : "false";
        const nodesHTML = repo.nodes
          .map(
            (n, i) => `
              ${i > 0 ? '<span class="topo-arrow" aria-hidden="true">&rarr;</span>' : ""}
              <div class="topo-node">
                <strong>${escapeHTML(n.label)}</strong>
                <span>${escapeHTML(n.role)}</span>
              </div>
            `
          )
          .join("");

        return `
          <div class="system-entry ${openClass}" data-system-id="${escapeHTML(repo.id)}">
            <button type="button" class="system-trigger" aria-expanded="${expanded}" aria-controls="sys-panel-${escapeHTML(repo.id)}">
              <div class="system-head">
                <span class="system-name">${escapeHTML(repo.name)}</span>
                <span class="system-kind">${escapeHTML(repo.kind)}</span>
              </div>
              <p class="system-desc">${escapeHTML(repo.description)}</p>
              <span class="system-controls">
                <span>Architecture</span>
                ${CHEVRON_SVG}
              </span>
            </button>
            <div class="system-panel" id="sys-panel-${escapeHTML(repo.id)}">
              <div class="system-panel__inner">
                <div class="system-detail">
                  <div class="topo-flow" aria-label="Architecture pipeline">${nodesHTML}</div>
                  <div class="system-bottom">
                    <ul class="system-bullets">
                      ${repo.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("")}
                    </ul>
                    <a href="${escapeHTML(repo.url)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">
                      <span>View on GitHub</span>
                      ${ARROW_SVG}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    // Engineering Notes
    const notesGrid = document.getElementById("notes-grid");
    if (notesGrid && Array.isArray(notes)) {
      notesGrid.innerHTML = notes
        .map(
          (note) => `
            <article class="note-card">
              <span class="note-tag">${escapeHTML(note.tag)}</span>
              <h3 class="note-title">${escapeHTML(note.title)}</h3>
              <p class="note-body">${escapeHTML(note.body)}</p>
              <a href="${escapeHTML(note.refUrl)}" target="_blank" rel="noopener noreferrer" class="text-link note-link">
                <span>${escapeHTML(note.refLabel)}</span>
                ${ARROW_SVG}
              </a>
            </article>
          `
        )
        .join("");
    }

    // Roadmap / Next on the Bench
    const roadmapList = document.getElementById("roadmap-list");
    if (roadmapList && Array.isArray(roadmap)) {
      roadmapList.innerHTML = roadmap
        .map(
          (item) => `
            <div class="roadmap-item">
              <span class="roadmap-badge">${escapeHTML(item.status)}</span>
              <div>
                <strong>${escapeHTML(item.title)}</strong>
                <p>${escapeHTML(item.desc)}</p>
              </div>
            </div>
          `
        )
        .join("");
    }

    // Compact Earlier Web & Client Work
    const earlierList = document.getElementById("earlier-list");
    if (earlierList && Array.isArray(earlierWork)) {
      earlierList.innerHTML = earlierWork
        .map(
          (item) => `
            <div class="earlier-row">
              <div class="earlier-meta">
                <strong>${escapeHTML(item.title)}</strong>
                <span>${escapeHTML(item.kind)}</span>
              </div>
              <p class="earlier-desc">${escapeHTML(item.summary)}</p>
              <div class="earlier-links">
                <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" class="text-link"><span>Live</span>${ARROW_SVG}</a>
                ${item.repo ? `<a href="${escapeHTML(item.repo)}" target="_blank" rel="noopener noreferrer" class="text-link"><span>Source</span>${ARROW_SVG}</a>` : ""}
              </div>
            </div>
          `
        )
        .join("");
    }

    // Discipline Stack Matrix
    const stackGrid = document.getElementById("stack-grid");
    stackGrid.innerHTML = stack
      .map(
        (group) => `
          <div class="stack-row">
            <div class="stack-row__head">
              <h3 class="stack-row__title">${escapeHTML(group.category)}</h3>
              <span class="stack-row__note">${escapeHTML(group.note)}</span>
            </div>
            <div class="tag-row">
              ${group.items.map((tech) => `<span class="tag">${escapeHTML(tech)}</span>`).join("")}
            </div>
          </div>
        `
      )
      .join("");

    // Contact Links
    const socialRow = document.getElementById("social-row");
    socialRow.innerHTML = [
      { label: "GitHub", href: profile.github, external: true },
      { label: "LinkedIn", href: profile.linkedin, external: true },
      { label: "Open mail client", href: `mailto:${profile.email}`, external: false },
    ]
      .map((s) => {
        const attrs = s.external ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${escapeHTML(s.href)}" ${attrs} class="contact-link"><span>${escapeHTML(s.label)}</span>${ARROW_SVG}</a>`;
      })
      .join("");
  }

  /* ========================================================================
     3. Interactive Hero Stage Deck
     ======================================================================== */
  function initHeroStage() {
    const previewEl = document.getElementById("hero-stage-preview");
    const titleEl = document.getElementById("hero-stage-title");
    const subEl = document.getElementById("hero-stage-subtitle");
    const inspectBtn = document.getElementById("hero-stage-inspect");
    const tabsEl = document.getElementById("hero-stage-tabs");
    if (!previewEl || !tabsEl) return;

    let activeIdx = 0;

    function select(idx) {
      activeIdx = idx;
      const project = data.projects[idx];
      previewEl.innerHTML = renderPreview(project);
      titleEl.textContent = project.title;
      subEl.textContent = project.subtitle;
      inspectBtn.dataset.openCase = project.id;
      tabsEl.querySelectorAll(".stage-tab").forEach((btn, i) => {
        const selected = i === idx;
        btn.classList.toggle("is-active", selected);
        btn.setAttribute("aria-selected", String(selected));
      });
    }

    tabsEl.innerHTML = data.projects
      .map(
        (p, i) => `
          <button type="button" class="stage-tab ${i === 0 ? "is-active" : ""}" role="tab" aria-selected="${i === 0}" data-stage-idx="${i}">
            <span class="stage-tab__title">${escapeHTML(p.title)}</span>
            <span class="stage-tab__kind">${escapeHTML(p.kind)}</span>
          </button>
        `
      )
      .join("");

    tabsEl.addEventListener("click", (event) => {
      const btn = event.target.closest(".stage-tab");
      if (!btn) return;
      select(Number(btn.dataset.stageIdx));
    });

    select(0);
  }

  /* ========================================================================
     4. Expandable Systems Accordion
     ======================================================================== */
  function initSystemsAccordion() {
    const list = document.getElementById("systems-list");
    if (!list) return;
    list.addEventListener("click", (event) => {
      const trigger = event.target.closest(".system-trigger");
      if (!trigger) return;
      const entry = trigger.closest(".system-entry");
      const open = entry.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(open));
    });
  }

  /* ========================================================================
     5. Case-Study Slide-Over Drawer (with Focus Trap & Arrow Nav)
     ======================================================================== */
  let openCaseIndex = -1;
  let caseLastFocus = null;

  function openCaseStudy(projectId) {
    const idx = data.projects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    const backdrop = document.getElementById("drawer-backdrop");
    const body = document.getElementById("drawer-body");
    const kind = document.getElementById("drawer-kind");
    if (!backdrop || !body) return;

    if (!backdrop.classList.contains("is-open")) {
      caseLastFocus = document.activeElement;
    }

    openCaseIndex = idx;
    const project = data.projects[idx];
    kind.textContent = project.kind;

    body.innerHTML = `
      <div>
        <h2 class="drawer-title" id="drawer-title">${escapeHTML(project.title)}</h2>
        <p class="drawer-host">${escapeHTML(project.host)}</p>
      </div>
      <div class="drawer-preview">${renderPreview(project)}</div>
      <p class="drawer-summary">${escapeHTML(project.summary)}</p>
      <div>
        <h3 class="drawer-section-label">Key Engineering Details</h3>
        <ul class="drawer-list">
          ${project.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("")}
        </ul>
      </div>
      <div>
        <h3 class="drawer-section-label">Stack</h3>
        <div class="tag-row" style="margin-top:0">
          ${project.stack.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}
        </div>
      </div>
      <div class="drawer-cta">
        <a href="${escapeHTML(project.url)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
          <span>${escapeHTML(project.primaryLabel || "Open Project")}</span>
          ${ARROW_SVG}
        </a>
        ${project.repo && project.repo !== project.url
          ? `<a href="${escapeHTML(project.repo)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary"><span>View Source</span>${ARROW_SVG}</a>`
          : `<a href="${escapeHTML(data.profile.github)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary"><span>Browse GitHub</span>${ARROW_SVG}</a>`}
      </div>
    `;

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("overlay-open");
    requestAnimationFrame(() => document.getElementById("drawer-close")?.focus());
  }

  function closeCaseStudy() {
    const backdrop = document.getElementById("drawer-backdrop");
    if (!backdrop || !backdrop.classList.contains("is-open")) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("overlay-open");
    openCaseIndex = -1;
    if (caseLastFocus && typeof caseLastFocus.focus === "function") {
      caseLastFocus.focus();
    }
  }

  function initCaseDrawer() {
    const backdrop = document.getElementById("drawer-backdrop");
    const drawer = document.getElementById("case-drawer");
    if (!backdrop || !drawer) return;

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-case]");
      if (trigger) {
        openCaseStudy(trigger.dataset.openCase);
      }
    });

    document.addEventListener("keydown", (event) => {
      const trigger = event.target.closest && event.target.closest(".work-media[data-open-case]");
      if (trigger && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        openCaseStudy(trigger.dataset.openCase);
      }
    });

    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeCaseStudy();
    });

    document.getElementById("drawer-close")?.addEventListener("click", closeCaseStudy);
    document.getElementById("drawer-prev")?.addEventListener("click", () => {
      if (openCaseIndex < 0) return;
      const next = (openCaseIndex - 1 + data.projects.length) % data.projects.length;
      openCaseStudy(data.projects[next].id);
    });
    document.getElementById("drawer-next")?.addEventListener("click", () => {
      if (openCaseIndex < 0) return;
      const next = (openCaseIndex + 1) % data.projects.length;
      openCaseStudy(data.projects[next].id);
    });

    document.addEventListener("keydown", (event) => {
      if (!backdrop.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeCaseStudy();
      } else if (event.key === "ArrowLeft") {
        const next = (openCaseIndex - 1 + data.projects.length) % data.projects.length;
        openCaseStudy(data.projects[next].id);
      } else if (event.key === "ArrowRight") {
        const next = (openCaseIndex + 1) % data.projects.length;
        openCaseStudy(data.projects[next].id);
      } else {
        trapFocus(drawer, event);
      }
    });
  }

  /* ========================================================================
     6. Mobile Navigation Toggle
     ======================================================================== */
  function initMobileNav() {
    const toggle = document.getElementById("mobile-nav-toggle");
    const nav = document.getElementById("mobile-nav");
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      nav.hidden = !open;
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });
  }

  /* ========================================================================
     7. Scroll Progress, Reveals & Active Nav Highlight
     ======================================================================== */
  function initScroll() {
    const bar = document.getElementById("scroll-progress");
    const updateProgress = () => {
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
      );
      reveals.forEach((el) => obs.observe(el));

      const navLinks = document.querySelectorAll(".nav-link");
      const sections = document.querySelectorAll("section[id]");
      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.nav === id);
            });
          });
        },
        { rootMargin: "-30% 0px -58% 0px" }
      );
      sections.forEach((s) => navObs.observe(s));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ========================================================================
     8. Toast & Clipboard
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    const text = document.getElementById("toast-message");
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const label = document.getElementById("copy-email-label");
    if (!btn || !label) return;
    let resetTimer = null;

    btn.addEventListener("click", async () => {
      try {
        await copyText(data.profile.email);
        btn.classList.add("is-copied");
        label.textContent = "Copied";
        showToast(`Copied ${data.profile.email}`);
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.classList.remove("is-copied");
          label.textContent = "Copy";
        }, 2000);
      } catch {
        showToast("Copy unavailable — click the email address directly");
      }
    });
  }

  /* ========================================================================
     9. Live Local Clock (Asia/Kathmandu)
     ======================================================================== */
  function initClock() {
    const el = document.getElementById("local-clock");
    if (!el) return;
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: data.profile.timezone || "Asia/Kathmandu",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => {
      el.textContent = `${fmt.format(new Date())} NPT`;
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ========================================================================
     10. Command Palette (Ctrl+K / Cmd+K) with Focus Trap
     ======================================================================== */
  function initCommandPalette() {
    const trigger = document.getElementById("cmd-trigger");
    const hint = document.getElementById("cmd-shortcut-hint");
    const backdrop = document.getElementById("cmd-backdrop");
    const dialog = backdrop?.querySelector(".cmd-dialog");
    const input = document.getElementById("cmd-input");
    const resultsEl = document.getElementById("cmd-results");
    if (!trigger || !backdrop || !dialog || !input || !resultsEl) return;

    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
    if (hint) hint.textContent = isMac ? "⌘K" : "Ctrl K";

    const buildActions = () => [
      ...data.projects.map((p) => ({
        group: "Case Studies",
        title: `Inspect ${p.title}`,
        meta: p.kind,
        keywords: `${p.title} ${p.stack.join(" ")} case study details`,
        run: () => openCaseStudy(p.id),
      })),
      ...data.projects.map((p) => ({
        group: "Live Demos",
        title: p.title,
        meta: `${p.host} ↗`,
        keywords: `${p.title} ${p.host} demo live open`,
        run: () => window.open(p.url, "_blank", "noopener,noreferrer"),
      })),
      ...data.systems.map((s) => ({
        group: "Systems & CLI",
        title: s.name,
        meta: "GitHub ↗",
        keywords: `${s.name} ${s.stack.join(" ")} github repo`,
        run: () => window.open(s.url, "_blank", "noopener,noreferrer"),
      })),
      {
        group: "Actions",
        title: getTheme() === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
        meta: "Theme",
        keywords: "theme dark light mode toggle appearance",
        run: () => {
          const next = getTheme() === "dark" ? "light" : "dark";
          setTheme(next);
          showToast(next === "dark" ? "Dark theme enabled" : "Light theme enabled");
        },
      },
      {
        group: "Actions",
        title: "Copy email address",
        meta: data.profile.email,
        keywords: "copy email mail contact",
        run: async () => {
          await copyText(data.profile.email);
          showToast(`Copied ${data.profile.email}`);
        },
      },
      {
        group: "Actions",
        title: "Open GitHub Profile",
        meta: "kapil2618 ↗",
        keywords: "github code profile",
        run: () => window.open(data.profile.github, "_blank", "noopener,noreferrer"),
      },
      {
        group: "Actions",
        title: "Open LinkedIn Profile",
        meta: "LinkedIn ↗",
        keywords: "linkedin social",
        run: () => window.open(data.profile.linkedin, "_blank", "noopener,noreferrer"),
      },
      {
        group: "Jump To",
        title: "Featured Systems",
        meta: "#work",
        keywords: "work projects systems linux",
        run: () => document.getElementById("work")?.scrollIntoView(),
      },
      {
        group: "Jump To",
        title: "Architecture & Pipelines",
        meta: "#architecture",
        keywords: "systems docker infra architecture pipeline",
        run: () => document.getElementById("architecture")?.scrollIntoView(),
      },
      {
        group: "Jump To",
        title: "Engineering Notes & Roadmap",
        meta: "#notes",
        keywords: "notes postmortem roadmap open source",
        run: () => document.getElementById("notes")?.scrollIntoView(),
      },
      {
        group: "Jump To",
        title: "About & Stack",
        meta: "#about",
        keywords: "about bio stack skills",
        run: () => document.getElementById("about")?.scrollIntoView(),
      },
      {
        group: "Jump To",
        title: "Contact",
        meta: "#contact",
        keywords: "contact email",
        run: () => document.getElementById("contact")?.scrollIntoView(),
      },
    ];

    let allActions = [];
    let filtered = [];
    let activeIdx = 0;
    let lastFocus = null;

    function render() {
      if (!filtered.length) {
        resultsEl.innerHTML = '<div class="cmd-empty">No matching commands found.</div>';
        return;
      }
      let html = "";
      let group = "";
      filtered.forEach((item, i) => {
        if (item.group !== group) {
          group = item.group;
          html += `<div class="cmd-group-label">${escapeHTML(group)}</div>`;
        }
        html += `
          <button type="button" class="cmd-item ${i === activeIdx ? "is-selected" : ""}" role="option" aria-selected="${i === activeIdx}" data-idx="${i}">
            <span class="cmd-item__title">${escapeHTML(item.title)}</span>
            <span class="cmd-item__meta">${escapeHTML(item.meta)}</span>
          </button>
        `;
      });
      resultsEl.innerHTML = html;
      resultsEl.querySelector(".cmd-item.is-selected")?.scrollIntoView({ block: "nearest" });
    }

    function open() {
      closeCaseStudy();
      lastFocus = document.activeElement;
      allActions = buildActions();
      filtered = [...allActions];
      activeIdx = 0;
      input.value = "";
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.classList.add("overlay-open");
      render();
      requestAnimationFrame(() => input.focus());
    }

    function close() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.classList.remove("overlay-open");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    function runActive() {
      const target = filtered[activeIdx];
      if (!target) return;
      close();
      target.run();
    }

    trigger.addEventListener("click", open);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      filtered = q
        ? allActions.filter(
            (a) =>
              a.title.toLowerCase().includes(q) ||
              a.meta.toLowerCase().includes(q) ||
              a.keywords.toLowerCase().includes(q)
          )
        : [...allActions];
      activeIdx = 0;
      render();
    });

    resultsEl.addEventListener("mousemove", (e) => {
      const btn = e.target.closest(".cmd-item");
      if (!btn) return;
      const idx = Number(btn.dataset.idx);
      if (idx !== activeIdx) {
        activeIdx = idx;
        render();
      }
    });

    resultsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".cmd-item");
      if (!btn) return;
      activeIdx = Number(btn.dataset.idx);
      runActive();
    });

    document.addEventListener("keydown", (event) => {
      const isOpen = backdrop.classList.contains("is-open");
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        isOpen ? close() : open();
        return;
      }
      if (!isOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx + 1) % filtered.length;
          render();
        }
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
          render();
        }
      } else if (event.key === "Enter") {
        event.preventDefault();
        runActive();
      } else {
        trapFocus(dialog, event);
      }
    });
  }

  /* Initialize */
  initTheme();
  renderContent();
  initHeroStage();
  initSystemsAccordion();
  initCaseDrawer();
  initMobileNav();
  initScroll();
  initCopyEmail();
  initClock();
  initCommandPalette();
})();
