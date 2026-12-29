window.PORTFOLIO_DATA = {
  profile: {
    name: "Kapil Paudel",
    role: "Backend & Linux Infrastructure",
    domain: "kapilpaudel.is-a.dev",
    location: "Butwal, Nepal",
    timezone: "Asia/Kathmandu",
    tzLabel: "UTC+5:45",
    status: "Open to backend, infra & open-source roles",
    tagline:
      "I engineer reliable backend services, hardened Linux infrastructure, and deterministic automation tooling—focused on failure modes, recovery drills, and zero-bloat systems.",
    about:
      "BSc CSIT student in Nepal specializing in backend engineering, Linux infrastructure, and open-source systems. I care about what happens when services crash, disks fill up, or APIs lie—not just how a demo looks in a browser tab. Comfortable over SSH with Docker, PostgreSQL, Redis, systemd, Python, and Bash, with full-stack web experience when a product needs an interface.",
    email: "kapilpaudel2618@gmail.com",
    github: "https://github.com/kapil2618",
    linkedin: "https://www.linkedin.com/in/kapil-paudel-1a6a15446/",
  },

  projects: [
    {
      id: "vps-hardened-stack",
      title: "vps-hardened-stack",
      subtitle: "Hardened Docker Infrastructure & Verified DR Blueprint",
      kind: "Linux Infra · DR",
      host: "github.com/kapil2618/vps-hardened-stack",
      url: "https://github.com/kapil2618/vps-hardened-stack",
      repo: "https://github.com/kapil2618/vps-hardened-stack",
      primaryLabel: "View Repository",
      description:
        "Production blueprint for queue-mode n8n, PostgreSQL 16, Redis 7, Caddy 2 auto-HTTPS, and Uptime Kuma on a single hardened Linux VPS—with network isolation, memory caps, log rotation, and automated encrypted Restic restore drills.",
      summary:
        "Built to eliminate the four silent failure modes of self-hosted stacks: webhook bursts starving the UI, exposed databases/OOM kills, unrotated Docker logs exhausting disk, and untested backups missing encryption keys. Only Caddy touches public ports; every stateful service stays on an isolated internal bridge network.",
      highlights: [
        "Isolated internal Docker bridge — zero public ports for Postgres, Redis, n8n, or Uptime Kuma",
        "Automated backup.sh & restore-test.sh using Restic + pg_dump/pg_restore --exit-on-error into an isolated test DB",
        "Strict container mem_limit caps (Postgres 512m, Redis 256m, n8n 1024m) and 10m×3 JSON log rotation",
        "Dependency-ordered healthchecks (pg_isready, redis-cli ping, /healthz) plus Redis AOF persistence",
        "Includes Debian/Ubuntu SSH hardening & handoff runbooks with cleanup traps (set -euo pipefail)",
      ],
      stack: ["Linux", "Docker", "PostgreSQL 16", "Redis 7", "Caddy 2", "Restic", "Bash"],
      preview: "vps",
      layout: "wide",
    },
    {
      id: "ini-doomsday-watcher",
      title: "ini-doomsday-watcher",
      subtitle: "Resilient systemd Monitoring & Alerting Daemon",
      kind: "Python · systemd",
      host: "github.com/kapil2618/ini-doomsday-watcher",
      url: "https://github.com/kapil2618/ini-doomsday-watcher",
      repo: "https://github.com/kapil2618/ini-doomsday-watcher",
      primaryLabel: "View Repository",
      description:
        "Long-running Python API monitoring daemon managed by systemd with jittered polling, persistent JSON state deduplication, a 3-strike failure watchdog, scheduled heartbeats, and dual-channel urgent push alerts.",
      summary:
        "Designed to run unattended without spamming alerts or failing silently. Polls on a 60s + 5–20s random jitter loop with 10s timeouts, persists alert/heartbeat state across restarts, escalates exact errors after 3 consecutive failures, and includes --canary and --test-broken-url fault-injection flags to verify the alert path end-to-end.",
      highlights: [
        "Managed as a systemd user unit (Restart=always, RestartSec=10, After=network-online.target)",
        "60s + 5–20s jittered polling and 10s HTTP timeout to avoid thundering-herd spikes",
        "3-strike failure watchdog reporting the exact error via Telegram and ntfy priority 4",
        "State-file deduplication, scheduled NPT heartbeats, and canary/fault-injection CLI flags",
      ],
      stack: ["Python", "systemd", "Linux", "Telegram API", "ntfy"],
      preview: "watcher",
      layout: "reverse",
    },
    {
      id: "netback",
      title: "NetBack",
      subtitle: "Deterministic Zero-Dependency FinOps Audit Engine",
      kind: "Data Engine · Testing",
      host: "netback.kapilpaudel2618.workers.dev",
      url: "https://netback.kapilpaudel2618.workers.dev/",
      repo: "https://github.com/kapil2618/netback",
      primaryLabel: "Launch Live",
      description:
        "Zero-dependency supplier rebate reconciliation engine and tier-cliff analyzer built with integer-cent arithmetic, a defensive ERP CSV parser, a 3,000-row synthetic stress generator, and an 11-case Node.js test suite.",
      summary:
        "Real ERP exports break naive parsers with credit memos, out-of-period dates, vendor aliases, and Excel-corrupted scientific-notation SKUs. NetBack executes deterministic reconciliation strictly in memory using integer cents to eliminate IEEE 754 floating-point drift, backed by automated regression tests.",
      highlights: [
        "Integer-cent accounting engine preventing IEEE 754 rounding drift across thousands of rows",
        "Defensive CSV parser normalizing vendor aliases, credit memos, date windows & bad SKUs",
        "3,000-row synthetic ERP generator injecting deliberate edge-case traps for stress testing",
        "11-case Node.js test suite (engine.test.mjs) verifying retroactive & incremental tier math",
      ],
      stack: ["JavaScript", "Node.js", "Algorithms", "Cloudflare Workers"],
      preview: "netback",
      layout: "wide",
    },
  ],

  systems: [
    {
      id: "vps-topology",
      name: "vps-hardened-stack / recovery pipeline",
      kind: "Architecture",
      url: "https://github.com/kapil2618/vps-hardened-stack",
      description:
        "Request isolation and verified encrypted backup/restore path—separating public TLS termination from internal stateful services and testing restores against a disposable database.",
      highlights: [
        "Only Caddy 2 exposes ingress; Postgres, Redis, and n8n communicate strictly on the internal bridge",
        "backup.sh writes chmod 700 staging dumps (pg_dump custom format + n8n tar.gz) into encrypted Restic",
        "restore-test.sh runs restic check, pg_restore --exit-on-error, and verifies table + workflow counts",
        "EXIT traps clean temporary staging files and drop disposable restore_test_* databases automatically",
      ],
      nodes: [
        { label: "Caddy 2", role: "TLS Ingress" },
        { label: "n8n Queue", role: "Worker Split" },
        { label: "Redis 7", role: "AOF Broker" },
        { label: "PostgreSQL 16", role: "Internal Only" },
        { label: "Restic", role: "Restore Tested" },
      ],
    },
    {
      id: "watcher-pipeline",
      name: "ini-doomsday-watcher / daemon lifecycle",
      kind: "Daemon Flow",
      url: "https://github.com/kapil2618/ini-doomsday-watcher",
      description:
        "Unattended single-host monitoring loop with backoff jitter, idempotent alert state, failure escalation, and real canary testing hooks.",
      highlights: [
        "systemd restarts on crash after 10s with unbuffered logs for journalctl observability",
        "JSON state prevents repeat target alerts across restarts while tracking heartbeat slots",
        "Canary flags (--canary, --test-broken-url) test notification delivery without mutating production",
      ],
      nodes: [
        { label: "systemd", role: "Supervisor" },
        { label: "Jitter Poll", role: "60s + 5–20s" },
        { label: "State File", role: "Dedupe + Heartbeat" },
        { label: "Watchdog", role: "3-Strike Alert" },
        { label: "Telegram / ntfy", role: "Dual Fan-Out" },
      ],
    },
  ],

  notes: [
    {
      tag: "Reliability",
      title: "Untested backups are guesses",
      body: "In vps-hardened-stack, copying live DB files fails silently and forgetting N8N_ENCRYPTION_KEY breaks credentials. Writing restore-test.sh to restore into a fresh Postgres database and verify row counts turns backups into proof.",
      refLabel: "restore-test.sh",
      refUrl: "https://github.com/kapil2618/vps-hardened-stack/blob/main/scripts/restore-test.sh",
    },
    {
      tag: "Operations",
      title: "Design daemons to complain loudly when broken",
      body: "A silent cron script looks identical when everything is quiet and when an API breaks. Adding scheduled NPT heartbeats, 3-strike error escalation, and --test-broken-url canary flags catches silent death fast.",
      refLabel: "ini-doomsday-watcher",
      refUrl: "https://github.com/kapil2618/ini-doomsday-watcher",
    },
    {
      tag: "Data Integrity",
      title: "Never trust floats or dirty exports",
      body: "Money calculations in NetBack use integer cents end-to-end, while the parser defends against scientific-notation SKUs, credit memos, and vendor aliases—verified by an automated test suite.",
      refLabel: "engine.test.mjs",
      refUrl: "https://github.com/kapil2618/netback",
    },
  ],

  roadmap: [
    {
      status: "Next",
      title: "Crash-Safe Job Queue & Webhook Relay",
      desc: "PostgreSQL SKIP LOCKED worker pool with idempotency keys, exponential backoff, DLQ replay CLI, graceful SIGTERM drain, Prometheus /metrics, and k6 load/kill benchmarks.",
    },
    {
      status: "Planned",
      title: "Linux Container Runtime & Hardened Daemon",
      desc: "Minimal Linux isolation runner exploring namespaces (PID/MNT/NET/UTS), pivot_root, and cgroups v2 resource limits—plus systemd sandboxing directives (ProtectSystem=strict, MemoryMax=).",
    },
    {
      status: "Ongoing",
      title: "Open-Source Contributions",
      desc: "Contributing bug fixes, regression tests, and tooling improvements to self-hosted Linux and backend projects I actively use.",
    },
  ],

  earlierWork: [
    {
      id: "synq",
      title: "Synq",
      kind: "Voice AI & Automation",
      summary: "WebRTC missed-call receptionist connecting Retell AI voice handling, n8n booking workflows, Next.js, and Supabase.",
      stack: ["Next.js", "TypeScript", "n8n", "Supabase"],
      url: "https://call-automation-ochre.vercel.app/",
      repo: "https://github.com/kapil2618/call-automation",
    },
    {
      id: "shree-collection",
      title: "Shree Collection",
      kind: "E-Commerce Web App",
      summary: "Production retail storefront for a local business in Butwal with Supabase catalog, inventory admin, and WhatsApp/QR checkout.",
      stack: ["JavaScript", "Supabase", "Vercel"],
      url: "https://shree-collection-opal.vercel.app/",
      repo: "https://github.com/kapil2618/shree-collection-ecommerce",
    },
  ],

  stack: [
    {
      category: "Linux & Infrastructure",
      note: "Containers, networking & recovery",
      items: ["Linux", "systemd", "Docker", "Caddy 2", "Restic", "SSH / Firewall", "Bash"],
    },
    {
      category: "Backend & Data",
      note: "Services, queues & storage",
      items: ["Python", "C++", "SQL", "PostgreSQL 16", "Redis 7", "Node.js", "REST APIs"],
    },
    {
      category: "Reliability & Tooling",
      note: "Automation, CI & supporting web",
      items: ["Git / GitHub Actions", "Uptime Kuma", "n8n", "Cloudflare Workers", "TypeScript", "HTML / CSS"],
    },
  ],
};
