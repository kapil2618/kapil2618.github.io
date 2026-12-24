window.PORTFOLIO_DATA = {
  profile: {
    name: "Kapil Paudel",
    status: "Building & shipping",
    tagline:
      "Building web apps, automation tools, and self-hosted infrastructure.",
    about:
      "BSc CSIT student in Nepal focused on shipping practical web applications, automation pipelines, and self-hosted Linux systems. Equally comfortable writing TypeScript interfaces and hardening Dockerized PostgreSQL servers over SSH.",
    email: "kapilpaudel2618@gmail.com",
    github: "https://github.com/kapil2618",
    linkedin: "https://www.linkedin.com/in/kapil-paudel-1a6a15446/",
  },

  projects: [
    {
      index: "01",
      title: "Synq",
      host: "call-automation-ochre.vercel.app",
      url: "https://call-automation-ochre.vercel.app/",
      description:
        "AI missed-call voice receptionist with automated calendar availability checks and booking workflows.",
      stack: ["Next.js", "TypeScript", "Retell AI", "n8n", "Supabase"],
    },
    {
      index: "02",
      title: "Shree Collection",
      host: "shree-collection-opal.vercel.app",
      url: "https://shree-collection-opal.vercel.app/",
      description:
        "Full-stack e-commerce storefront featuring catalog filtering, cart, admin dashboard, and manual eSewa QR checkout.",
      stack: ["Python", "JavaScript", "HTML/CSS"],
    },
    {
      index: "03",
      title: "Plumbing Service Site",
      host: "kapil-plumbing-demo.netlify.app",
      url: "https://kapil-plumbing-demo.netlify.app/",
      description:
        "Fast, mobile-first local service landing site engineered for layout clarity and instant load performance.",
      stack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    }, { index: "04", title: "NetBack", host: "netback.kapilpaudel2618.workers.dev", url: "https://netback.kapilpaudel2618.workers.dev/", description: "Zero-dependency, client-side supplier rebate audit engine and tier-cliff analyzer with integer-cent math, defensive ERP CSV parsing, and an 11-case Node.js test suite.", stack: ["JavaScript", "HTML/CSS", "Cloudflare Workers", "Node.js"], },
  ],

  systems: [
    {
      name: "vps-hardened-stack",
      url: "https://github.com/kapil2618/vps-hardened-stack",
      description:
        "Self-hosted queue-mode n8n stack with PostgreSQL 16, Redis 7, Caddy 2 auto-HTTPS, Uptime Kuma monitoring, and encrypted Restic backups.",
      stack: ["Docker", "n8n", "PostgreSQL 16", "Redis 7", "Caddy 2", "Restic"],
    },
    {
      name: "ini-doomsday-watcher",
      url: "https://github.com/kapil2618/ini-doomsday-watcher",
      description:
        "Automated Python release monitor dispatching instant notifications via ntfy and Telegram.",
      stack: ["Python", "ntfy", "Telegram"],
    },
  ],

  stack: [
    {
      category: "Frontend",
      items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML / CSS"],
    },
    {
      category: "Backend & Data",
      items: ["Python", "C++", "SQL", "PostgreSQL", "Supabase"],
    },
    {
      category: "Infra & Automation",
      items: ["Linux", "Docker", "Caddy", "Restic", "Cloudflare", "n8n"],
    },
  ],
};
