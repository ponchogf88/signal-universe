/**
 * Canonical CV content for SIGNAL UNIVERSE.
 * Source: modes/career/profile.yaml + resume 2026.
 *
 * AGENT (career apply): overwrite `coverLetter` per vacancy.
 * Optional: drop `application.json` next to this file with the same shape
 * as coverLetter (+ company/role) — it merges on load and wins over defaults.
 *
 * Planet order:
 *   0 MAP → 1 COVER LETTER → 2 Identity → 3 How I Think → 4 Tools
 *   → 5 Path → 6 Education → 7 Skills → 8 Sun/Contact → 9 Beyond
 */
window.SIGNAL_CV = {
  /**
   * FIRST PLANET — personalized cover letter (agent fills this per job).
   * Keep paragraphs short (3–5). Do not invent employers or metrics.
   */
  coverLetter: {
    company: "[Company]",
    role: "[Role title]",
    url: "",
    logo: "",
    greeting: "Dear Hiring Team,",
    paragraphs: [
      "I build AI workflows, automation architectures, and agentic systems that replace manual copy-paste work with measurable pipelines.",
      "My experience as a director in law firms built a deep understanding of legal, administrative, commercial, IT, and cybersecurity processes — a domain edge when automating regulated or high-stakes work, while my day-to-day craft is agents, orchestration, and product shipping.",
      "I would welcome the chance to walk through live demos of systems I have shipped and discuss how I can contribute to this role.",
    ],
    closing: "Best regards,",
    signoff: "Jesús Alfonso Gutiérrez Flores",
    contactLine: "Monterrey, MX",
  },

  identity: {
    name: "Jesús Alfonso Gutiérrez Flores",
    display: "Jesús Alfonso Gutiérrez Flores",
    shortName: "Jesús Gutiérrez",
    roles: [
      "AI Workflow Engineer",
      "Legal Tech",
      "Software Dev/Ops",
      "App Design and Programming",
      "Automation Orchestrer",
      "Agentic Systems Builder 💻 🎮 🤖",
    ],
    tagline:
      "Builder of AI workflows, automation architectures, and agentic systems. Product shipping + multi-model LLM ops. Legal-process fluency as domain advantage — not pure litigation.",
    location: "Monterrey, MX · Puerto Vallarta · Remote worldwide",
    base: "Monterrey, MX",
    relocation: "Yes",
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "English", level: "Professional / Advanced" },
      { name: "Italian", level: "Intermediate" },
    ],
    openTo: ["Remote worldwide", "Hybrid LATAM", "Contract / full-time", "Equity-friendly startups"],
    summaryBullets: [
      "Ships agentic pipelines, Make/n8n factories, and multi-model LLM orchestration",
      "Product builder: WhatsOrb (Expo/Supabase), LegalClaro (SaaS + Stripe)",
      "Ops + growth systems for consulting and Portal System (lead-to-assets)",
      "Domain edge: legal/process/compliance for regulated and B2B workflows",
    ],
    stackHighlight: [
      "Python", "Make.com", "n8n", "Claude / Gemini / Grok / Ollama",
      "Expo", "Supabase", "Stripe", "GCP / AWS", "Notion",
    ],
    email: "jesus.alfonso@gutierrezconsultores.net",
    web: "https://gutierrezconsultores.base44.app",
  },

  howIThink: {
    title: "HOW I THINK",
    tag: "// 03 MY MIND",
    subtitle: "Operating system behind the work",
    models: [
      { label: "Systems thinking", note: "Map process → automation surface before coding" },
      { label: "Fast pattern recognition", note: "See loops, bottlenecks, and leverage points" },
      { label: "Persistence", note: "Ship through ambiguity and incomplete specs" },
      { label: "Persuasion", note: "Align clients, teams, and stakeholders" },
      { label: "Order", note: "Protocols, stages, trackers, clean handoffs" },
      { label: "Algorithm love", note: "Agents, draft→review loops, measurable pipelines" },
      { label: "System design", note: "Architecture and constraints first" },
    ],
  },

  /**
   * Knowledge Stack — 6 rain columns (3 left · 3 right).
   * Tag: Operation Control · Title: Knowledge Stack
   * src = full-color logo URL when possible; fallback = simple-icons mono on brand color.
   * plate = iOS-dark app icon background.
   */
  knowledgeControl: {
    title: "Knowledge Stack",
    tag: "Operation Control",
    /** Center card bullets — ordered pillars (one under another) */
    bullets: [
      "Agents",
      "Dev/Ops",
      "Cloud",
      "Build",
      "Design",
      "Collab",
    ],
    columns: [
      {
        id: "ai",
        name: "AI / Agents",
        short: "Agents",
        items: [
          { name: "Grok", tip: "xAI Grok · real-time reasoning", src: "https://api.iconify.design/simple-icons:x.svg?color=%23FFFFFF", plate: "#0a0a0a", letter: "G" },
          { name: "Claude", tip: "Anthropic Claude agents · code · review", src: "https://cdn.simpleicons.org/claude/D4A27F", plate: "#1a1410" },
          { name: "GPT / OpenAI", tip: "OpenAI GPT · tools · vision", src: "https://api.iconify.design/simple-icons:openai.svg?color=%23FFFFFF", plate: "#111827" },
          { name: "Gemini", tip: "Google Gemini multi-modal", src: "https://cdn.simpleicons.org/googlegemini/8E75B2", plate: "#12101a" },
          { name: "Qwen", tip: "Alibaba Qwen models", src: "https://cdn.simpleicons.org/qwen/FF6A00", plate: "#1a1008" },
          { name: "DeepSeek", tip: "DeepSeek reasoning models", src: "https://cdn.simpleicons.org/deepseek/4D6BFE", plate: "#0c1224" },
          { name: "Mistral", tip: "Mistral / Mixtral", src: "https://cdn.simpleicons.org/mistralai/F7D046", plate: "#14120a" },
          { name: "Perplexity", tip: "Perplexity research agents", src: "https://cdn.simpleicons.org/perplexity/20B8CD", plate: "#061416" },
          { name: "Copilot", tip: "GitHub Copilot", src: "https://cdn.simpleicons.org/githubcopilot/FFFFFF", plate: "#0d1117" },
          { name: "Cursor", tip: "Cursor AI IDE", src: "https://cdn.simpleicons.org/cursor/FFFFFF", plate: "#0a0a0a" },
          { name: "Codex", tip: "OpenAI Codex / code agents", src: "https://api.iconify.design/simple-icons:openai.svg?color=%2374AA9C", plate: "#0f1412", letter: "Cx" },
          { name: "Ollama", tip: "Local inference · no cloud key", src: "https://cdn.simpleicons.org/ollama/FFFFFF", plate: "#0a0a0a" },
          { name: "Hugging Face", tip: "Models · datasets · spaces", src: "https://cdn.simpleicons.org/huggingface/FFD21E", plate: "#1a1608" },
          { name: "Accio", tip: "Accio AI shopping / research agent", plate: "#1a0a14", letter: "Ac", accent: "#FF4D8D" },
          { name: "Antigravity", tip: "Antigravity agentic workflows", plate: "#0a1020", letter: "AG", accent: "#60A5FA" },
          { name: "Replicate", tip: "Hosted model runs", src: "https://cdn.simpleicons.org/replicate/FFFFFF", plate: "#0a0a0a" },
          { name: "ElevenLabs", tip: "Voice synthesis agents", src: "https://cdn.simpleicons.org/elevenlabs/FFFFFF", plate: "#0a0a0a" },
          { name: "v0", tip: "v0 UI generation", plate: "#0a0a0a", letter: "v0", accent: "#FFFFFF" },
          { name: "Windsurf", tip: "Windsurf AI editor", plate: "#06201a", letter: "Ws", accent: "#2DD4BF" },
          { name: "Manus", tip: "Manus agent platform", plate: "#140a1a", letter: "M", accent: "#C084FC" },
        ],
      },
      {
        id: "dev",
        name: "Dev/Ops",
        short: "Dev/Ops",
        items: [
          { name: "Python", tip: "Pipelines · agents · glue", src: "https://api.iconify.design/logos:python.svg", plate: "#0f172a", multi: true },
          { name: "TypeScript", tip: "Typed apps", src: "https://api.iconify.design/logos:typescript-icon.svg", plate: "#0c1524", multi: true },
          { name: "JavaScript", tip: "Product surfaces", src: "https://api.iconify.design/logos:javascript.svg", plate: "#14120a", multi: true },
          { name: "React", tip: "UI · Expo web", src: "https://api.iconify.design/logos:react.svg", plate: "#0a1418", multi: true },
          { name: "Next.js", tip: "Full-stack React", src: "https://cdn.simpleicons.org/nextdotjs/FFFFFF", plate: "#0a0a0a" },
          { name: "Expo", tip: "WhatsOrb mobile", src: "https://cdn.simpleicons.org/expo/FFFFFF", plate: "#000020" },
          { name: "Node.js", tip: "Services · APIs", src: "https://api.iconify.design/logos:nodejs-icon.svg", plate: "#0a140c", multi: true },
          { name: "Docker", tip: "Packaged runtimes", src: "https://api.iconify.design/logos:docker-icon.svg", plate: "#0a1420", multi: true },
          { name: "Git", tip: "Version control", src: "https://api.iconify.design/logos:git-icon.svg", plate: "#1a0c08", multi: true },
          { name: "GitHub", tip: "Repos · CI · source of truth", src: "https://cdn.simpleicons.org/github/FFFFFF", plate: "#0d1117" },
          { name: "Linux", tip: "Servers · shell ops", src: "https://cdn.simpleicons.org/linux/FCC624", plate: "#101008" },
          { name: "Bash", tip: "Scripts · automation", src: "https://cdn.simpleicons.org/gnubash/4EAA25", plate: "#0a140c" },
          { name: "VS Code", tip: "Daily IDE", src: "https://api.iconify.design/logos:visual-studio-code.svg", plate: "#0a1420", multi: true },
          { name: "Postman", tip: "API testing", src: "https://api.iconify.design/logos:postman-icon.svg", plate: "#1a0c08", multi: true },
          { name: "GraphQL", tip: "Typed APIs", src: "https://api.iconify.design/logos:graphql.svg", plate: "#1a0a14", multi: true },
          { name: "Prisma", tip: "ORM · schema", src: "https://cdn.simpleicons.org/prisma/FFFFFF", plate: "#0a0a0a" },
          { name: "PostgreSQL", tip: "Primary SQL", src: "https://api.iconify.design/logos:postgresql.svg", plate: "#0a1420", multi: true },
          { name: "MongoDB", tip: "Document store", src: "https://api.iconify.design/logos:mongodb-icon.svg", plate: "#0a140c", multi: true },
          { name: "Redis", tip: "Cache · queues", src: "https://api.iconify.design/logos:redis.svg", plate: "#1a0808", multi: true },
          { name: "Rust", tip: "Perf-critical tools", src: "https://cdn.simpleicons.org/rust/FFFFFF", plate: "#0a0a0a" },
        ],
      },
      {
        id: "cloud",
        name: "Cloud / Infra",
        short: "Cloud",
        items: [
          { name: "Google Cloud", tip: "GCP · deploy · AI APIs", src: "https://api.iconify.design/logos:google-cloud.svg", plate: "#0c1420", multi: true },
          { name: "AWS", tip: "Amazon Web Services", src: "https://api.iconify.design/logos:aws.svg", plate: "#14120a", multi: true },
          { name: "Azure", tip: "Microsoft Azure", src: "https://api.iconify.design/logos:microsoft-azure.svg", plate: "#0a1420", multi: true },
          { name: "Vercel", tip: "Frontend ship", src: "https://cdn.simpleicons.org/vercel/FFFFFF", plate: "#0a0a0a" },
          { name: "Netlify", tip: "Static + edge", src: "https://cdn.simpleicons.org/netlify/00C7B7", plate: "#061412" },
          { name: "Cloudflare", tip: "CDN · workers · DNS", src: "https://api.iconify.design/logos:cloudflare-icon.svg", plate: "#1a1008", multi: true },
          { name: "Firebase", tip: "Auth · realtime", src: "https://api.iconify.design/logos:firebase.svg", plate: "#141008", multi: true },
          { name: "Supabase", tip: "Auth · db · edge", src: "https://cdn.simpleicons.org/supabase/3FCF8E", plate: "#061410" },
          { name: "Stripe", tip: "Payments · LegalClaro", src: "https://cdn.simpleicons.org/stripe/635BFF", plate: "#0c0a1a" },
          { name: "Kubernetes", tip: "Orchestration", src: "https://api.iconify.design/logos:kubernetes.svg", plate: "#0a1420", multi: true },
          { name: "Terraform", tip: "Infra as code", src: "https://api.iconify.design/logos:terraform-icon.svg", plate: "#0a1020", multi: true },
          { name: "DigitalOcean", tip: "Droplets · apps", src: "https://cdn.simpleicons.org/digitalocean/0080FF", plate: "#061018" },
          { name: "Heroku", tip: "PaaS deploys", src: "https://cdn.simpleicons.org/heroku/430098", plate: "#100818" },
          { name: "Railway", tip: "Modern PaaS", src: "https://cdn.simpleicons.org/railway/FFFFFF", plate: "#0a0a0a" },
          { name: "Render", tip: "Services · jobs", src: "https://cdn.simpleicons.org/render/46E3B7", plate: "#061410" },
          { name: "Fly.io", tip: "Edge VMs", src: "https://cdn.simpleicons.org/flydotio/7B3FE4", plate: "#10081a" },
        ],
      },
      {
        id: "build",
        name: "Build / No-code",
        short: "Build",
        items: [
          { name: "n8n", tip: "Self-host orchestration", src: "https://cdn.simpleicons.org/n8n/EA4B71", plate: "#1a0a10" },
          { name: "Make", tip: "Portal System content factories", src: "https://cdn.simpleicons.org/make/6D00CC", plate: "#10081a" },
          { name: "Zapier", tip: "Integration glue", src: "https://cdn.simpleicons.org/zapier/FF4A00", plate: "#1a0c08" },
          { name: "Framer", tip: "Prototypes · motion", src: "https://cdn.simpleicons.org/framer/0055FF", plate: "#060a1a" },
          { name: "Webflow", tip: "Visual sites", src: "https://cdn.simpleicons.org/webflow/4353FF", plate: "#080a1a" },
          { name: "Bubble", tip: "No-code apps", src: "https://cdn.simpleicons.org/bubble/1B6EF3", plate: "#061018" },
          { name: "Airtable", tip: "Flexible bases", src: "https://cdn.simpleicons.org/airtable/18BFFF", plate: "#061018" },
          { name: "Retool", tip: "Internal tools", src: "https://cdn.simpleicons.org/retool/3D3D3D", plate: "#121212" },
          { name: "Base44", tip: "App surfaces", plate: "#0a1020", letter: "B44", accent: "#38BDF8" },
          { name: "Lovable", tip: "AI app builder", plate: "#1a0a12", letter: "Lv", accent: "#FB7185" },
          { name: "Bolt", tip: "Bolt.new shipping", plate: "#0a0a0a", letter: "Bt", accent: "#FBBF24" },
          { name: "Replit", tip: "Cloud IDE · agents", src: "https://cdn.simpleicons.org/replit/F26207", plate: "#1a0c08" },
          { name: "Notion AI", tip: "Knowledge + agents", src: "https://cdn.simpleicons.org/notion/FFFFFF", plate: "#0a0a0a" },
          { name: "Glide", tip: "App from sheets", src: "https://cdn.simpleicons.org/glide/11CCE4", plate: "#061416" },
        ],
      },
      {
        id: "design",
        name: "Design / Creative",
        short: "Design",
        items: [
          { name: "Figma", tip: "UI systems", src: "https://api.iconify.design/logos:figma.svg", plate: "#141018", multi: true },
          { name: "Canva", tip: "Fast creative", src: "https://cdn.simpleicons.org/canva/00C4CC", plate: "#061416" },
          { name: "Photoshop", tip: "Image production", src: "https://api.iconify.design/logos:adobe-photoshop.svg", plate: "#061018", multi: true },
          { name: "Illustrator", tip: "Vector / brand", src: "https://api.iconify.design/logos:adobe-illustrator.svg", plate: "#1a1000", multi: true },
          { name: "After Effects", tip: "Motion", src: "https://api.iconify.design/logos:adobe-after-effects.svg", plate: "#10081a", multi: true },
          { name: "Premiere", tip: "Video edit", src: "https://api.iconify.design/logos:adobe-premiere.svg", plate: "#10081a", multi: true },
          { name: "Adobe", tip: "Creative suite", src: "https://cdn.simpleicons.org/adobe/FF0000", plate: "#1a0808" },
          { name: "Midjourney", tip: "Image gen", plate: "#0a0a14", letter: "MJ", accent: "#A78BFA" },
          { name: "Runway", tip: "Video gen", plate: "#0a0a0a", letter: "Rw", accent: "#FFFFFF" },
          { name: "DALL·E", tip: "OpenAI images", src: "https://api.iconify.design/simple-icons:openai.svg?color=%23FFFFFF", plate: "#111827" },
          { name: "Stable Diffusion", tip: "Open image models", plate: "#0a1018", letter: "SD", accent: "#67E8F9" },
          { name: "Spline", tip: "3D product UI", src: "https://cdn.simpleicons.org/spline/0055FF", plate: "#060a1a" },
          { name: "Blender", tip: "3D assets", src: "https://api.iconify.design/logos:blender.svg", plate: "#141008", multi: true },
          { name: "Rive", tip: "Interactive motion", src: "https://cdn.simpleicons.org/rive/1D1D1D", plate: "#121212" },
        ],
      },
      {
        id: "collab",
        name: "Collab / Knowledge",
        short: "Collab",
        items: [
          { name: "Notion", tip: "Ops OS · wikis · tasks", src: "https://cdn.simpleicons.org/notion/FFFFFF", plate: "#0a0a0a" },
          { name: "Obsidian", tip: "Second brain · graph", src: "https://cdn.simpleicons.org/obsidian/7C3AED", plate: "#10081a" },
          { name: "Jira", tip: "Delivery tracking", src: "https://cdn.simpleicons.org/jira/0052CC", plate: "#061018" },
          { name: "Linear", tip: "Issue tracking", src: "https://cdn.simpleicons.org/linear/5E6AD2", plate: "#0c0e1a" },
          { name: "Asana", tip: "Project management", src: "https://cdn.simpleicons.org/asana/F06A6A", plate: "#1a0c0c" },
          { name: "Trello", tip: "Kanban boards", src: "https://cdn.simpleicons.org/trello/0052CC", plate: "#061018" },
          { name: "Atlassian", tip: "Team suite", src: "https://cdn.simpleicons.org/atlassian/0052CC", plate: "#061018" },
          { name: "Slack", tip: "Team signal", src: "https://api.iconify.design/logos:slack-icon.svg", plate: "#140a14", multi: true },
          { name: "Discord", tip: "Community ops", src: "https://cdn.simpleicons.org/discord/5865F2", plate: "#0c0e1a" },
          { name: "Google", tip: "Docs · Sheets · Drive", src: "https://api.iconify.design/logos:google-icon.svg", plate: "#101010", multi: true },
          { name: "Meta", tip: "WhatsApp Business APIs", src: "https://api.iconify.design/logos:meta-icon.svg", plate: "#061018", multi: true },
          { name: "WhatsApp", tip: "Client messaging automation", src: "https://cdn.simpleicons.org/whatsapp/25D366", plate: "#06140c" },
          { name: "LinkedIn", tip: "Career surface", src: "https://cdn.simpleicons.org/linkedin/0A66C2", plate: "#061018" },
          { name: "Telegram", tip: "Bots · alerts", src: "https://cdn.simpleicons.org/telegram/26A5E4", plate: "#061018" },
          { name: "Gmail", tip: "Inbox automation", src: "https://api.iconify.design/logos:google-gmail.svg", plate: "#1a0808", multi: true },
          { name: "Calendar", tip: "Scheduling systems", src: "https://api.iconify.design/logos:google-calendar.svg", plate: "#0a1420", multi: true },
          { name: "Miro", tip: "Whiteboards", src: "https://cdn.simpleicons.org/miro/FFD02F", plate: "#141008" },
          { name: "Loom", tip: "Async video", src: "https://cdn.simpleicons.org/loom/625DF5", plate: "#0c0a1a" },
        ],
      },
    ],
  },

  /** @deprecated use knowledgeControl — kept for agents that still read operatingSurface */
  get operatingSurface() {
    return {
      layers: (this.knowledgeControl && this.knowledgeControl.columns) || [],
    };
  },


  path: {
    title: "Path · shipped systems",
    systems: [
      {
        name: "WhatsOrb",
        icon: "💬",
        iconSrc: "https://cdn.simpleicons.org/whatsapp/25D366",
        problem: "Messaging product needs real mobile + backend, not a mockup",
        agents: "AI-assisted workflows inside product",
        stack: "Expo · React Native · Supabase · TypeScript",
        value: "Shipped auth + data layer + mobile architecture",
      },
      {
        name: "LegalClaro",
        icon: "⚖️",
        iconSrc: "https://api.iconify.design/mdi:scale-balance.svg?color=%23A5B4FC",
        problem: "Legal knowledge trapped in billable hours",
        agents: "Productized delivery + checkout",
        stack: "Supabase · Stripe · Netlify · JS",
        value: "Consulting IP → SaaS payments path",
      },
      {
        name: "Portal System",
        icon: "🏪",
        iconSrc: "https://api.iconify.design/mdi:storefront-outline.svg?color=%23FBBF24",
        problem: "Local businesses lose leads on WhatsApp; content is manual",
        agents: "WhatsApp agents + content factory",
        stack: "Make.com · Meta · Notion · Python",
        value: "End-to-end content, leads, client delivery automation",
      },
      {
        name: "Core Ops / Dev",
        icon: "⚙️",
        iconSrc: "https://api.iconify.design/mdi:cog-outline.svg?color=%2367E8F9",
        problem: "Offline ops, landing pages, and networking hand-built every time",
        agents: "Stage orchestration + auto landings / networking assets",
        stack: "Grok Build · Python · Apify",
        value: "Ecommerce · social automation · SEO",
      },
      {
        name: "Gutiérrez Consulting",
        icon: "🏛️",
        iconSrc: "https://api.iconify.design/mdi:briefcase-outline.svg?color=%23C4B5FD",
        problem: "Consulting delivery scattered across tools with no shared OS",
        agents: "Client ops, proposals, legaltech productization",
        stack: "Python · LLMs · Notion · Make",
        value: "One consulting stack for deals, delivery, and product IP",
      },
      {
        name: "AI Opportunity Engine",
        icon: "🚀",
        iconSrc: "https://api.iconify.design/mdi:rocket-launch-outline.svg?color=%23FB7185",
        problem: "Job search + deal proposals are copy-paste hell",
        agents: "career-ai-automation + gc2-business-deals (score → draft → review)",
        stack: "Python · Ollama/LLMs · YAML profiles · trackers",
        value: "Tailored CV packages + commercial proposals from one engine",
      },
      {
        name: "Multi-model content / research agents",
        icon: "🧠",
        iconSrc: "https://api.iconify.design/mdi:brain.svg?color=%2334D399",
        problem: "Vendor lock-in + manual research/content loops",
        agents: "Draft → review across Claude / Gemini / Grok / Ollama",
        stack: "LLMs · skills · Make · Notion",
        value: "Reusable agent workflows for content, proposals, ops",
      },
    ],
    experience: [
      {
        title: "Founder / Builder — AI Systems, Automation & Legaltech",
        org: "Gutiérrez Consulting · Portal System",
        period: "2024 – Present",
        bullets: [
          "Design automation architectures and agentic workflows for consulting and agencies",
          "Ship WhatsApp agents, Make content factories, landings, reporting",
          "Integrate multi-model LLMs into production-style ops",
          "Productize domain knowledge (LegalClaro, pipelines)",
        ],
      },
      {
        title: "Legal Director — process + tech transformation",
        org: "VALProyectos y Desarrollos, S.A. de C.V.",
        period: "Feb 2024 – Present",
        bullets: [
          "Align commercial/financial ops with contracts via digital tooling",
          "Recovery strategies on large commercial portfolios with automation mindset",
          "Legal-IT collaboration: protocols, risk matrices, automation hooks",
        ],
      },
      {
        title: "Corporate / Civil / Commercial Deputy Director",
        org: "MC Despacho Jurídico y Fiscal",
        period: "2020 – 2024",
        bullets: [
          "Legal process efficiency and automation (~20% cost reduction 2021–2024)",
          "Complex commercial agreements; operational legal systems for scale",
          "International client work with process reliability focus",
        ],
      },
    ],
    impact: [
      "Recovery / debt strategies on portfolios > 100 MDP (legal-ops context)",
      "~20% cut in legal/admin process cost via redesign + automation (2021–2024)",
      "Ships multi-model agent workflows and productized systems",
    ],
  },

  education: {
    title: "Education",
    degrees: [
      {
        school: "U-ERRE",
        detail: "Computer Systems Engineering (2020–2023)",
        focus: "Systems",
        icon: "💻",
        iconSrc: "https://api.iconify.design/mdi:laptop.svg?color=%2367E8F9",
      },
      {
        school: "U-ERRE",
        detail: "Master in Business Law (2017–2019)",
        focus: "Business law",
        icon: "⚖️",
        iconSrc: "https://api.iconify.design/mdi:scale-balance.svg?color=%23A78BFA",
      },
      {
        school: "UANL",
        detail: "B.A. International Relations (2005–2010)",
        focus: "IR / trade",
        icon: "🌍",
        iconSrc: "https://api.iconify.design/mdi:earth.svg?color=%2334D399",
      },
      {
        school: "UAD",
        detail: "Master in Civil and Family Law (2023–2025)",
        focus: "Civil law",
        icon: "📜",
        iconSrc: "https://api.iconify.design/mdi:gavel.svg?color=%23FBBF24",
      },
    ],
    plates: [
      {
        provider: "Coursera / university",
        name: "AI & Law / digital transformation",
        focus: "AI · legaltech",
        icon: "🎓",
        iconSrc: "https://cdn.simpleicons.org/coursera/0056D2",
      },
      {
        provider: "Google",
        name: "Cloud & AI fundamentals track",
        focus: "Cloud · AI",
        icon: "☁️",
        iconSrc: "https://cdn.simpleicons.org/google/4285F4",
      },
      {
        provider: "IBM / Microsoft",
        name: "AI fundamentals & developer tracks",
        focus: "AI · tools",
        icon: "🧠",
        iconSrc: "https://cdn.simpleicons.org/ibm/052FAD",
      },
      {
        provider: "HC Training",
        name: "Litigation techniques / digital evidence",
        focus: "Evidence · process",
        icon: "🔎",
        iconSrc: "https://api.iconify.design/mdi:magnify-scan.svg?color=%23FB7185",
      },
      {
        provider: "Judiciary Institute NL",
        name: "New amparo / civil procedures",
        focus: "Procedure",
        icon: "🏛️",
        iconSrc: "https://api.iconify.design/mdi:bank.svg?color=%23C4B5FD",
      },
      {
        provider: "Investorhouse",
        name: "Stock market levels 1–3",
        focus: "Markets",
        icon: "📈",
        iconSrc: "https://api.iconify.design/mdi:chart-line.svg?color=%23FBBF24",
      },
    ],
  },

  skills: {
    title: "Skills constellation",
    hard: [
      "Python", "JavaScript / TypeScript", "Shell / macOS", "Linux",
      "Make.com", "n8n", "Zapier", "Webhooks",
      "Claude", "Gemini", "Grok / xAI", "Ollama",
      "Expo / React Native", "Supabase", "Stripe", "GCP", "AWS",
      "Git / GitHub", "Notion", "Obsidian", "Jira",
      "WhatsApp Business APIs", "Agent orchestration",
    ],
    soft: [
      "Systems thinking",
      "Fast pattern recognition",
      "Persistence under ambiguity",
      "Persuasion / stakeholder alignment",
      "Order / protocol design",
      "Product judgment",
      "Bilingual EN–ES delivery",
    ],
    families: [
      { name: "Thinking", nodes: ["Systems", "Patterns", "Order"] },
      { name: "Influence", nodes: ["Persuasion", "Teams", "Clients"] },
      { name: "Code", nodes: ["Python", "JS/TS", "Shell"] },
      { name: "Agents", nodes: ["LLMs", "Draft-review", "Tools"] },
      { name: "Build", nodes: ["Make", "Expo", "Supabase"] },
    ],
  },

  contact: {
    title: "Contact Me",
    photo: "assets/orbs/profile_cv_hd.png",
    /** Hello loop video (square file is cropped to circle in CSS) */
    video: "assets/orbs/hello_profile_eng.mp4",
    videoWebm: "assets/orbs/hello_profile_eng.webm",
    base: "Monterrey, MX",
    remote: "Remote worldwide · PV flex",
    email: "l.jagf87@gmail.com",
    phone: "+52 814 005 0088",
    whatsapp: "https://wa.me/8140050088",
    web: "https://gutierrezconsultores.base44.app",
    amda: "https://amda.base44.app",
    linkedin: "https://www.linkedin.com/in/jesusgutierrezf87/",
    github: "https://github.com/ponchogf88",
    githubHandle: "ponchogf88",
    facebook: "https://www.facebook.com/ponchogf88",
    discord: "https://discord.com/users/ponchogf88",
    relocation: "Yes",
    bilingual: "EN · ES",
    status: "👤",
    age: "37 years",
    zodiac: "♌",
    references: ["Kristian Cantú", "Karla Chapa V."],
  },
};
