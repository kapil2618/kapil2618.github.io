window.PORTFOLIO_DATA = {
  profile: {
    name: "Kapil Paudel",
    role: "Full-Stack & Infrastructure Engineer",
    domain: "kapilpaudel.is-a.dev",
    location: "Butwal, Nepal",
    timezone: "Asia/Kathmandu",
    tzLabel: "UTC+5:45",
    status: "Open to select engineering work",
    tagline:
      "I build practical web applications, automation pipelines, and self-hosted Linux infrastructure—from zero-dependency audit engines to hardened Dockerized stacks.",
    about:
      "BSc CSIT student in Nepal focused on shipping reliable web applications, workflow automation, and self-hosted Linux infrastructure. Equally comfortable writing TypeScript interfaces, debugging CSV parsers, and hardening Dockerized PostgreSQL servers over SSH.",
    email: "kapilpaudel2618@gmail.com",
    github: "https://github.com/kapil2618",
    linkedin: "https://www.linkedin.com/in/kapil-paudel-1a6a15446/",
  },

  projects: [
    {
      id: "netback",
      title: "NetBack",
      subtitle: "Client-Side Supplier Rebate Audit Engine",
      kind: "FinOps Engine",
      host: "netback.kapilpaudel2618.workers.dev",
      url: "https://netback.kapilpaudel2618.workers.dev/",
      repo: "https://github.com/kapil2618/netback",
      description:
        "Zero-dependency, client-side supplier rebate audit engine and retroactive tier-cliff analyzer built for wholesale controllers to reconcile ERP exports against vendor payout statements.",
      summary:
        "Processes sensitive ERP exports entirely in the browser with no external runtime dependencies. Built with integer-cent accounting arithmetic, a defensive CSV parser for messy vendor exports, and an 11-case Node.js test suite.",
      highlights: [
        "Integer-cent accounting math to avoid floating-point drift",
        "Defensive ERP CSV parser handling real-world export quirks",
        "Retroactive tier-cliff rebate analysis directly in the browser",
        "11-case Node.js test suite backing reconciliation rules",
      ],
      stack: ["JavaScript", "HTML/CSS", "Cloudflare Workers", "Node.js"],
      preview: "netback",
      layout: "wide",
    },
    {
      id: "synq",
      title: "Synq",
      subtitle: "AI Missed-Call Voice Receptionist",
      kind: "Voice AI & Automation",
      host: "call-automation-ochre.vercel.app",
      url: "https://call-automation-ochre.vercel.app/",
      repo: "https://github.com/kapil2618/call-automation",
      description:
        "AI missed-call voice receptionist and WebRTC call-broker for home-service businesses that answers after-hours calls, checks calendar availability, and books jobs automatically.",
      summary:
        "Designed to recover inbound service calls that would otherwise hit voicemail. Combines a Next.js + TypeScript interface with a WebRTC live receptionist demo, Retell AI voice handling, n8n booking workflows, and Supabase backend.",
      highlights: [
        "WebRTC live receptionist demo and call-broker flow",
        "Automated missed-call voice pickup via Retell AI",
        "Real-time calendar availability checks & n8n booking pipelines",
        "Next.js, TypeScript, and Supabase application backbone",
      ],
      stack: ["Next.js", "TypeScript", "Retell AI", "n8n", "Supabase"],
      preview: "synq",
      layout: "reverse",
    },
    {
      id: "shree-collection",
      title: "Shree Collection",
      subtitle: "Production Ethnic Wear E-Commerce Storefront",
      kind: "Full-Stack E-Commerce",
      host: "shree-collection-opal.vercel.app",
      url: "https://shree-collection-opal.vercel.app/",
      repo: "https://github.com/kapil2618/shree-collection-ecommerce",
      description:
        "Production women's ethnic wear storefront for a local retailer in Butwal, Nepal—featuring multi-filter catalog browsing, cart drawer, admin inventory management, and WhatsApp / QR checkout.",
      summary:
        "Built around how local retail orders actually close in Nepal instead of generic template checkouts. Pairs a Supabase-backed product catalog and multi-filter storefront with cart drawer state, admin inventory tools, and direct WhatsApp / QR payment flows.",
      highlights: [
        "Supabase-powered product catalog with multi-filter browsing",
        "Responsive cart drawer and admin inventory management",
        "Direct WhatsApp order handoff and QR checkout workflow",
        "Deployed on Vercel with lightweight vanilla JS & CSS",
      ],
      stack: ["JavaScript", "Supabase", "HTML/CSS", "Vercel"],
      preview: "shree",
      layout: "wide",
    },
    {
      id: "kettle-creek-plumbing",
      title: "Kettle Creek Plumbing",
      subtitle: "Mobile-First Local Service Web App",
      kind: "Local Service Web App",
      host: "kapil-plumbing-demo.netlify.app",
      url: "https://kapil-plumbing-demo.netlify.app/",
      repo: null,
      description:
        "Fast, zero-framework local service site engineered for immediate mobile usability with an interactive drip-cost calculator, ZIP service-area checker, and flat-rate booking flow.",
      summary:
        "No framework overhead—semantic HTML5, clean CSS3, and vanilla JavaScript delivering instant first paint alongside practical customer utilities for mobile visitors.",
      highlights: [
        "Interactive drip-cost calculator for quick leak estimates",
        "ZIP service-area checker with instant client-side feedback",
        "Flat-rate booking flow tuned for mobile clarity",
        "Zero-framework static build deployed on Netlify",
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "Netlify"],
      preview: "plumbing",
      layout: "reverse",
    },
  ],

  systems: [
    {
      id: "vps-hardened-stack",
      name: "vps-hardened-stack",
      kind: "Infrastructure",
      url: "https://github.com/kapil2618/vps-hardened-stack",
      description:
        "Self-hosted queue-mode n8n stack with PostgreSQL 16, Redis 7, Caddy 2 auto-HTTPS, Uptime Kuma monitoring, encrypted Restic backups, and a Debian/Ubuntu VPS hardening runbook.",
      summary:
        "A repeatable blueprint for running queue-mode automation workloads on a single hardened Linux VPS with automatic TLS, service monitoring, and encrypted backup/recovery drills.",
      highlights: [
        "Queue-mode n8n backed by PostgreSQL 16 and Redis 7",
        "Automatic HTTPS termination via Caddy 2 reverse proxy",
        "Uptime Kuma monitoring and encrypted Restic backup snapshots",
        "Debian/Ubuntu VPS hardening runbook over SSH",
      ],
      stack: ["Docker", "n8n", "PostgreSQL 16", "Redis 7", "Caddy 2", "Restic"],
      nodes: [
        { label: "Caddy 2", role: "Auto-HTTPS" },
        { label: "n8n Queue", role: "Workers" },
        { label: "Redis 7", role: "Job Broker" },
        { label: "PostgreSQL 16", role: "Primary DB" },
        { label: "Restic", role: "Encrypted Backup" },
      ],
    },
    {
      id: "ini-doomsday-watcher",
      name: "ini-doomsday-watcher",
      kind: "Automation CLI",
      url: "https://github.com/kapil2618/ini-doomsday-watcher",
      description:
        "Python showtime monitor for iNi Cinemas QBox Butwal with jittered polling, systemd user service, failure watchdogs, and urgent alerts via Telegram and ntfy.",
      summary:
        "Lightweight Python monitoring daemon built to catch newly opened cinema showtimes immediately—running under systemd with jittered polling, failure watchdogs, and dual-channel push delivery.",
      highlights: [
        "Jittered polling loop watching iNi Cinemas QBox Butwal",
        "Managed as a systemd user service with failure watchdogs",
        "Instant urgent alerts routed to both Telegram and ntfy",
      ],
      stack: ["Python", "systemd", "Telegram", "ntfy"],
      nodes: [
        { label: "systemd", role: "Service + Watchdog" },
        { label: "Python", role: "Jittered Poll" },
        { label: "Telegram", role: "Urgent Alert" },
        { label: "ntfy", role: "Push Notify" },
      ],
    },
  ],

  stack: [
    {
      category: "Frontend",
      note: "Interfaces & interaction",
      items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML / CSS"],
    },
    {
      category: "Backend & Data",
      note: "APIs, queues & storage",
      items: ["Python", "C++", "SQL", "PostgreSQL", "Supabase", "Redis"],
    },
    {
      category: "Infra & Automation",
      note: "Linux, backups & workflows",
      items: ["Linux", "Docker", "Caddy", "Restic", "Cloudflare", "n8n"],
    },
  ],
};
