import type { RoadmapGuide } from "@/types";

/**
 * Full GDG on Campus – Amity University Patna roadmap guides.
 * Practical, direct guides written for students and builders.
 * All external links point to verified official documentation.
 */
export const roadmapsData: RoadmapGuide[] = [
  {
    slug: "professional-vibe-coding",
    title: "Professional Vibe Coding",
    shortTitle: "Vibe Coding",
    category: "AI & Coding",
    level: "Beginner to Intermediate",
    accentColor: "blue",
    readTime: "6 min guide",
    tagline: "Ship real software with AI coding tools without losing control of the code.",
    overview:
      "Using AI to write code is normal now. The difference between a broken demo and a real app is how you plan, prompt, review, test, and deploy. This guide walks through the habits that keep AI-built projects clean and maintainable.",
    whoIsThisFor:
      "Students, solo builders, and devs using AI editors who want apps that don't fall apart after the third feature.",
    endGoal:
      "Plan a small app properly, build it in clean steps with an AI coding tool, review every change, and deploy it live.",
    corePrinciples: [
      "Understand what the app should do before you ask AI to write a single file.",
      "Keep changes small. One feature or bug fix per prompt beats a huge rewrite.",
      "Read the diff like a reviewer, not a spectator. If you can't explain a line, ask or simplify it.",
      "Commit working checkpoints in Git so you can roll back in one command.",
    ],
    phases: [
      {
        number: "01",
        title: "Basics you still need",
        timeframe: "Week 1",
        summary:
          "AI helps much more when you know how files, terminal commands, and Git work.",
        learnItems: [
          {
            id: "vc-1-1",
            label: "Git checkpoints and branches",
            detail:
              "Learn git status, git diff, git commit, and reverting a bad change without panicking.",
          },
          {
            id: "vc-1-2",
            label: "Read project structure and errors",
            detail:
              "Know where routes, components, env files, and package scripts live. Copy exact stack traces when debugging.",
          },
          {
            id: "vc-1-3",
            label: "How HTTP, APIs, and env vars work",
            detail:
              "Separate client code from server secrets. Never paste API keys into frontend files or commit .env.",
          },
        ],
        tools: ["Git & GitHub", "VS Code", "Browser DevTools", "Node.js"],
        checkpoint:
          "Init a repo, make three clean commits on a small HTML/JS or Next.js page, and revert one change using Git.",
      },
      {
        number: "02",
        title: "Write the spec first",
        timeframe: "Week 2",
        summary:
          "Vague prompts produce bloated code. Clear constraints produce focused output.",
        learnItems: [
          {
            id: "vc-2-1",
            label: "Draft a 1-page feature note",
            detail:
              "List the exact user flow, pages, data shape, and what is explicitly out of scope for version one.",
          },
          {
            id: "vc-2-2",
            label: "Set stack and project rules",
            detail:
              "Keep a short AGENTS.md or README.md note listing your framework, styling system, and coding rules.",
          },
          {
            id: "vc-2-3",
            label: "Break work into small tasks",
            detail:
              "Ask for layout first, data second, interactions third. Review each step before moving on.",
          },
        ],
        tools: ["Markdown Specs", "AGENTS.md", "TypeScript Types", "GitHub Issues"],
        checkpoint:
          "Write a short spec for one useful campus tool with data fields, 3 main screens, and a done checklist.",
      },
      {
        number: "03",
        title: "Build with AI editors properly",
        timeframe: "Weeks 3–4",
        summary:
          "Give the model real context—files, errors, and design rules—instead of repeating yourself.",
        learnItems: [
          {
            id: "vc-3-1",
            label: "Point to exact files and patterns",
            detail:
              "Reference existing components so new code matches your repo instead of inventing a second style.",
          },
          {
            id: "vc-3-2",
            label: "Keep prompts specific and testable",
            detail:
              "State expected inputs, edge cases (empty state, loading, mobile width), and how you'll verify the change.",
          },
          {
            id: "vc-3-3",
            label: "Ask for a plan before big edits",
            detail:
              "For multi-file changes, ask which files will change and why before letting the tool rewrite everything.",
          },
        ],
        tools: ["Cursor / Antigravity", "Gemini CLI", "Next.js", "Tailwind CSS"],
        checkpoint:
          "Build the MVP from your Week 2 spec in small commits, checking desktop and mobile after every feature.",
      },
      {
        number: "04",
        title: "Review, security & testing",
        timeframe: "Week 5",
        summary:
          "This is the step most people skip—and the reason their deployed app breaks in front of real users.",
        learnItems: [
          {
            id: "vc-4-1",
            label: "Check types, lint, and build logs",
            detail:
              "Run tsc --noEmit, lint, and a production build before trusting any generated code.",
          },
          {
            id: "vc-4-2",
            label: "Audit auth, secrets, and inputs",
            detail:
              "Verify forms validate on the server, secrets stay in env vars, and no unverified HTML is injected.",
          },
          {
            id: "vc-4-3",
            label: "Test the ugly paths",
            detail:
              "Check empty lists, bad URLs, slow network, mobile 390px overflow, and browser console errors.",
          },
        ],
        tools: ["TypeScript", "ESLint", "Chrome DevTools", "Lighthouse"],
        checkpoint:
          "Fix every console warning, run a clean production build, and test your app on your actual phone.",
      },
      {
        number: "05",
        title: "Deploy and iterate from feedback",
        timeframe: "Week 6",
        summary:
          "A project only counts once someone else can open a URL and use it.",
        learnItems: [
          {
            id: "vc-5-1",
            label: "Deploy with proper env setup",
            detail:
              "Push to GitHub, connect Vercel or Firebase Hosting, and add environment variables separately in the dashboard.",
          },
          {
            id: "vc-5-2",
            label: "Add clean README and OG metadata",
            detail:
              "Explain what it does, how to run it locally, and add social preview metadata before sharing the link.",
          },
          {
            id: "vc-5-3",
            label: "Collect real user feedback",
            detail:
              "Watch three friends try it without helping them. Fix the exact spots where they hesitate.",
          },
        ],
        tools: ["Vercel", "Firebase Hosting", "GitHub", "Search Console"],
        checkpoint:
          "Ship your app on a live URL, share it at a GDG meetup, and ship one follow-up fix based on feedback.",
      },
    ],
    commonMistakes: [
      "Asking AI to 'build the whole app' in one prompt and spending hours untangling broken state.",
      "Accepting large edits without running git diff, typecheck, or testing in the browser.",
      "Committing .env keys or hardcoding client-side checks instead of proper server rules.",
      "Adding five extra packages when plain CSS, HTML, or existing helpers already solve it.",
      "Never testing on a 390px mobile screen until right before a demo.",
    ],
    starterProject: {
      title: "Campus Study Links Tracker",
      summary:
        "Build a tiny, fast web app to save and filter notes, docs, and video links by subject.",
      deliverables: [
        "1-page Markdown spec + clean AGENTS.md file.",
        "Responsive desktop and mobile UI with search and empty states.",
        "Clean Git history with one commit per working feature.",
        "Live HTTPS link with zero console errors.",
      ],
    },
    resources: [
      {
        label: "Gemini API Docs",
        url: "https://ai.google.dev/gemini-api/docs",
        note: "Structured outputs, function calling, and quickstarts.",
      },
      {
        label: "Web.dev Modern Web Fundamentals",
        url: "https://web.dev/learn",
        note: "HTML, CSS, accessibility, and browser performance basics.",
      },
      {
        label: "Next.js Documentation",
        url: "https://nextjs.org/docs",
        note: "App Router, metadata, routing, and deployment guides.",
      },
      {
        label: "Git Official Documentation",
        url: "https://git-scm.com/doc",
        note: "Branching, diffs, commits, and safe rollbacks.",
      },
    ],
    relatedSlugs: ["devops", "full-stack-web", "applied-ai"],
  },
  {
    slug: "devops",
    title: "DevOps & Cloud Operations",
    shortTitle: "DevOps",
    category: "Cloud & Ops",
    level: "Beginner to Intermediate",
    accentColor: "red",
    readTime: "7 min guide",
    tagline: "Go from running code on localhost to reliable servers, containers, and CI/CD.",
    overview:
      "DevOps isn't about collecting 20 tool logos on your resume. It's about knowing how an app actually runs on Linux, reaches users over DNS and HTTPS, deploys automatically, and tells you when it breaks.",
    whoIsThisFor:
      "Students curious about servers, Linux, deployments, cloud infrastructure, or keeping real projects online.",
    endGoal:
      "Set up a Linux server or container, put an app behind HTTPS and a reverse proxy, automate deploys with CI/CD, and monitor uptime.",
    corePrinciples: [
      "Master Linux, networking, and logs before touching Kubernetes.",
      "Automate boring manual steps only after you've done them cleanly by hand once.",
      "Never store passwords or SSH keys in Git repos.",
      "Treat backups and rollbacks as part of setup, not an afterthought.",
    ],
    phases: [
      {
        number: "01",
        title: "Linux & terminal comfort",
        timeframe: "Weeks 1–2",
        summary:
          "Almost every production server runs Linux. Learn to move around without a GUI.",
        learnItems: [
          {
            id: "do-1-1",
            label: "Files, permissions, and processes",
            detail:
              "Practice ls, cd, cp, chmod, chown, ps, top/htop, and reading logs with journalctl or tail -f.",
          },
          {
            id: "do-1-2",
            label: "SSH keys and safe server login",
            detail:
              "Generate SSH key pairs, configure ~/.ssh/config, and disable password logins once keys work.",
          },
          {
            id: "do-1-3",
            label: "Basic shell scripting",
            detail:
              "Write small Bash scripts with variables, exit codes, and simple backup or deploy commands.",
          },
        ],
        tools: ["Ubuntu / Debian", "Bash", "OpenSSH", "systemd"],
        checkpoint:
          "Run a local Ubuntu VM or WSL instance, create a small systemd service, and inspect its logs.",
      },
      {
        number: "02",
        title: "Networking, DNS & HTTPS",
        timeframe: "Week 3",
        summary:
          "Know what actually happens between a user typing your domain and your app replying.",
        learnItems: [
          {
            id: "do-2-1",
            label: "IPs, ports, and firewalls",
            detail:
              "Understand localhost vs 0.0.0.0, ports 80/443, and locking down unused ports with ufw or security groups.",
          },
          {
            id: "do-2-2",
            label: "DNS records and routing",
            detail:
              "Learn A, AAAA, CNAME, and TXT records, TTL caching, and verifying with dig or nslookup.",
          },
          {
            id: "do-2-3",
            label: "Reverse proxy and TLS certificates",
            detail:
              "Use Nginx or Caddy to route domains to local app ports and renew Let's Encrypt HTTPS certificates automatically.",
          },
        ],
        tools: ["Nginx / Caddy", "DNS", "curl", "Let's Encrypt"],
        checkpoint:
          "Put a simple app behind Nginx/Caddy with working HTTPS and check response headers using curl -I.",
      },
      {
        number: "03",
        title: "Containers with Docker",
        timeframe: "Weeks 4–5",
        summary:
          "Package your app and its dependencies cleanly so it runs the same way on any machine.",
        learnItems: [
          {
            id: "do-3-1",
            label: "Images, containers, and volumes",
            detail:
              "Build a clean multi-stage Dockerfile, use .dockerignore, and keep persistent data in volumes.",
          },
          {
            id: "do-3-2",
            label: "Docker Compose for multi-service apps",
            detail:
              "Run an app + database locally together with healthchecks and env files.",
          },
          {
            id: "do-3-3",
            label: "Keep images small and non-root",
            detail:
              "Use slim base images, pin versions, and avoid running app processes as root in production.",
          },
        ],
        tools: ["Docker", "Docker Compose", "Container Registry", "Cloud Run"],
        checkpoint:
          "Containerize one full-stack project with Docker Compose and verify someone else can boot it in one command.",
      },
      {
        number: "04",
        title: "CI/CD & safe deployments",
        timeframe: "Week 6",
        summary:
          "Let Git push trigger checks and builds automatically instead of uploading files manually.",
        learnItems: [
          {
            id: "do-4-1",
            label: "Automated CI checks on pull requests",
            detail:
              "Run typecheck, lint, tests, and production build on every PR using GitHub Actions.",
          },
          {
            id: "do-4-2",
            label: "Secrets and environment separation",
            detail:
              "Store secrets inside GitHub Secrets or cloud secret managers—separate preview/staging from production.",
          },
          {
            id: "do-4-3",
            label: "Simple rollback plan",
            detail:
              "Tag releases or keep previous container images ready so a bad deploy is undone in minutes.",
          },
        ],
        tools: ["GitHub Actions", "Cloud Build", "GHCR", "Vercel / Cloud Run"],
        checkpoint:
          "Add a GitHub Actions workflow that runs lint + build on every push and blocks broken PRs.",
      },
      {
        number: "05",
        title: "Monitoring, backups & cloud basics",
        timeframe: "Weeks 7–8",
        summary:
          "Running an app doesn't stop after deploy. Know when it slows down or goes offline.",
        learnItems: [
          {
            id: "do-5-1",
            label: "Uptime checks and structured logs",
            detail:
              "Add a /health endpoint, set basic uptime alerts, and keep logs searchable with timestamps and error details.",
          },
          {
            id: "do-5-2",
            label: "Metrics that matter first",
            detail:
              "Watch CPU, memory, disk usage, error rate (5xx), and response latency before building fancy dashboards.",
          },
          {
            id: "do-5-3",
            label: "Automated backups + restore drill",
            detail:
              "Back up databases on a schedule and actually test restoring one copy so you know it works.",
          },
        ],
        tools: ["Google Cloud", "Cloud Logging", "Prometheus / Grafana", "Uptime Checks"],
        checkpoint:
          "Deploy one containerized API to Cloud Run or a VPS with uptime checks, log access, and a documented rollback step.",
      },
    ],
    commonMistakes: [
      "Jumping straight into Kubernetes before feeling comfortable with Linux, SSH, and DNS.",
      "Opening database or admin ports directly to 0.0.0.0/0 on the public internet.",
      "Using :latest tags everywhere and wondering why a random Tuesday deploy broke.",
      "Setting up backups but never testing whether a restore actually works.",
      "Treating CI/CD as optional on team projects and debugging on the live server.",
    ],
    starterProject: {
      title: "Production-Ready Containerized API",
      summary:
        "Take a small REST API, containerize it, wire CI checks, and deploy it behind HTTPS with health monitoring.",
      deliverables: [
        "Multi-stage Dockerfile + docker-compose.yml for local testing.",
        "GitHub Actions CI running lint, tests, and build.",
        "Live HTTPS endpoint with a /health check and uptime alert.",
        "Short RUNBOOK.md covering deploy, logs, and rollback.",
      ],
    },
    resources: [
      {
        label: "Google Cloud Skills Boost",
        url: "https://www.cloudskillsboost.google/",
        note: "Hands-on labs covering containers, Cloud Run, and networking.",
      },
      {
        label: "Docker Official Docs",
        url: "https://docs.docker.com/",
        note: "Dockerfile best practices, volumes, and Compose guides.",
      },
      {
        label: "GitHub Actions Documentation",
        url: "https://docs.github.com/en/actions",
        note: "Workflow syntax, secrets, and CI/CD templates.",
      },
      {
        label: "Firebase Hosting & Docs",
        url: "https://firebase.google.com/docs",
        note: "Quick managed hosting and backend services for student builds.",
      },
    ],
    relatedSlugs: ["professional-vibe-coding", "full-stack-web", "seo"],
  },
  {
    slug: "seo",
    title: "Technical & Content SEO",
    shortTitle: "SEO",
    category: "Growth & Search",
    level: "All Levels",
    accentColor: "yellow",
    readTime: "6 min guide",
    tagline: "Help real people find your website on Google without spam or tricks.",
    overview:
      "Good SEO isn't stuffing keywords into paragraphs. It's making sure Google can crawl and understand your site, keeping pages fast on mobile, answering what people actually search for, and tracking results in Search Console.",
    whoIsThisFor:
      "Student developers, portfolio owners, bloggers, and makers who want organic traffic to live sites.",
    endGoal:
      "Get a real website properly indexed in Google Search Console with clean metadata, fast Core Web Vitals, and useful content that earns clicks.",
    corePrinciples: [
      "Fix crawling, indexing, and site speed before worrying about backlinks.",
      "Write for the person searching, not for a keyword counter.",
      "One clear primary topic per page beats ten messy pages competing with each other.",
      "Measure real impressions, clicks, and CTR instead of guessing.",
    ],
    phases: [
      {
        number: "01",
        title: "How Google crawls & indexes",
        timeframe: "Week 1",
        summary:
          "Before a page can rank, Google has to discover, read, and store it.",
        learnItems: [
          {
            id: "seo-1-1",
            label: "Verify Google Search Console",
            detail:
              "Claim your domain or URL prefix, submit sitemap.xml, and check the URL Inspection tool.",
          },
          {
            id: "seo-1-2",
            label: "robots.txt, canonicals, and status codes",
            detail:
              "Make sure important pages return HTTP 200, aren't blocked by noindex or robots.txt, and declare clean canonical URLs.",
          },
          {
            id: "seo-1-3",
            label: "Clean URL structure and internal links",
            detail:
              "Use short, readable slugs (/roadmaps/seo) and link related pages together naturally.",
          },
        ],
        tools: ["Google Search Console", "sitemap.xml", "robots.txt", "URL Inspection"],
        checkpoint:
          "Verify your live site in Search Console, submit your sitemap, and confirm key pages show as indexed.",
      },
      {
        number: "02",
        title: "On-page fundamentals & metadata",
        timeframe: "Week 2",
        summary:
          "Tell both readers and search engines clearly what each page covers.",
        learnItems: [
          {
            id: "seo-2-1",
            label: "Unique titles and meta descriptions",
            detail:
              "Write clear, honest titles under ~60 chars and short descriptions that explain why someone should click.",
          },
          {
            id: "seo-2-2",
            label: "Semantic headings and alt text",
            detail:
              "Use one <h1>, logical <h2>/<h3> hierarchy, and descriptive alt text on real images.",
          },
          {
            id: "seo-2-3",
            label: "Open Graph and structured data",
            detail:
              "Add og:image, Twitter cards, and valid JSON-LD (Organization, Article, FAQPage) where accurate.",
          },
        ],
        tools: ["HTML5", "Open Graph", "Schema.org JSON-LD", "Next.js Metadata"],
        checkpoint:
          "Audit your top 5 pages and verify every page has a unique title, description, canonical, and social preview image.",
      },
      {
        number: "03",
        title: "Speed & Core Web Vitals",
        timeframe: "Week 3",
        summary:
          "Slow, jumpy mobile pages lose both users and search performance.",
        learnItems: [
          {
            id: "seo-3-1",
            label: "Understand LCP, INP, and CLS",
            detail:
              "Load the main hero image fast (priority), keep JS light, and reserve width/height on images so layouts don't jump.",
          },
          {
            id: "seo-3-2",
            label: "Optimize images and fonts",
            detail:
              "Serve compressed WebP/AVIF via next/image, lazy-load below-the-fold media, and use display: swap on fonts.",
          },
          {
            id: "seo-3-3",
            label: "Check mobile usability first",
            detail:
              "Verify readable font sizes, clean tap targets, and zero horizontal overflow on 360px–390px screens.",
          },
        ],
        tools: ["Lighthouse", "PageSpeed Insights", "Chrome DevTools", "next/image"],
        checkpoint:
          "Run Lighthouse on mobile for your homepage and fix the top two performance or CLS bottlenecks.",
      },
      {
        number: "04",
        title: "Search intent & useful content",
        timeframe: "Weeks 4–5",
        summary:
          "Rankings follow genuinely helpful pages that match what the searcher actually wanted.",
        learnItems: [
          {
            id: "seo-4-1",
            label: "Check the actual search results first",
            detail:
              "Search your target query before writing. Notice whether people want a quick guide, tool, comparison, or video.",
          },
          {
            id: "seo-4-2",
            label: "Write from real experience",
            detail:
              "Share real screenshots, steps, mistakes, and working examples instead of rewriting generic top-10 fluff.",
          },
          {
            id: "seo-4-3",
            label: "Answer follow-up questions clearly",
            detail:
              "Cover the next practical question concisely with scannable headings, short paragraphs, and direct answers.",
          },
        ],
        tools: ["Google Search", "Search Console Queries", "Real Demos & Notes"],
        checkpoint:
          "Publish one thorough guide based on something you actually built, and link to it from related pages.",
      },
      {
        number: "05",
        title: "Measure, refresh & grow",
        timeframe: "Ongoing",
        summary:
          "SEO compounds slowly when you review real data every few weeks and improve what's close.",
        learnItems: [
          {
            id: "seo-5-1",
            label: "Track quick wins in Search Console",
            detail:
              "Find pages ranking at positions 5–15 with good impressions but low clicks; improve their title and opening answer.",
          },
          {
            id: "seo-5-2",
            label: "Spot cannibalization and dead pages",
            detail:
              "Fix broken 404 internal links and merge overlapping posts targeting the exact same search query.",
          },
          {
            id: "seo-5-3",
            label: "Earn natural links by building useful things",
            detail:
              "Open-source tools, clean college guides, and real writeups shared in communities earn better links than spammy directories.",
          },
        ],
        tools: ["Google Search Console", "GA4", "Rich Results Test"],
        checkpoint:
          "Review 28-day Search Console performance once a month and update one underperforming page.",
      },
    ],
    commonMistakes: [
      "Publishing generic AI-written blog posts with no original examples or point of view.",
      "Leaving example.com or localhost URLs inside canonical, sitemap.xml, or Open Graph tags.",
      "Stuffing keywords into titles and headings so they read awkwardly to real people.",
      "Forgetting to check mobile Lighthouse scores and shipping huge uncompressed PNGs.",
      "Giving up after 5 days—organic search takes weeks to index and settle.",
    ],
    starterProject: {
      title: "Full SEO Audit & Fix on Your Own Site",
      summary:
        "Pick your portfolio, club website, or side project and bring it to clean production SEO hygiene.",
      deliverables: [
        "Verified Google Search Console property with submitted sitemap.",
        "Unique title, description, canonical, and OG card on every page.",
        "Valid Organization or Article JSON-LD checked with Rich Results Test.",
        "Improved mobile Lighthouse performance and zero broken internal links.",
      ],
    },
    resources: [
      {
        label: "Google SEO Starter Guide",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "Google's official baseline guide to crawling, indexing, and content.",
      },
      {
        label: "Google Search Console",
        url: "https://search.google.com/search-console/about",
        note: "Track indexing, queries, clicks, and Core Web Vitals.",
      },
      {
        label: "Web.dev Learn Performance",
        url: "https://web.dev/learn/performance",
        note: "Practical guides to LCP, INP, CLS, and image optimization.",
      },
      {
        label: "Rich Results Test",
        url: "https://search.google.com/test/rich-results",
        note: "Validate your JSON-LD structured data before shipping.",
      },
    ],
    relatedSlugs: ["full-stack-web", "devops", "professional-vibe-coding"],
  },
  {
    slug: "full-stack-web",
    title: "Full-Stack Web Development",
    shortTitle: "Full-Stack Web",
    category: "Web",
    level: "Beginner",
    accentColor: "green",
    readTime: "6 min guide",
    tagline: "Go from HTML & CSS basics to shipping full-stack apps with real databases and auth.",
    overview:
      "You don't need to memorize every JavaScript library. Build a strong base in HTML, CSS, and TypeScript, learn one modern full-stack framework well, connect a database, and ship projects people can open.",
    whoIsThisFor:
      "First- and second-year students starting web development or moving past static landing pages.",
    endGoal:
      "Build and deploy a responsive full-stack app with routing, form validation, login, and persistent data.",
    corePrinciples: [
      "Learn plain HTML, CSS, and JavaScript properly before leaning on frameworks.",
      "TypeScript saves hours once a project grows beyond three files.",
      "Build ugly-but-working features first, then polish UI and edge cases.",
      "Every module should end with a small deployed URL, not just watched videos.",
    ],
    phases: [
      {
        number: "01",
        title: "HTML, CSS & responsive layout",
        timeframe: "Weeks 1–2",
        summary:
          "Structure pages semantically and make them feel natural on both mobile and desktop.",
        learnItems: [
          {
            id: "web-1-1",
            label: "Semantic HTML & accessibility basics",
            detail:
              "Use header, nav, main, section, proper labels, keyboard focus states, and alt text.",
          },
          {
            id: "web-1-2",
            label: "Flexbox, Grid & responsive spacing",
            detail:
              "Start mobile-first (360px–390px) and scale up cleanly with rem, clamp(), and media queries.",
          },
        ],
        tools: ["HTML5", "CSS3", "Tailwind CSS", "Chrome DevTools"],
        checkpoint:
          "Build a clean personal portfolio page with zero horizontal overflow on mobile.",
      },
      {
        number: "02",
        title: "JavaScript & TypeScript",
        timeframe: "Weeks 3–4",
        summary:
          "Understand state, async data fetching, and types so frameworks make sense instead of feeling like magic.",
        learnItems: [
          {
            id: "web-2-1",
            label: "Modern JS essentials",
            detail:
              "Practice arrays (map, filter, reduce), destructuring, modules, async/await, and fetch error handling.",
          },
          {
            id: "web-2-2",
            label: "TypeScript types & interfaces",
            detail:
              "Type your props, API responses, and data models early to catch bugs before runtime.",
          },
        ],
        tools: ["JavaScript ES2024", "TypeScript", "MDN / Web.dev"],
        checkpoint:
          "Build a searchable directory or API viewer that handles loading and empty states cleanly.",
      },
      {
        number: "03",
        title: "React & Next.js App Router",
        timeframe: "Weeks 5–6",
        summary:
          "Learn component design, routing, server vs client components, and SEO-friendly rendering.",
        learnItems: [
          {
            id: "web-3-1",
            label: "Reusable components and state",
            detail:
              "Keep components small, lift shared state only when needed, and avoid unnecessary useEffect hooks.",
          },
          {
            id: "web-3-2",
            label: "App Router, data fetching & metadata",
            detail:
              "Use file-based routes, dynamic [slug] pages, next/image, and proper page metadata.",
          },
        ],
        tools: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
        checkpoint:
          "Build a multi-page site with dynamic detail routes and smooth client filtering.",
      },
      {
        number: "04",
        title: "Databases, auth & deployment",
        timeframe: "Weeks 7–8",
        summary:
          "Turn static pages into real apps that save user data securely.",
        learnItems: [
          {
            id: "web-4-1",
            label: "CRUD with Postgres or Firestore",
            detail:
              "Design clean tables/collections, validate inputs on the server, and protect private queries.",
          },
          {
            id: "web-4-2",
            label: "Auth sessions and production hosting",
            detail:
              "Wire login cleanly, store secrets in env vars, and deploy to Vercel or Firebase Hosting.",
          },
        ],
        tools: ["PostgreSQL / Neon", "Firebase", "Auth", "Vercel"],
        checkpoint:
          "Ship a live app where users can sign in, create/edit records, and share a working URL.",
      },
    ],
    commonMistakes: [
      "Staying stuck in tutorial playlists without building small independent projects.",
      "Skipping mobile layout checks and accessibility basics until the end.",
      "Putting database queries or secret API keys directly inside client components.",
    ],
    starterProject: {
      title: "Event RSVP & Notes Board",
      summary:
        "A clean multi-page campus app where students can browse sessions, bookmark links, and RSVP.",
      deliverables: [
        "Mobile-first responsive UI built with Next.js & TypeScript.",
        "Dynamic detail pages with clean metadata.",
        "Persistent backend data with server-side validation.",
        "Deployed live URL with clean README.",
      ],
    },
    resources: [
      {
        label: "Web.dev Learn",
        url: "https://web.dev/learn",
        note: "Official guides for HTML, CSS, responsive design, and performance.",
      },
      {
        label: "Next.js Documentation",
        url: "https://nextjs.org/docs",
        note: "Core App Router patterns and production guides.",
      },
      {
        label: "Firebase Docs",
        url: "https://firebase.google.com/docs",
        note: "Auth, Firestore, and hosting quickstarts.",
      },
      {
        label: "Material Design 3",
        url: "https://m3.material.io/",
        note: "Colour roles, spacing, and readable typography systems.",
      },
    ],
    relatedSlugs: ["professional-vibe-coding", "seo", "devops"],
  },
  {
    slug: "flutter-android",
    title: "Flutter & Material 3 Apps",
    shortTitle: "Flutter",
    category: "Mobile",
    level: "Beginner",
    accentColor: "blue",
    readTime: "5 min guide",
    tagline: "Build clean Android and cross-platform apps with Flutter and Material 3.",
    overview:
      "Flutter lets you ship smooth mobile apps from a single Dart codebase. Focus on layout fundamentals, Material 3 theming, predictable state, and connecting Firebase cleanly before chasing complex animations.",
    whoIsThisFor:
      "Students who want to build real apps for Android/iOS phones and hackathon demos.",
    endGoal:
      "Build and run a multi-screen Material 3 Flutter app connected to real data or Firebase.",
    corePrinciples: [
      "Master Row, Column, Expanded, and ListView before fighting layout errors.",
      "Use Material 3 ThemeData and colour schemes instead of hardcoding colours everywhere.",
      "Keep UI widgets readable—split state and API logic into separate files.",
      "Test on a real physical phone early so tap targets and scrolling feel right.",
    ],
    phases: [
      {
        number: "01",
        title: "Dart & widget basics",
        timeframe: "Weeks 1–2",
        summary:
          "Get comfortable with Dart types, null safety, and composing simple screens.",
        learnItems: [
          {
            id: "fl-1-1",
            label: "Dart syntax & null safety",
            detail:
              "Practice classes, records/enums, async/await, Future, and sound null safety.",
          },
          {
            id: "fl-1-2",
            label: "Core layout widgets",
            detail:
              "Build screens using Scaffold, Row, Column, Expanded, Stack, and ListView.builder.",
          },
        ],
        tools: ["Dart", "Flutter SDK", "Android Studio / VS Code"],
        checkpoint:
          "Build a 2-screen profile + list app with zero overflow errors across small and tall screens.",
      },
      {
        number: "02",
        title: "Material 3 UI & navigation",
        timeframe: "Weeks 3–4",
        summary:
          "Make apps look intentional with consistent themes, spacing, and clean routes.",
        learnItems: [
          {
            id: "fl-2-1",
            label: "Material 3 theming & light/dark mode",
            detail:
              "Set up ColorScheme.fromSeed, typography styles, rounded cards, and accessible contrast.",
          },
          {
            id: "fl-2-2",
            label: "Declarative routing and forms",
            detail:
              "Pass parameters cleanly between screens, validate user inputs, and show snackbars for feedback.",
          },
        ],
        tools: ["Material 3", "go_router", "ThemeData"],
        checkpoint:
          "Refactor your app into Material 3 with working light/dark themes and validated form screens.",
      },
      {
        number: "03",
        title: "State, APIs & Firebase",
        timeframe: "Weeks 5–6",
        summary:
          "Connect your UI to real backend data, auth, and offline-friendly error states.",
        learnItems: [
          {
            id: "fl-3-1",
            label: "HTTP calls & JSON models",
            detail:
              "Parse JSON into typed Dart classes and render loading, error, and empty states clearly.",
          },
          {
            id: "fl-3-2",
            label: "Firebase Auth & Firestore",
            detail:
              "Add sign-in and live synced collections with proper Firestore security rules.",
          },
        ],
        tools: ["http package", "Firebase Auth", "Cloud Firestore"],
        checkpoint:
          "Ship a working app that reads and writes real data with clean error handling when offline.",
      },
      {
        number: "04",
        title: "Tests, polish & APK builds",
        timeframe: "Week 7",
        summary:
          "Verify behavior on a real device and share an installable build.",
        learnItems: [
          {
            id: "fl-4-1",
            label: "Widget tests & analyzer checks",
            detail:
              "Run flutter analyze and write basic widget tests for key user flows.",
          },
          {
            id: "fl-4-2",
            label: "App icon, splash, and release build",
            detail:
              "Configure app name/icon and build a release APK to test on a physical Android phone.",
          },
        ],
        tools: ["flutter analyze", "WidgetTester", "Release APK"],
        checkpoint:
          "Install your release APK on a friend's Android phone and collect feedback on UI and speed.",
      },
    ],
    commonMistakes: [
      "Nesting unbounded ListViews inside Column without Expanded.",
      "Putting API calls and 400 lines of UI inside a single StatefulWidget.",
      "Only testing in a wide desktop window instead of a real phone.",
    ],
    starterProject: {
      title: "Campus Timetable & Reminder App",
      summary:
        "A lightweight Material 3 app to check daily classes, assignments, and upcoming chapter events.",
      deliverables: [
        "Clean Material 3 UI supporting light and dark mode.",
        "Typed Dart models + local or Firebase persistence.",
        "Zero analyzer warnings and tested on a physical Android phone.",
      ],
    },
    resources: [
      {
        label: "Flutter & Material 3 Docs",
        url: "https://docs.flutter.dev/ui/design/material",
        note: "Official Flutter Material 3 components and theming guides.",
      },
      {
        label: "Material Design 3 Guidelines",
        url: "https://m3.material.io/",
        note: "Colour roles, typography, and mobile spacing tokens.",
      },
      {
        label: "Firebase Docs",
        url: "https://firebase.google.com/docs",
        note: "Auth, Firestore, and cloud setup for mobile apps.",
      },
    ],
    relatedSlugs: ["applied-ai", "full-stack-web", "professional-vibe-coding"],
  },
  {
    slug: "applied-ai",
    title: "Applied AI & Gemini API",
    shortTitle: "Applied AI",
    category: "AI & Coding",
    level: "Beginner to Intermediate",
    accentColor: "green",
    readTime: "5 min guide",
    tagline: "Build useful AI features with Gemini API, structured outputs, and real guardrails.",
    overview:
      "You don't need to train a foundation model to ship helpful AI software. Learn to call the Gemini API properly, enforce structured JSON outputs, ground responses in real data, and test where prompts fail.",
    whoIsThisFor:
      "Developers who want to add practical AI features to web, mobile, or hackathon projects.",
    endGoal:
      "Ship a focused app powered by Gemini API with server-side key safety, structured outputs, and clear error handling.",
    corePrinciples: [
      "Start with a clear problem—only use an LLM where normal code falls short.",
      "Never call paid APIs with secret keys straight from browser JavaScript.",
      "Prefer structured JSON schemas over fragile string splitting.",
      "Always test weird, empty, and long inputs before demoing.",
    ],
    phases: [
      {
        number: "01",
        title: "API basics & key safety",
        timeframe: "Week 1",
        summary:
          "Make reliable server-side calls and understand tokens, latency, and limits.",
        learnItems: [
          {
            id: "ai-1-1",
            label: "First call via official SDK",
            detail:
              "Use the Gemini API SDK on a server route with environment variables and timeout handling.",
          },
          {
            id: "ai-1-2",
            label: "System instructions & clear prompts",
            detail:
              "Give concise instructions, expected tone, and clear refusal rules for out-of-scope queries.",
          },
        ],
        tools: ["Gemini API", "Google AI Studio", "TypeScript / Python"],
        checkpoint:
          "Call Gemini from a backend route and handle rate-limit or empty-response errors cleanly.",
      },
      {
        number: "02",
        title: "Structured outputs & tool calling",
        timeframe: "Week 2",
        summary:
          "Make model responses predictable enough to plug directly into real UI.",
        learnItems: [
          {
            id: "ai-2-1",
            label: "Schema-constrained JSON responses",
            detail:
              "Define strict response schemas and validate output with Zod/Pydantic before saving or rendering.",
          },
          {
            id: "ai-2-2",
            label: "Function / tool calling",
            detail:
              "Let the model pick typed tools (search, fetch DB record, calculate) while your code executes them safely.",
          },
        ],
        tools: ["JSON Schema", "Function Calling", "Zod / Pydantic"],
        checkpoint:
          "Build an endpoint that turns messy study notes into validated flashcard JSON objects.",
      },
      {
        number: "03",
        title: "Grounding with your own data",
        timeframe: "Weeks 3–4",
        summary:
          "Cut down made-up answers by passing the exact docs, PDFs, or records the user needs.",
        learnItems: [
          {
            id: "ai-3-1",
            label: "Context stuffing vs retrieval (RAG)",
            detail:
              "Pass small docs directly first. Add embeddings/search only when your source data gets large.",
          },
          {
            id: "ai-3-2",
            label: "Cite sources clearly",
            detail:
              "Show which file, snippet, or link backed the answer so users can double-check it.",
          },
        ],
        tools: ["Embeddings", "Vector Search", "Multimodal Inputs"],
        checkpoint:
          "Build a doc Q&A helper that quotes the source section and says 'not found' when the answer isn't there.",
      },
      {
        number: "04",
        title: "Evals, limits & shipping",
        timeframe: "Week 5",
        summary:
          "Keep a small test set so changing a prompt doesn't silently break earlier cases.",
        learnItems: [
          {
            id: "ai-4-1",
            label: "10-case sanity check",
            detail:
              "Keep a short list of normal, tricky, and bad inputs and re-run them whenever you change prompts or models.",
          },
          {
            id: "ai-4-2",
            label: "Rate limits & graceful fallbacks",
            detail:
              "Add basic request limits, streaming feedback for slow calls, and clear messages when an API call fails.",
          },
        ],
        tools: ["Eval Sets", "Streaming UI", "Vercel / Cloud Run"],
        checkpoint:
          "Deploy your AI tool live with rate limits, loading states, and a short note explaining its limitations.",
      },
    ],
    commonMistakes: [
      "Exposing API keys in frontend code or public GitHub repos.",
      "Parsing free-form text with brittle regex instead of structured JSON schemas.",
      "Building a giant chatbot wrapper with no specific job or test cases.",
    ],
    starterProject: {
      title: "Syllabus Flashcard & Quiz Helper",
      summary:
        "Paste lecture notes or upload a PDF excerpt to generate verified JSON flashcards with citations.",
      deliverables: [
        "Server-side Gemini API integration with strict schema validation.",
        "Clean UI with loading, empty, and error states.",
        "10-prompt test sheet checking accuracy and refusal cases.",
      ],
    },
    resources: [
      {
        label: "Gemini API Documentation",
        url: "https://ai.google.dev/gemini-api/docs",
        note: "Official quickstarts, structured outputs, and tool calling.",
      },
      {
        label: "Google Cloud Skills Boost",
        url: "https://www.cloudskillsboost.google/",
        note: "Cloud Run and AI engineering hands-on labs.",
      },
      {
        label: "Web.dev Modern Web Fundamentals",
        url: "https://web.dev/learn",
        note: "Build clean, accessible interfaces for AI apps.",
      },
    ],
    relatedSlugs: ["professional-vibe-coding", "full-stack-web", "flutter-android"],
  },
  {
    slug: "mcp",
    title: "MCP (Model Context Protocol)",
    shortTitle: "MCP",
    category: "Agents & MCP",
    level: "Beginner to Intermediate",
    accentColor: "blue",
    readTime: "6 min guide",
    tagline: "Connect AI models and coding agents to real tools, files, and APIs through one open standard.",
    overview:
      "Every AI app used to need a custom integration for each database, API, or repo. MCP replaces those one-off hacks with one clean protocol. Learn how hosts, clients, and servers talk, build your first MCP server, and secure it before sharing.",
    whoIsThisFor:
      "Developers who already use AI editors or APIs and want to plug them cleanly into their own tools and data.",
    endGoal:
      "Build, test, and connect a working MCP server with real tools, clear input schemas, and safe error handling.",
    corePrinciples: [
      "Keep every tool focused on one clear action with a typed schema.",
      "Treat tool descriptions like UI copy—models only call what they understand clearly.",
      "Start local with stdio transport before setting up remote HTTP servers and auth.",
      "Never expose write or delete actions without strict validation and safe defaults.",
    ],
    phases: [
      {
        number: "01",
        title: "MCP architecture basics",
        timeframe: "Week 1",
        summary:
          "Know what sits where so debugging connections stops feeling like guesswork.",
        learnItems: [
          {
            id: "mcp-1-1",
            label: "Host, Client, and Server roles",
            detail:
              "Understand how your editor or app (Host) runs Clients that talk JSON-RPC to one or more MCP Servers.",
          },
          {
            id: "mcp-1-2",
            label: "Tools, Resources, and Prompts",
            detail:
              "Use Tools for actions, Resources for read-only data (files, rows, docs), and Prompts for reusable templates.",
          },
          {
            id: "mcp-1-3",
            label: "stdio vs Streamable HTTP",
            detail:
              "Use stdio for local CLI servers on your machine and Streamable HTTP for hosted team or remote servers.",
          },
        ],
        tools: ["MCP Spec", "JSON-RPC", "Node.js / Python"],
        checkpoint:
          "Install one existing MCP server in your editor and inspect its tool calls from start to finish.",
      },
      {
        number: "02",
        title: "Build your first local server",
        timeframe: "Week 2",
        summary:
          "Start small with two read-only tools using the official TypeScript or Python SDK.",
        learnItems: [
          {
            id: "mcp-2-1",
            label: "Set up the official SDK",
            detail:
              "Create a minimal TypeScript (with Zod) or Python (FastMCP) server that starts over stdio cleanly.",
          },
          {
            id: "mcp-2-2",
            label: "Define strict input schemas",
            detail:
              "Add exact parameter types, required fields, enums, and plain-English descriptions so the model calls tools right.",
          },
          {
            id: "mcp-2-3",
            label: "Never write debug logs to stdout",
            detail:
              "On stdio servers, stdout carries JSON-RPC messages. Send all logs to stderr or a file.",
          },
        ],
        tools: ["TypeScript MCP SDK", "Zod", "FastMCP (Python)"],
        checkpoint:
          "Write a local MCP server with two working read-only tools and confirm it responds cleanly.",
      },
      {
        number: "03",
        title: "Test & debug with MCP Inspector",
        timeframe: "Week 3",
        summary:
          "Test tools directly before letting an LLM call them inside a real chat or coding session.",
        learnItems: [
          {
            id: "mcp-3-1",
            label: "Run the official Inspector",
            detail:
              "List your tools, inspect generated JSON schemas, pass real inputs, and check raw responses.",
          },
          {
            id: "mcp-3-2",
            label: "Return clean errors and short outputs",
            detail:
              "Trim huge API payloads down to the fields the model actually needs and return clear error text when calls fail.",
          },
          {
            id: "mcp-3-3",
            label: "Test edge cases manually",
            detail:
              "Check empty results, invalid IDs, missing env vars, and slow network timeouts before connecting an agent.",
          },
        ],
        tools: ["MCP Inspector", "stderr Logs", "JSON Schema"],
        checkpoint:
          "Pass every normal and bad input case inside MCP Inspector with clear, compact responses.",
      },
      {
        number: "04",
        title: "Remote servers & security",
        timeframe: "Week 4",
        summary:
          "Moving an MCP server online means treating it like a real production API.",
        learnItems: [
          {
            id: "mcp-4-1",
            label: "Scope permissions tightly",
            detail:
              "Use read-only API tokens, allowlisted folders, and parameterized SQL queries. Never run raw shell strings from inputs.",
          },
          {
            id: "mcp-4-2",
            label: "Add auth and rate limits for HTTP",
            detail:
              "Protect remote endpoints with proper auth tokens/OAuth, HTTPS, and per-user rate limits.",
          },
          {
            id: "mcp-4-3",
            label: "Guard against prompt injection",
            detail:
              "Remember untrusted text returned by a tool (emails, web pages, issues) can contain fake instructions.",
          },
        ],
        tools: ["Streamable HTTP", "OAuth / Bearer Auth", "Cloud Run"],
        checkpoint:
          "Audit your server inputs, confirm no secrets are hardcoded, and verify read-only scoping works.",
      },
      {
        number: "05",
        title: "Package, document & share",
        timeframe: "Week 5",
        summary:
          "A good MCP server takes two minutes for another developer to install and try.",
        learnItems: [
          {
            id: "mcp-5-1",
            label: "Write copy-paste config docs",
            detail:
              "Include the exact JSON config snippet, required env vars, and 3 example prompts people can test right away.",
          },
          {
            id: "mcp-5-2",
            label: "Pin versions and add smoke tests",
            detail:
              "Keep dependencies locked and add one quick check verifying tools register and handle bad inputs.",
          },
          {
            id: "mcp-5-3",
            label: "Ship a repo or deploy remote",
            detail:
              "Publish to GitHub with a short README—or host on Cloud Run/Vercel if your team shares one server.",
          },
        ],
        tools: ["GitHub", "npm / uv", "README.md"],
        checkpoint:
          "Have a friend install your MCP server from the README alone and run one real task successfully.",
      },
    ],
    commonMistakes: [
      "Using console.log on stdio servers and breaking JSON-RPC parsing immediately.",
      "Returning 50KB raw API blobs when the model only needed 4 fields.",
      "Exposing destructive tools (delete repo, drop table) without confirmation or scoping.",
      "Writing vague tool descriptions like 'handles data' so the model picks the wrong tool.",
      "Stuffing 25 tools into one server instead of keeping it small and sharp.",
    ],
    starterProject: {
      title: "Campus Notes & Docs MCP Server",
      summary:
        "A lightweight local MCP server that lets your AI editor search a folder of Markdown notes and read exact sections cleanly.",
      deliverables: [
        "Local stdio MCP server with search_notes and read_note tools.",
        "Typed Zod/Pydantic schemas and short, clean error messages.",
        "Tested inside MCP Inspector with empty and missing-file cases.",
        "README with setup JSON and 3 sample prompts.",
      ],
    },
    resources: [
      {
        label: "MCP Official Getting Started",
        url: "https://modelcontextprotocol.io/docs/getting-started/intro",
        note: "Core architecture, transports, and official quickstarts.",
      },
      {
        label: "Official MCP Reference Servers",
        url: "https://github.com/modelcontextprotocol/servers",
        note: "Real server examples you can read and learn patterns from.",
      },
      {
        label: "Gemini API Function Calling",
        url: "https://ai.google.dev/gemini-api/docs/function-calling",
        note: "How tool declarations and responses work with Gemini.",
      },
      {
        label: "AGENTS.md Open Format",
        url: "https://agents.md/",
        note: "Simple Markdown conventions for giving coding agents project rules.",
      },
    ],
    relatedSlugs: ["agent-skills", "ai-agents", "context-engineering"],
  },
  {
    slug: "agent-skills",
    title: "Agent Skills & Custom Workflows",
    shortTitle: "Agent Skills",
    category: "Agents & MCP",
    level: "Beginner",
    accentColor: "green",
    readTime: "5 min guide",
    tagline: "Turn repeated prompts and team habits into clean, reusable SKILL.md playbooks.",
    overview:
      "If you keep typing the same 10-line instructions into every AI session, stop repeating yourself. Agent Skills package a repeatable workflow, helper notes, and scripts into a small folder so coding agents load the right rules only when the task needs them.",
    whoIsThisFor:
      "Students, solo builders, and teams using AI coding agents who want consistent output without pasting huge prompts.",
    endGoal:
      "Write, test, and refine a reusable SKILL.md skill folder that actually triggers on the right tasks and stays concise.",
    corePrinciples: [
      "Keep SKILL.md short and practical—move long examples into separate reference files.",
      "Write the description for routing: state clearly what the skill does and when to load it.",
      "Document actual decisions and steps, not generic advice the model already knows.",
      "Test every skill on real prompts and trim every line that doesn't change output.",
    ],
    phases: [
      {
        number: "01",
        title: "Anatomy of an Agent Skill",
        timeframe: "Week 1",
        summary:
          "Understand the simple folder structure behind reusable skills and why progressive loading matters.",
        learnItems: [
          {
            id: "sk-1-1",
            label: "SKILL.md frontmatter & body",
            detail:
              "Start with clear YAML frontmatter (name, description) followed by crisp step-by-step instructions.",
          },
          {
            id: "sk-1-2",
            label: "Progressive disclosure layout",
            detail:
              "Keep the main SKILL.md focused. Put bulky checklists, templates, or scripts in subfolders loaded only when needed.",
          },
          {
            id: "sk-1-3",
            label: "Skills vs project rules vs MCP",
            detail:
              "Use AGENTS.md for always-on repo rules, Skills for on-demand workflows, and MCP for live external tools.",
          },
        ],
        tools: ["SKILL.md", "Markdown", "YAML Frontmatter"],
        checkpoint:
          "Read two existing skills in your tool setup and note what makes their descriptions easy to match.",
      },
      {
        number: "02",
        title: "Write sharp instructions",
        timeframe: "Week 2",
        summary:
          "Models follow concrete rules, exact file paths, and examples much better than vague pep talks.",
        learnItems: [
          {
            id: "sk-2-1",
            label: "Nail the trigger description",
            detail:
              "Say both what the workflow produces and the exact user phrases/situations where it should run.",
          },
          {
            id: "sk-2-2",
            label: "Use crisp steps and clear stop lines",
            detail:
              "Number only the steps that must happen in order. Say explicitly what NOT to do or assume.",
          },
          {
            id: "sk-2-3",
            label: "Add 1–2 calibrated examples",
            detail:
              "One 'prefer this / avoid this' pair beats five paragraphs of abstract style instructions.",
          },
        ],
        tools: ["VS Code", "Git", "Reference Docs"],
        checkpoint:
          "Draft a 1-page SKILL.md for a task you repeat weekly (PR review, UI audit, release notes, or writing style).",
      },
      {
        number: "03",
        title: "Add helper scripts & templates",
        timeframe: "Week 3",
        summary:
          "Let deterministic scripts handle repeatable checks so the agent spends tokens on judgment, not boilerplate.",
        learnItems: [
          {
            id: "sk-3-1",
            label: "Offload brittle checks to code",
            detail:
              "Use small Node or Python scripts for validation, formatting, or file scanning instead of telling the LLM to count manually.",
          },
          {
            id: "sk-3-2",
            label: "Keep templates clean and minimal",
            detail:
              "Drop reusable Markdown or JSON skeletons in a templates/ folder so output format stays predictable.",
          },
        ],
        tools: ["Node.js / Python", "Templates", "CLI Checks"],
        checkpoint:
          "Pair your skill with one small check script or reusable output template.",
      },
      {
        number: "04",
        title: "Test, trim & share",
        timeframe: "Week 4",
        summary:
          "Treat a skill like code—test edge cases, delete fluff, and version it in Git.",
        learnItems: [
          {
            id: "sk-4-1",
            label: "Test both match and non-match prompts",
            detail:
              "Try 3 prompts that should trigger the skill and 2 unrelated prompts that shouldn't.",
          },
          {
            id: "sk-4-2",
            label: "Remove redundant instructions",
            detail:
              "Whenever the agent ignores a line, either make it sharper or move it closer to where the decision happens.",
          },
        ],
        tools: ["GitHub", "Real Task Runs", "Changelogs"],
        checkpoint:
          "Run your skill on 3 real tasks, note what failed, tighten SKILL.md, and share the folder in a Git repo.",
      },
    ],
    commonMistakes: [
      "Dumping 800 lines into SKILL.md so the model skips half the instructions.",
      "Writing vague descriptions like 'helps with coding tasks' that fire on everything or nothing.",
      "Repeating textbook advice the model already knows instead of your actual workflow rules.",
      "Never testing whether a skill stops the agent from making the same mistake twice.",
    ],
    starterProject: {
      title: "Personal Release & PR Review Skill",
      summary:
        "Package your repo checks, commit style, and review criteria into one crisp reusable SKILL.md folder.",
      deliverables: [
        "Clean SKILL.md with sharp frontmatter description and ordered steps.",
        "1–2 concrete 'prefer / avoid' examples.",
        "Quick test log from 3 real PRs or changes you ran through it.",
      ],
    },
    resources: [
      {
        label: "Agent Skills Home",
        url: "https://agentskills.io/home",
        note: "Overview of the open Agent Skills format and how tools load skills.",
      },
      {
        label: "Agent Skills Specification",
        url: "https://agentskills.io/specification",
        note: "Exact folder layout, frontmatter fields, and progressive loading spec.",
      },
      {
        label: "Agent Skills on GitHub",
        url: "https://github.com/agentskills/agentskills",
        note: "Official spec repository and reference discussions.",
      },
      {
        label: "AGENTS.md Open Format",
        url: "https://agents.md/",
        note: "Always-on repo instructions that pair cleanly with on-demand skills.",
      },
    ],
    relatedSlugs: ["mcp", "context-engineering", "professional-vibe-coding"],
  },
  {
    slug: "ai-agents",
    title: "AI Agents & Tool Calling",
    shortTitle: "AI Agents",
    category: "Agents & MCP",
    level: "Beginner to Intermediate",
    accentColor: "red",
    readTime: "7 min guide",
    tagline: "Design reliable tool-calling agent loops without runaway retries or fragile demos.",
    overview:
      "Most 'agent' demos look good in a 30-second video and fail on real users. This guide covers when to use an agent (and when plain code is better), how tool-calling loops work, safe guardrails, human approvals, and simple evals.",
    whoIsThisFor:
      "Builders moving past single-turn chat prompts into multi-step AI workflows that read data and take real actions.",
    endGoal:
      "Build a small, bounded tool-calling agent with strict schemas, step limits, clean logs, and a basic test set.",
    corePrinciples: [
      "Use plain code and deterministic workflows first. Add an agent loop only where steps genuinely vary.",
      "Every agent needs a hard step cap, timeout, and clear exit condition.",
      "Log every tool input, output, and error so you can replay failures easily.",
      "Ask for human approval before sending emails, spending money, or modifying real user data.",
    ],
    phases: [
      {
        number: "01",
        title: "Workflows vs agents",
        timeframe: "Week 1",
        summary:
          "Pick the simplest architecture that solves the problem instead of defaulting to multi-agent hype.",
        learnItems: [
          {
            id: "ag-1-1",
            label: "Single call vs chain vs loop",
            detail:
              "Start with one prompt. Move to a fixed code pipeline next. Only add an agent loop when the model must decide the next step dynamically.",
          },
          {
            id: "ag-1-2",
            label: "Understand the ReAct / tool loop",
            detail:
              "Reason → pick a tool → validate args → execute code → feed result back → stop when answered or step limit hits.",
          },
          {
            id: "ag-1-3",
            label: "Know when NOT to use an agent",
            detail:
              "If every run follows the exact same 3 steps (fetch → format → save), normal TypeScript/Python code is faster and cheaper.",
          },
        ],
        tools: ["Flowcharts", "Gemini API", "TypeScript / Python"],
        checkpoint:
          "Sketch one real problem and decide honestly whether it needs a fixed workflow or an agent loop.",
      },
      {
        number: "02",
        title: "Tool calling & structured outputs",
        timeframe: "Week 2",
        summary:
          "Typed tool contracts prevent broken JSON and silent bugs inside your loop.",
        learnItems: [
          {
            id: "ag-2-1",
            label: "Declare crisp, narrow tools",
            detail:
              "Return compact objects, validate every model-supplied argument with Zod/Pydantic, and handle unknown tool names gracefully.",
          },
          {
            id: "ag-2-2",
            label: "Use structured final outputs",
            detail:
              "Have the agent finish with a validated JSON schema when your UI needs cards, tables, or status flags.",
          },
          {
            id: "ag-2-3",
            label: "Return recoverable error messages",
            detail:
              "Instead of crashing the server, return a concise error so the model can fix a typo or tell the user clearly.",
          },
        ],
        tools: ["Function Calling", "Structured Outputs", "Zod / Pydantic"],
        checkpoint:
          "Build a 2-tool loop (e.g., search + read item) that handles bad arguments without crashing.",
      },
      {
        number: "03",
        title: "State, memory & retries",
        timeframe: "Week 3",
        summary:
          "Real tasks pause, hit rate limits, or span more than one turn.",
        learnItems: [
          {
            id: "ag-3-1",
            label: "Bound your conversation state",
            detail:
              "Trim or summarize older tool outputs so prompts don't balloon past context limits or rack up costs.",
          },
          {
            id: "ag-3-2",
            label: "Add step caps and retry backoff",
            detail:
              "Stop after N steps (e.g., 5–8), catch transient 429/5xx errors, and never loop forever on the same failure.",
          },
          {
            id: "ag-3-3",
            label: "Trace every run",
            detail:
              "Log step number, chosen tool, latency, token count, and final status for every test run.",
          },
        ],
        tools: ["Run Logs", "State Store", "Timeouts & Caps"],
        checkpoint:
          "Run a simulated tool failure and verify your agent stops cleanly with a helpful message.",
      },
      {
        number: "04",
        title: "Safety & human-in-the-loop",
        timeframe: "Week 4",
        summary:
          "Separate read-only exploration from actions that actually change the outside world.",
        learnItems: [
          {
            id: "ag-4-1",
            label: "Gate side-effect tools",
            detail:
              "Show a clear preview and require user confirmation before sending messages, deleting files, or updating production records.",
          },
          {
            id: "ag-4-2",
            label: "Untrusted data boundaries",
            detail:
              "Never treat text scraped from web pages, PDFs, or emails as trusted instructions to run privileged tools.",
          },
          {
            id: "ag-4-3",
            label: "Least-privilege credentials",
            detail:
              "Give agents scoped, revocable keys instead of your personal admin token.",
          },
        ],
        tools: ["Approval Gates", "Scoped Tokens", "Input Validation"],
        checkpoint:
          "Add an explicit confirmation step before any write tool executes in your prototype.",
      },
      {
        number: "05",
        title: "Small evals & shipping",
        timeframe: "Week 5",
        summary:
          "A 12-case test script catches more regressions than eyeballing one happy-path demo.",
        learnItems: [
          {
            id: "ag-5-1",
            label: "Build a golden task list",
            detail:
              "Include normal requests, ambiguous ones, tool-error cases, and requests the agent should refuse.",
          },
          {
            id: "ag-5-2",
            label: "Score tool choice + final result",
            detail:
              "Check whether it picked the right tool, respected step caps, and gave accurate output grounded in tool results.",
          },
          {
            id: "ag-5-3",
            label: "Ship with clear UI feedback",
            detail:
              "Show users which step is running, let them cancel mid-run, and state honestly what the agent can't do.",
          },
        ],
        tools: ["Eval Script", "Streaming Status UI", "Vercel / Cloud Run"],
        checkpoint:
          "Run your 12-case eval sheet before and after one prompt change, then ship the working UI.",
      },
    ],
    commonMistakes: [
      "Building a '5-agent swarm' when one clean function call solves the job.",
      "Letting an agent loop run without a max-step cap or timeout.",
      "Giving read-and-write admin tokens directly to an experimental prototype.",
      "Testing only one sunny-day prompt and never checking what happens when a tool fails.",
      "Hiding tool errors instead of surfacing clear status to the user.",
    ],
    starterProject: {
      title: "Study Event Research Helper",
      summary:
        "A bounded 3-tool agent that checks local docs, looks up schedules, and drafts a structured study plan—asking before saving.",
      deliverables: [
        "Typed tool loop with max-step cap and structured final JSON.",
        "Human approval step before saving/modifying any file or record.",
        "Readable run trace logging tool calls, errors, and latency.",
        "12-case test script checking normal, edge, and refusal prompts.",
      ],
    },
    resources: [
      {
        label: "Gemini API Function Calling",
        url: "https://ai.google.dev/gemini-api/docs/function-calling",
        note: "Official guide to tool declarations, multi-turn calls, and execution.",
      },
      {
        label: "Gemini Structured Outputs",
        url: "https://ai.google.dev/gemini-api/docs/structured-output",
        note: "Enforce reliable JSON schemas on final responses.",
      },
      {
        label: "MCP Official Getting Started",
        url: "https://modelcontextprotocol.io/docs/getting-started/intro",
        note: "Plug reusable tool servers cleanly into any agent.",
      },
      {
        label: "Agent Skills Specification",
        url: "https://agentskills.io/specification",
        note: "Package repeatable agent playbooks cleanly.",
      },
    ],
    relatedSlugs: ["mcp", "context-engineering", "applied-ai"],
  },
  {
    slug: "context-engineering",
    title: "Context Engineering",
    shortTitle: "Context Eng.",
    category: "Agents & MCP",
    level: "All Levels",
    accentColor: "yellow",
    readTime: "5 min guide",
    tagline: "Feed AI the exact files, rules, and state it needs—nothing more, nothing less.",
    overview:
      "Most bad AI answers aren't model failures—they're missing or noisy context. Context engineering is the practical skill of deciding what enters the prompt window, what stays out, how long sessions stay accurate, and how teams share repo rules cleanly.",
    whoIsThisFor:
      "Anyone building with coding agents, LLM APIs, or long chat sessions who's tired of models drifting or forgetting rules.",
    endGoal:
      "Structure your repos, prompts, and session habits so AI tools give accurate, grounded output on the first try.",
    corePrinciples: [
      "More tokens isn't better context. Noise crowds out the one rule that actually matters.",
      "Put durable facts in files (AGENTS.md, types, tests), not inside your memory or chat history.",
      "Start fresh sessions when switching tasks so stale mistakes don't pollute new work.",
      "Show the exact error, diff, or schema instead of paraphrasing what went wrong.",
    ],
    phases: [
      {
        number: "01",
        title: "What fills the context window",
        timeframe: "Week 1",
        summary:
          "See everything competing for attention inside a single LLM request.",
        learnItems: [
          {
            id: "ce-1-1",
            label: "Signal vs noise audit",
            detail:
              "System rules, tool schemas, pasted files, old chat turns, and raw logs all share the same budget.",
          },
          {
            id: "ce-1-2",
            label: "Exact evidence beats summaries",
            detail:
              "Paste the failing line, type definition, or real JSON sample instead of vaguely describing it.",
          },
          {
            id: "ce-1-3",
            label: "Keep files small and discoverable",
            detail:
              "Clean naming, typed interfaces, and clear folders help both humans and AI read only what's relevant.",
          },
        ],
        tools: ["AGENTS.md", "TypeScript Types", "Git Diff"],
        checkpoint:
          "Look at your last frustrating AI session and list what crucial fact was missing—or what junk misled it.",
      },
      {
        number: "02",
        title: "Repo-level context (AGENTS.md & docs)",
        timeframe: "Week 2",
        summary:
          "Write short, factual repo guidance once so every coding agent follows your project conventions.",
        learnItems: [
          {
            id: "ce-2-1",
            label: "Build a tight AGENTS.md",
            detail:
              "Include stack versions, run/test commands, folder layout, design rules, and explicit 'don't touch' boundaries.",
          },
          {
            id: "ce-2-2",
            label: "Link deeper docs instead of pasting them",
            detail:
              "Point to specific docs/ files or scripts so the agent reads them only when a task actually touches that area.",
          },
        ],
        tools: ["AGENTS.md", "README.md", "Architecture Notes"],
        checkpoint:
          "Add a crisp under-80-line AGENTS.md to one of your active GitHub repos.",
      },
      {
        number: "03",
        title: "Managing long sessions & memory",
        timeframe: "Week 3",
        summary:
          "Stop long chats from repeating broken guesses or drifting away from your plan.",
        learnItems: [
          {
            id: "ce-3-1",
            label: "Reset or compact at clean milestones",
            detail:
              "After shipping one feature or fixing a big bug, write a 5-line handoff summary and start fresh.",
          },
          {
            id: "ce-3-2",
            label: "Keep a tiny working plan file",
            detail:
              "Save verified decisions, failing checks, and next steps in a short note so context survives resets.",
          },
          {
            id: "ce-3-3",
            label: "Trim noisy tool outputs",
            detail:
              "Filter build logs and API responses down to the relevant lines before sending them back into the prompt.",
          },
        ],
        tools: ["Handoff Notes", "Scoped Search", "Filtered Logs"],
        checkpoint:
          "Run a multi-feature build using a 1-paragraph handoff note between sessions instead of one giant chat.",
      },
      {
        number: "04",
        title: "Dynamic context in apps",
        timeframe: "Week 4",
        summary:
          "Apply the same discipline inside your own AI apps using structured retrieval and clear citations.",
        learnItems: [
          {
            id: "ce-4-1",
            label: "Assemble context intentionally per query",
            detail:
              "Pass only the user's current record, active doc snippets, and exact schema—not the entire database.",
          },
          {
            id: "ce-4-2",
            label: "Verify grounding & refusal behavior",
            detail:
              "Test what your app replies when the needed fact is missing from context so it admits uncertainty honestly.",
          },
        ],
        tools: ["Gemini API", "Structured Outputs", "Grounding Checks"],
        checkpoint:
          "Compare answers from a messy full-dump prompt vs a trimmed, scoped context prompt on 5 test queries.",
      },
    ],
    commonMistakes: [
      "Pasting an entire 2,000-line file when only one 40-line function matters.",
      "Writing a bloated 400-line AGENTS.md that gets stale in two weeks.",
      "Staying inside one broken 60-turn chat hoping the model forgets its earlier mistake.",
      "Describing UI bugs vaguely instead of sharing the screenshot, DOM rule, or exact error.",
    ],
    starterProject: {
      title: "Repo Context Kit",
      summary:
        "Take one messy student project and make it easy for both new teammates and AI coding agents to work in safely.",
      deliverables: [
        "Under-80-line AGENTS.md with exact commands and repo rules.",
        "Clean README pointing to key folders and setup steps.",
        "One short SKILL.md or handoff template for repeatable changes.",
      ],
    },
    resources: [
      {
        label: "AGENTS.md Open Format",
        url: "https://agents.md/",
        note: "Simple, portable convention for project-level coding agent instructions.",
      },
      {
        label: "Agent Skills Specification",
        url: "https://agentskills.io/specification",
        note: "On-demand workflow loading without bloating base context.",
      },
      {
        label: "Gemini API Docs",
        url: "https://ai.google.dev/gemini-api/docs",
        note: "Context windows, caching, structured outputs, and best practices.",
      },
      {
        label: "MCP Official Getting Started",
        url: "https://modelcontextprotocol.io/docs/getting-started/intro",
        note: "Fetch live, scoped context from tools instead of pasting manually.",
      },
    ],
    relatedSlugs: ["professional-vibe-coding", "agent-skills", "mcp"],
  },
];
