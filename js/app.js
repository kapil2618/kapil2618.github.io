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

    document.getElementById("hero-name").textContent = profile.name;
    document.getElementById("hero-status-text").textContent = profile.status;
    document.getElementById("hero-tagline").textContent = profile.tagline;
    document.getElementById("hero-github-link").href = profile.github;
    document.getElementById("about-copy").textContent = profile.about;

    const emailLink = document.getElementById("contact-email-link");
    emailLink.textContent = profile.email;
    emailLink.href = `mailto:${profile.email}`;

    document.getElementById("footer-year").textContent = new Date().getFullYear();

    // Featured Web Builds
    const projectsGrid = document.getElementById("projects-grid");
    projectsGrid.innerHTML = projects
      .map(
        (item) => `
          <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" class="project-card">
            <div class="project-card__inner">
              <div>
                <div class="project-card__top">
                  <span class="project-card__index">${escapeHTML(item.index)}</span>
                  <span class="project-card__arrow" aria-hidden="true">${ARROW_SVG}</span>
                </div>
                <h3 class="project-card__title">${escapeHTML(item.title)}</h3>
                <span class="project-card__host">${escapeHTML(item.host)}</span>
                <p class="project-card__desc">${escapeHTML(item.description)}</p>
              </div>
              <div class="tag-list">
                ${item.stack.map((tech) => `<span class="tag">${escapeHTML(tech)}</span>`).join("")}
              </div>
            </div>
          </a>
        `
      )
      .join("");

    // Systems & CLI
    const systemsList = document.getElementById("systems-list");
    systemsList.innerHTML = systems
      .map(
        (repo) => `
          <a href="${escapeHTML(repo.url)}" target="_blank" rel="noopener noreferrer" class="system-row">
            <div class="system-row__name-wrap">
              <span class="system-row__dot" aria-hidden="true"></span>
              <span class="system-row__name">${escapeHTML(repo.name)}</span>
            </div>
            <div class="system-row__body">
              <p class="system-row__desc">${escapeHTML(repo.description)}</p>
              <div class="tag-list">
                ${repo.stack.map((tech) => `<span class="tag">${escapeHTML(tech)}</span>`).join("")}
              </div>
            </div>
            <span class="system-row__link">
              <span>Source</span>
              ${ARROW_SVG}
            </span>
          </a>
        `
      )
      .join("");

    // Categorized Tech Stack
    const stackGrid = document.getElementById("stack-grid");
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

    // Contact Social Links
    const socialRow = document.getElementById("social-row");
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

  /* 2. Cursor-Tracked Specular Border Spotlight */
  function initSpotlight() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    let rafId = null;
    let lastEvent = null;

    const updateCards = () => {
      rafId = null;
      if (!lastEvent) return;

      const cards = grid.querySelectorAll(".project-card");
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = lastEvent.clientX - rect.left;
        const y = lastEvent.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      });
    };

    grid.addEventListener("pointerenter", () => {
      grid.classList.add("is-pointer-active");
    });

    grid.addEventListener("pointermove", (event) => {
      lastEvent = event;
      if (!rafId) {
        rafId = requestAnimationFrame(updateCards);
      }
    });

    grid.addEventListener("pointerleave", () => {
      grid.classList.remove("is-pointer-active");
    });
  }

  /* 3. Scroll Reveals & Active Nav Tracking */
  function initScrollObservers() {
    const revealEls = document.querySelectorAll(".scroll-reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );

      revealEls.forEach((el) => revealObserver.observe(el));

      // Active navigation indicator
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
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* 4. Toast + Tactile Copy-to-Clipboard */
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

    // Fallback for file:// or non-secure contexts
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
        showToast("Unable to copy — click the email link directly");
      }
    });
  }

  /* 5. Live Local Clock (Butwal, Nepal — Asia/Kathmandu) */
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

  /* 6. Command Palette (Cmd+K / Ctrl+K) */
  function initCommandPalette() {
    const trigger = document.getElementById("cmd-trigger");
    const shortcutHint = document.getElementById("cmd-shortcut-hint");
    const backdrop = document.getElementById("cmd-backdrop");
    const input = document.getElementById("cmd-input");
    const resultsEl = document.getElementById("cmd-results");

    if (!trigger || !backdrop || !input || !resultsEl) return;

    // Platform-aware shortcut badge
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
    if (shortcutHint) {
      shortcutHint.textContent = isMac ? "⌘K" : "Ctrl K";
    }

    const actions = [
      ...data.projects.map((p) => ({
        group: "Live Demos",
        title: p.title,
        meta: p.host,
        keywords: `${p.title} ${p.stack.join(" ")} demo live`,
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
        title: "Jump to Featured Builds",
        meta: "#projects",
        keywords: "projects work web",
        run: () => document.getElementById("projects")?.scrollIntoView(),
      },
      {
        group: "Navigation",
        title: "Jump to Systems & CLI",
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
    let lastFocused = null;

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
      lastFocused = document.activeElement;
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
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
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

  /* Initialize Everything */
  renderPortfolio();
  initSpotlight();
  initScrollObservers();
  initCopyEmail();
  initClock();
  initCommandPalette();
})();