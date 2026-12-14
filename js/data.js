window.PORTFOLIO_DATA = {
  profile: {
    name: "Kapil Paudel",
    status: "Building & shipping",
    tagline:
      "Full-stack developer building web apps, automation tools, and self-hosted infrastructure.",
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
      host: "call-automation-ochre.netlify.app",
      url: "https://call-automation-ochre.netlify.app/",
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
    },
  ],

  systems: [
    {
      name: "vps-hardened-stack",
      url: "https://github.com/kapil2618/vps-hardened-stack",
      description:
        "Self-hosted production VPS architecture running Docker Compose, PostgreSQL, Caddy, and automated Restic backup/recovery drills.",
      stack: ["Docker", "PostgreSQL", "Caddy", "Restic"],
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