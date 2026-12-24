(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ARROW_SVG = `
    <svg class="icon icon--arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5m0 0H5.75m5.75 0v5.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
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

  /* 1. Render Content from data.js */
  function renderPortfolio() {
    const { profile, projects, systems, stack } = data;

    const nameEl = document.getElementById("hero-name");
    const eyebrowEl = document.getElementById("hero-eyebrow");
    const taglineEl = document.getElementById("hero-tagline");
    const githubEl = document.getElementById("hero-github-link");
    const linkedinEl = document.getElementById("hero-linkedin-link");
    const aboutEl = document.getElementById("about-copy");
    const emailLink = document.getElementById("contact-email-link");
    const yearEl = document.getElementById("footer-year");

    if (nameEl) nameEl.textContent = profile.name;
    if (eyebrowEl) eyebrowEl.textContent = profile.eyebrow;
    if (taglineEl) taglineEl.textContent = profile.tagline;
    if (githubEl) githubEl.href = profile.github;
    if (linkedinEl) linkedinEl.href = profile.linkedin;
    if (aboutEl) aboutEl.textContent = profile.about;
    if (emailLink) {
      emailLink.textContent = profile.email;
      emailLink.href = `mailto:${profile.email}`;
    }
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // 01 — Selected Work
    const projectsGrid = document.getElementById("projects-grid");
    if (projectsGrid) {
      projectsGrid.innerHTML = projects
        .map((item) => {
          const repoLink = item.repo
            ? `<a href="${escapeHTML(item.repo)}" target="_blank" rel="noopener noreferrer" class="work-link"><span>Source</span>${ARROW_SVG}</a>`
            : "";

          return `
            <article class="work-row">
              <div class="work-row__rail">
                <span class="work-row__index">${escapeHTML(item.index)}</span>
                <span class="work-row__type">${escapeHTML(item.type)}</span>
              </div>
              <div class="work-row__content">
                <div class="work-row__head">
                  <h3 class="work-row__title">
                    <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.title)}</a>
                  </h3>
                  <div class="work-row__links">
                    <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" class="work-link work-link--primary">
                      <span>Live</span>${ARROW_SVG}
                    </a>
                    ${repoLink}
                  </div>
                </div>
                <p class="work-row__desc">${escapeHTML(item.description)}</p>
                <p class="work-row__highlight">${escapeHTML(item.highlight)}</p>
                <div class="tag-list">
                  ${item.stack.map((tech) => `<span class="tag">${escapeHTML(tech)}</span>`).join("")}
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // 02 — Systems & Infrastructure
    const systemsList = document.getElementById("systems-list");
    if (systemsList) {
      systemsList.innerHTML = systems
        .map(
          (repo) => `
            <a href="${escapeHTML(repo.url)}" target="_blank" rel="noopener noreferrer" class="system-row">
              <span class="system-row__name">${escapeHTML(repo.name)}</span>
              <div class="system-row__body">
                <p class="system-row__desc">${escapeHTML(repo.description)}</p>
                <div class="tag-list">
                  ${repo.stack.map((tech) => `<span class="tag">${escapeHTML(tech)}</span>`).join("")}
                </div>
              </div>
              <span class="system-row__link">
                <span>GitHub</span>
                ${ARROW_SVG}
              </span>
            </a>
          `
        )
        .join("");
    }

    // 03 — Categorized Tech Stack
    const stackGrid = document.getElementById("stack-grid");
    if (stackGrid) {
      stackGrid.innerHTML = stack
        .map(
          (group) => `
            <div class="stack-group">
              <h3 class="stack-group__label">${escapeHTML(group.category)}</h3>
              <div class="tag-list">
                ${group.items.map((tech) => `<span class="tag">${escapeHTML(tech)}</span>`).join("")}
              </div>
            </div>
          `
        )
        .join("");
    }

    // 04 — Contact Social Links
    const socialRow = document.getElementById("social-row");
    if (socialRow) {
      const socials = [
        { label: "GitHub", href: profile.github, external: true },
        { label: "LinkedIn", href: profile.linkedin, external: true },
        { label: "Email", href: `mailto:${profile.email}`, external: false },
      ];

      socialRow.innerHTML = socials
        .map((s) => {
          const attrs = s.external ? 'target="_blank" rel="noopener noreferrer"' : "";
          return `
            <a href="${escapeHTML(s.href)}" ${attrs} class="social-link">
              <span>${escapeHTML(s.label)}</span>
              ${ARROW_SVG}
            </a>
          `;
        })
        .join("");
    }
  }

  /* 2. Active Nav Tracking */
  function initNavObserver() {
    if (!("IntersectionObserver" in window)) return;

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.nav === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* 3. Toast + Copy-to-Clipboard */
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toast");
    const toastMsg = document.getElementById("toast-message");
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.add("is-visible");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const label = document.getElementById("copy-email-label");
    const heroBtn = document.getElementById("hero-copy-email");
    let resetTimer = null;

    async function handleCopy(updatePill) {
      try {
        await copyText(data.profile.email);
        showToast(`Copied ${data.profile.email}`);
        if (updatePill && btn && label) {
          btn.classList.add("is-copied");
          label.textContent = "Copied";
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            btn.classList.remove("is-copied");
            label.textContent = "Copy";
          }, 2000);
        }
      } catch {
        showToast("Unable to copy — click the email link directly");
      }
    }

    if (btn) btn.addEventListener("click", () => handleCopy(true));
    if (heroBtn) heroBtn.addEventListener("click", () => handleCopy(false));
  }

  /* 4. Live Local Clock (Butwal, Nepal — Asia/Kathmandu) */
  function initClock() {
    const clockEl = document.getElementById("local-clock");
    if (!clockEl) return;

    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kathmandu",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const tick = () => {
      clockEl.textContent = `${formatter.format(new Date())} NPT`;
    };

    tick();
    setInterval(tick, 1000);
  }

  /* 5. Command Palette (Cmd+K / Ctrl+K) */
  function initCommandPalette() {
    const trigger = document.getElementById("cmd-trigger");
    const shortcutHint = document.getElementById("cmd-shortcut-hint");
    const backdrop = document.getElementById("cmd-backdrop");
    const input = document.getElementById("cmd-input");
    const resultsEl = document.getElementById("cmd-results");

    if (!trigger || !backdrop || !input || !resultsEl) return;

    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
    if (shortcutHint) {
      shortcutHint.textContent = isMac ? "⌘K" : "Ctrl K";
    }

    const actions = [
      ...data.projects.map((p) => ({
        group: "Selected Work (Live)",
        title: p.title,
        meta: p.host,
        keywords: `${p.title} ${p.type} ${p.stack.join(" ")} demo live`,
        run: () => window.open(p.url, "_blank", "noopener,noreferrer"),
      })),
      ...data.projects
        .filter((p) => p.repo)
        .map((p) => ({
          group: "Source Code",
          title: `${p.title} (GitHub)`,
          meta: "GitHub ↗",
          keywords: `${p.title} source repo github code`,
          run: () => window.open(p.repo, "_blank", "noopener,noreferrer"),
        })),
      ...data.systems.map((s) => ({
        group: "Systems & Infrastructure",
        title: s.name,
        meta: "GitHub ↗",
        keywords: `${s.name} ${s.stack.join(" ")} github repo infra`,
        run: () => window.open(s.url, "_blank", "noopener,noreferrer"),
      })),
      {
        group: "Quick Actions",
        title: "Copy email address",
        meta: data.profile.email,
        keywords: "copy email mail contact",
        run: async () => {
          await copyText(data.profile.email);
          showToast(`Copied ${data.profile.email}`);
        },
      },
      {
        group: "Quick Actions",
        title: "Open GitHub Profile",
        meta: "kapil2618 ↗",
        keywords: "github code profile",
        run: () => window.open(data.profile.github, "_blank", "noopener,noreferrer"),
      },
      {
        group: "Quick Actions",
        title: "Open LinkedIn Profile",
        meta: "LinkedIn ↗",
        keywords: "linkedin social profile",
        run: () => window.open(data.profile.linkedin, "_blank", "noopener,noreferrer"),
      },
      {
        group: "Navigation",
        title: "Jump to Selected Work",
        meta: "#projects",
        keywords: "projects work web",
        run: () => document.getElementById("projects")?.scrollIntoView(),
      },
      {
        group: "Navigation",
        title: "Jump to Systems & Infrastructure",
        meta: "#systems",
        keywords: "systems infra docker cli",
        run: () => document.getElementById("systems")?.scrollIntoView(),
      },
      {
        group: "Navigation",
        title: "Jump to About & Stack",
        meta: "#about",
        keywords: "about bio stack skills",
        run: () => document.getElementById("about")?.scrollIntoView(),
      },
      {
        group: "Navigation",
        title: "Jump to Contact",
        meta: "#contact",
        keywords: "contact email footer",
        run: () => document.getElementById("contact")?.scrollIntoView(),
      },
    ];

    let filtered = [...actions];
    let activeIndex = 0;

    function renderResults() {
      if (!filtered.length) {
        resultsEl.innerHTML = `<div class="cmd-empty">No matching commands found.</div>`;
        return;
      }

      let html = "";
      let currentGroup = "";

      filtered.forEach((item, idx) => {
        if (item.group !== currentGroup) {
          currentGroup = item.group;
          html += `<div class="cmd-group-label">${escapeHTML(currentGroup)}</div>`;
        }

        const selectedClass = idx === activeIndex ? "is-selected" : "";
        html += `
          <button type="button" class="cmd-item ${selectedClass}" role="option" aria-selected="${idx === activeIndex}" data-index="${idx}">
            <span class="cmd-item__title">${escapeHTML(item.title)}</span>
            <span class="cmd-item__meta">${escapeHTML(item.meta)}</span>
          </button>
        `;
      });

      resultsEl.innerHTML = html;

      const selectedEl = resultsEl.querySelector(".cmd-item.is-selected");
      if (selectedEl) {
        selectedEl.scrollIntoView({ block: "nearest" });
      }
    }

    function openPalette() {
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      input.value = "";
      filtered = [...actions];
      activeIndex = 0;
      renderResults();
      requestAnimationFrame(() => input.focus());
    }

    function closePalette() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      trigger.focus();
    }

    function executeActive() {
      const target = filtered[activeIndex];
      if (!target) return;
      closePalette();
      target.run();
    }

    trigger.addEventListener("click", openPalette);

    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closePalette();
    });

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      filtered = q
        ? actions.filter(
            (a) =>
              a.title.toLowerCase().includes(q) ||
              a.meta.toLowerCase().includes(q) ||
              a.keywords.toLowerCase().includes(q)
          )
        : [...actions];
      activeIndex = 0;
      renderResults();
    });

    resultsEl.addEventListener("mousemove", (event) => {
      const itemEl = event.target.closest(".cmd-item");
      if (!itemEl) return;
      const idx = Number(itemEl.dataset.index);
      if (idx !== activeIndex) {
        activeIndex = idx;
        renderResults();
      }
    });

    resultsEl.addEventListener("click", (event) => {
      const itemEl = event.target.closest(".cmd-item");
      if (!itemEl) return;
      activeIndex = Number(itemEl.dataset.index);
      executeActive();
    });

    document.addEventListener("keydown", (event) => {
      const isOpen = backdrop.classList.contains("is-open");

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        isOpen ? closePalette() : openPalette();
        return;
      }

      if (!isOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closePalette();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        if (filtered.length) {
          activeIndex = (activeIndex + 1) % filtered.length;
          renderResults();
        }
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (filtered.length) {
          activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
          renderResults();
        }
      } else if (event.key === "Enter") {
        event.preventDefault();
        executeActive();
      }
    });
  }

  /* Initialize */
  renderPortfolio();
  initNavObserver();
  initCopyEmail();
  initClock();
  initCommandPalette();
})();
