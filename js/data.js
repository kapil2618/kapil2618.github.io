window.PORTFOLIO_DATA = {
  profile: {
    name: "Kapil Paudel",
    eyebrow: "Butwal, Nepal · Full-Stack & Linux Infrastructure",
    tagline:
      "Full-stack developer building web applications, automation pipelines, and self-hosted Linux infrastructure—from zero-dependency financial audit engines to hardened Dockerized production stacks.",
    about:
      "BSc CSIT student in Nepal focused on shipping reliable web applications, workflow automation, and self-hosted Linux infrastructure. Equally comfortable writing TypeScript interfaces, debugging CSV parsers, and hardening Dockerized PostgreSQL servers over SSH.",
    email: "kapilpaudel2618@gmail.com",
    github: "https://github.com/kapil2618",
    linkedin: "https://www.linkedin.com/in/kapil-paudel-1a6a15446/",
  },

  projects: [
    {
      index: "01",
      type: "FinOps Engine",
      title: "NetBack",
      host: "netback.kapilpaudel2618.workers.dev",
      url: "https://netback.kapilpaudel2618.workers.dev/",
      repo: "https://github.com/kapil2618/netback",
      description:
        "Zero-dependency, client-side supplier rebate audit engine and retroactive tier-cliff analyzer built for wholesale controllers to reconcile ERP exports against vendor payout statements.",
      highlight: "Integer-cent accounting math · Defensive ERP CSV parser · 11-case Node.js test suite",
      stack: ["JavaScript", "HTML/CSS", "Cloudflare Workers", "Node.js"],
    },
    {
      index: "02",
      type: "Voice AI & Automation",
      title: "Synq",
      host: "call-automation-ochre.vercel.app",
      url: "https://call-automation-ochre.vercel.app/",
      repo: "https://github.com/kapil2618/call-automation",
      description:
        "AI missed-call voice receptionist and WebRTC call-broker for home-service businesses that answers after-hours calls, checks calendar availability, and books jobs automatically.",
      highlight: "WebRTC live receptionist demo · Automated n8n booking workflows · Supabase backend",
      stack: ["Next.js", "TypeScript", "Retell AI", "n8n", "Supabase"],
    },
    {
      index: "03",
      type: "Full-Stack E-Commerce",
      title: "Shree Collection",
      host: "shree-collection-opal.vercel.app",
      url: "https://shree-collection-opal.vercel.app/",
      repo: "https://github.com/kapil2618/shree-collection-ecommerce",
      description:
        "Production women's ethnic wear storefront for a local retailer in Butwal, Nepal—featuring multi-filter catalog browsing, cart drawer, admin inventory management, and WhatsApp / QR checkout.",
      highlight: "Supabase product catalog · Filterable storefront · Direct WhatsApp order flow",
      stack: ["JavaScript", "Supabase", "HTML/CSS", "Vercel"],
    },
    {
      index: "04",
      type: "Local Service Web App",
      title: "Kettle Creek Plumbing",
      host: "kapil-plumbing-demo.netlify.app",
      url: "https://kapil-plumbing-demo.netlify.app/",
      repo: null,
      description:
        "Fast, zero-framework local service site engineered for immediate mobile usability with an interactive drip-cost calculator, ZIP service-area checker, and flat-rate booking flow.",
      highlight: "Zero-framework vanilla JS · Interactive calculators & ZIP lookup · Instant first paint",
      stack: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    },
  ],

  systems: [
    {
      name: "vps-hardened-stack",
      url: "https://github.com/kapil2618/vps-hardened-stack",
      description:
        "Self-hosted queue-mode n8n stack with PostgreSQL 16, Redis 7, Caddy 2 auto-HTTPS, Uptime Kuma monitoring, encrypted Restic backups, and a Debian/Ubuntu VPS hardening runbook.",
      stack: ["Docker", "n8n", "PostgreSQL 16", "Redis 7", "Caddy 2", "Restic"],
    },
    {
      name: "ini-doomsday-watcher",
      url: "https://github.com/kapil2618/ini-doomsday-watcher",
      description:
        "Python showtime monitor for iNi Cinemas QBox Butwal with jittered polling, systemd user service, failure watchdogs, and urgent alerts via Telegram and ntfy.",
      stack: ["Python", "systemd", "Telegram", "ntfy"],
    },
  ],

  stack: [
    {
      category: "Frontend",
      items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML / CSS"],
    },
    {
      category: "Backend & Data",
      items: ["Python", "C++", "SQL", "PostgreSQL", "Supabase", "Redis"],
    },
    {
      category: "Infra & Automation",
      items: ["Linux", "Docker", "Caddy", "Restic", "Cloudflare", "n8n"],
    },
  ],
};
