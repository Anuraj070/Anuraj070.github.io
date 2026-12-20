/* ==========================================================================
   ANURAJ PRAFULLA SATAV — Engineering Editorial × Interactive Research Lab
   Zero dependencies · 100% offline-ready · Zero 404 asset requests
   ========================================================================== */

const EMAIL = "anurajsatav06@gmail.com";

/* --------------------------------------------------------------------------
   Bespoke Illustrative SVG Architecture Schematics (Flagships)
   -------------------------------------------------------------------------- */
const DIAGRAMS = {
  repomind: `
    <svg viewBox="0 0 560 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AST Isolation Score diagram comparing safe leaf node to coupled core hub">
      <defs>
        <pattern id="rmGrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" stroke="var(--diagram-line)" stroke-width="0.7" />
        </pattern>
      </defs>
      <rect width="560" height="280" fill="url(#rmGrid)" />
      <!-- Left: Safe Leaf Node -->
      <rect x="28" y="34" width="224" height="212" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="46" y="60" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--ok)" letter-spacing="1">SAFE LEAF NODE</text>
      <text x="46" y="77" font-family="Inter, sans-serif" font-size="11" fill="var(--text-secondary)">0–1 incoming callers</text>
      <circle cx="140" cy="148" r="24" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5" />
      <text x="140" y="152" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text)">leaf.ts</text>
      <line x1="78" y1="112" x2="120" y2="132" stroke="var(--border-strong)" stroke-width="1.2" stroke-dasharray="3 3" />
      <rect x="52" y="96" width="54" height="22" rx="4" fill="var(--surface)" stroke="var(--border)" />
      <text x="79" y="111" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="var(--text-muted)">page.tsx</text>
      <text x="140" y="216" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--ok)">Isolation Score: HIGH</text>

      <!-- Divider -->
      <line x1="280" y1="48" x2="280" y2="232" stroke="var(--border)" stroke-dasharray="4 4" />

      <!-- Right: Risky Core Hub -->
      <rect x="308" y="34" width="224" height="212" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="326" y="60" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--risk)" letter-spacing="1">COUPLED CORE HUB</text>
      <text x="326" y="77" font-family="Inter, sans-serif" font-size="11" fill="var(--text-secondary)">7+ incoming callers</text>
      <!-- Fan-in edges -->
      <g stroke="var(--risk)" stroke-opacity="0.55" stroke-width="1.2">
        <line x1="354" y1="106" x2="404" y2="138" />
        <line x1="420" y1="98" x2="420" y2="126" />
        <line x1="486" y1="106" x2="436" y2="138" />
        <line x1="348" y1="158" x2="396" y2="152" />
        <line x1="492" y1="158" x2="444" y2="152" />
        <line x1="362" y1="190" x2="404" y2="164" />
        <line x1="478" y1="190" x2="436" y2="164" />
      </g>
      <g fill="var(--surface)" stroke="var(--border)">
        <circle cx="350" cy="104" r="7" /><circle cx="420" cy="96" r="7" /><circle cx="490" cy="104" r="7" />
        <circle cx="344" cy="158" r="7" /><circle cx="496" cy="158" r="7" />
        <circle cx="358" cy="190" r="7" /><circle cx="482" cy="190" r="7" />
      </g>
      <circle cx="420" cy="150" r="24" fill="var(--risk-soft)" stroke="var(--risk)" stroke-width="1.5" />
      <text x="420" y="154" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text)">core.py</text>
      <text x="420" y="216" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--risk)">High Blast Radius</text>
    </svg>`,

  gharsetu: `
    <svg viewBox="0 0 560 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GharSetu planning and standardisation pipeline diagram">
      <defs>
        <pattern id="gsGrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" stroke="var(--diagram-line)" stroke-width="0.7" />
        </pattern>
      </defs>
      <rect width="560" height="280" fill="url(#gsGrid)" />
      <!-- Stage boxes -->
      <rect x="28" y="88" width="112" height="96" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="114" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--accent)">01 INPUT</text>
      <text x="42" y="138" font-family="Space Grotesk, sans-serif" font-size="13" font-weight="600" fill="var(--text)">Plain-text</text>
      <text x="42" y="156" font-family="Space Grotesk, sans-serif" font-size="13" font-weight="600" fill="var(--text)">Repair Brief</text>

      <line x1="140" y1="136" x2="168" y2="136" stroke="var(--accent)" stroke-width="1.5" />
      <polygon points="168,132 176,136 168,140" fill="var(--accent)" />

      <rect x="178" y="64" width="160" height="144" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" stroke-width="1.4" />
      <text x="194" y="90" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--accent)">02 ESTIMATION CORE</text>
      <text x="194" y="114" font-family="Space Grotesk, sans-serif" font-size="13" font-weight="600" fill="var(--text)">Deterministic Scoper</text>
      <g font-family="JetBrains Mono, monospace" font-size="9" fill="var(--text-secondary)">
        <text x="194" y="138">· Plumbing / Electrical</text>
        <text x="194" y="155">· Painting / Carpentry</text>
        <text x="194" y="172">· Waterproofing</text>
        <text x="194" y="191" fill="var(--ok)">Offline-resilient fallback</text>
      </g>

      <line x1="338" y1="136" x2="366" y2="136" stroke="var(--accent)" stroke-width="1.5" />
      <polygon points="366,132 374,136 366,140" fill="var(--accent)" />

      <rect x="376" y="88" width="156" height="96" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="392" y="114" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--accent)">03 OUTPUT</text>
      <text x="392" y="138" font-family="Space Grotesk, sans-serif" font-size="13" font-weight="600" fill="var(--text)">Itemized Scope</text>
      <text x="392" y="156" font-family="Inter, sans-serif" font-size="10.5" fill="var(--text-secondary)">CPWD benchmark ranges</text>

      <!-- Bottom status rail -->
      <rect x="28" y="232" width="504" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="280" y="248" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--text-muted)">PROTOTYPE SCOPE: PLANNING &amp; STANDARDISATION LAYER · DEMO DATA CLEARLY MARKED</text>
    </svg>`,

  ashavani: `
    <svg viewBox="0 0 560 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AshaVani multilingual voice processing pipeline">
      <defs>
        <pattern id="avGrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" stroke="var(--diagram-line)" stroke-width="0.7" />
        </pattern>
      </defs>
      <rect width="560" height="280" fill="url(#avGrid)" />
      <!-- Row 1 -->
      <rect x="28" y="54" width="144" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="78" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--accent)">AUDIO · HI / KN / EN</text>
      <text x="42" y="102" font-family="Space Grotesk, sans-serif" font-size="12.5" font-weight="600" fill="var(--text)">Auto-dB AGC</text>

      <line x1="172" y1="88" x2="202" y2="88" stroke="var(--accent)" stroke-width="1.4" />
      <rect x="204" y="54" width="152" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="218" y="78" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--accent)">16kHz MONO PCM</text>
      <text x="218" y="102" font-family="Space Grotesk, sans-serif" font-size="12.5" font-weight="600" fill="var(--text)">Dual STT Pipeline</text>

      <line x1="356" y1="88" x2="386" y2="88" stroke="var(--accent)" stroke-width="1.4" />
      <rect x="388" y="54" width="144" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="402" y="78" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--accent)">MULTISCRIPT</text>
      <text x="402" y="102" font-family="Space Grotesk, sans-serif" font-size="12.5" font-weight="600" fill="var(--text)">Clinical NLU</text>

      <!-- Turn arrow -->
      <path d="M460 122 L460 156 L100 156 L100 174" stroke="var(--border-strong)" stroke-width="1.3" stroke-dasharray="4 4" fill="none" />

      <!-- Row 2 -->
      <rect x="28" y="176" width="240" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" stroke-width="1.4" />
      <text x="44" y="200" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--ok)">DETERMINISTIC SAFETY</text>
      <text x="44" y="224" font-family="Space Grotesk, sans-serif" font-size="12.5" font-weight="600" fill="var(--text)">MoHFW Danger-Sign Triage</text>

      <line x1="268" y1="210" x2="298" y2="210" stroke="var(--ok)" stroke-width="1.4" />
      <rect x="300" y="176" width="232" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="316" y="200" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--accent)">BARGE-IN READBACK</text>
      <text x="316" y="224" font-family="Space Grotesk, sans-serif" font-size="12.5" font-weight="600" fill="var(--text)">Voice Confirmation Loop</text>
    </svg>`
};

/* --------------------------------------------------------------------------
   Project Data (Single Source of Truth)
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "repomind",
    flagship: true,
    num: "01",
    cat: "hackathon",
    categoryLabel: "Hackathon · Open Source",
    year: "Oct 2026",
    title: "RepoMind",
    subtitle: "Good-First-Issue Matchmaker · AST Isolation Score",
    summary:
      "Inside a 4-person NST Hacktoberfest team building RepoMind (AdiYogeeZ), I contributed the static AST isolation scorer that helps newcomers avoid high-blast-radius core files when choosing their first open-source issue.",
    contribution: "Authored PR #2 (+292 / −40 lines across 4 files): backend scorer compute_isolation_score_meta() plus frontend isolation labels and draft patch UI.",
    tech: "FastAPI · SQLAlchemy Async · TypeScript · Next.js 14 · AST Analysis",
    diagram: "repomind",
    diagramLabel: "FIG. 02 — AST ISOLATION HEURISTIC",
    github: "https://github.com/Anuraj070/AdiYogeeZ",
    live: "https://adiyogeez.vercel.app",
    problem: "First-time contributors frequently pick open-source issues that silently touch heavily imported core modules, causing intimidating regressions and stalled PRs.",
    challenge: "Estimating edit safety statically without executing untrusted repository code or relying solely on LLM intuition.",
    bullets: [
      "Implemented compute_isolation_score_meta() in backend/app/api/routes_contribution.py querying AST Dependency edges stored in SQLite.",
      "Classified target files into safe leaf nodes vs. coupled core hubs based on incoming caller counts.",
      "Updated ContributionAssistantView.tsx, api.ts, and types.ts to surface safety scores and draft Git patch UX."
    ],
    outcome: "Merged as PR #2 into the live 4-person team deployment on Vercel."
  },
  {
    id: "gharsetu",
    flagship: true,
    num: "02",
    cat: "personal",
    categoryLabel: "Product Prototype",
    year: "2026",
    title: "GharSetu",
    subtitle: "Homeowner Repair & Renovation Coordination Platform",
    summary:
      "Translates plain-language home repair issues into itemized, customizable preliminary scopes with indicative CPWD cost benchmarks across five core trades — clearly framed as a pre-pilot planning layer prototype.",
    contribution: "Designed and deployed the full prototype, deterministic offline-resilient scoping engine, benchmark catalog, and milestone tracker UI.",
    tech: "FastAPI · Python 3.11 · Pydantic · SQLite3 · Vanilla JS · Tailwind CSS",
    diagram: "gharsetu",
    diagramLabel: "FIG. 03 — PLANNING & STANDARDISATION FLOW",
    github: "https://github.com/Anuraj070/Ghar-Setu",
    live: "https://gharsetu-5vze.onrender.com",
    problem: "Homeowners struggle with vague repair scopes, repeated contractor site visits, and opaque pricing across plumbing, electrical, painting, waterproofing, and carpentry.",
    challenge: "Keeping preliminary scopes useful and predictable even when external AI APIs are offline or rate-limited.",
    bullets: [
      "Engineered an offline-resilient deterministic estimation core grounded in standard CPWD reference schedules.",
      "Built category filtering, itemized quote-request drawers, and simulated project tracking with honest prototype disclaimers.",
      "Deployed publicly as a live interactive prototype on Render."
    ],
    outcome: "Demonstrates the complete planning & standardisation workflow without claiming live contractor dispatch or payments."
  },
  {
    id: "ashavani",
    flagship: true,
    num: "03",
    cat: "hackathon",
    categoryLabel: "Voice AI Hackathon",
    year: "Build Bengaluru 2.0",
    title: "AshaVani",
    subtitle: "Multilingual Voice Register for Frontline ASHA Workers",
    summary:
      "Zero-touch Hindi, Kannada, and English field register enabling outdoor maternal-health logging with automatic decibel normalization, Indic clinical NLU parsing, deterministic danger-sign triage, and spoken confirmation.",
    contribution: "Built client-side audio gain normalization (16kHz mono PCM WAV), dual STT fallback integration, multi-script parsing, and deterministic MoHFW alert checks.",
    tech: "React 19 · TypeScript · Vite · Tailwind v4 · Gnani.ai Speech · Web Audio API",
    diagram: "ashavani",
    diagramLabel: "FIG. 04 — VOICE PROCESSING PIPELINE",
    github: "https://github.com/Anuraj070/ashavani",
    live: "",
    problem: "Over 1 million frontline ASHA workers manually complete paper registers outdoors across languages and noisy environments.",
    challenge: "Balancing faint outdoor voice capture and multi-script parsing while preventing unsafe AI hallucinations on medical danger signs.",
    bullets: [
      "Real-time Web Audio Auto-dB AGC normalizes faint speech and encodes Float32 PCM to 16kHz mono 16-bit WAV.",
      "Indic clinical NLU parser extracts names, vitals, and danger signs across Devanagari, Kannada, and Latin scripts.",
      "MoHFW triage uses strict deterministic rules (e.g., BP ≥ 140/90 triggers referral alerts) with spoken readback confirmation."
    ],
    outcome: "Complete Build Bengaluru 2.0 submission (Gnani.ai track) with synthetic street/household noise evaluation panel."
  },
  {
    id: "cashfree-sarvam",
    flagship: false,
    cat: "hackathon",
    categoryLabel: "Buildathon · Selection",
    year: "Nov 21, 2026",
    title: "Cashfree × Sarvam AI Buildathon",
    subtitle: "Voice AI agent demo · Selected among 150 from 2,500+ registrants",
    tech: "Sarvam Voice AI · Cashfree Track",
    github: "",
    live: "",
    problem: "Explore how real-time conversational Voice AI can streamline user interactions around Cashfree payment workflows.",
    challenge: "Coordinating live speech latency, agent reliability, and a crisp team demo inside strict hackathon time limits.",
    bullets: [
      "Cleared preliminary screening into the top ~6% (150 selected from 2,500+ registrants) with a team of 5.",
      "Built and demoed a working Voice AI relay agent at the in-person Bengaluru buildathon.",
      "Earned official Cashfree × Sarvam AI Buildathon participation certificate (21 Nov 2026)."
    ],
    outcome: "Did not place among winners; gained real-world hackathon scoping, live debugging, and pitch execution experience."
  },
  {
    id: "worldquant",
    flagship: false,
    cat: "quant",
    categoryLabel: "Quant Research",
    year: "2026",
    title: "WorldQuant BRAIN Research Pipeline",
    subtitle: "Automated Python alpha-mining & diagnostic mutation workflow (private)",
    tech: "Python · REST API · JSONL Logging",
    github: "",
    live: "",
    problem: "Single-expression manual backtesting makes iterating on turnover, drawdown, and correlation gates slow and error-prone.",
    challenge: "Structuring reproducible hypothesis batches and diagnosing failed risk gates without leaking proprietary research.",
    bullets: [
      "Built alpha_miner.py, alpha_generator.py, and brain_client.py with dry-run validation and JSONL logs.",
      "Verified local logs: 71 candidates evaluated, 13 passed gates (best auto-run: 2.17 Sharpe / 1.51 Fitness).",
      "Latest multi-factor batch reached 2.64 Sharpe, 2.28 Fitness, and 15.6% turnover (simulated backtest figures)."
    ],
    outcome: "Raw Fast Expressions, field names, credentials, and internal alpha IDs remain strictly private."
  },
  {
    id: "digital-detective",
    flagship: false,
    cat: "coursework",
    categoryLabel: "Systems Coursework",
    year: "2026",
    title: "The Digital Detective",
    subtitle: "9-mission exploration of IPOS, OS, binary/hex, Git & HTTP/HTTPS",
    tech: "Python · Linux CLI · Git · DNS/HTTP",
    github: "https://github.com/Anuraj070/digital-detective-8443",
    live: "",
    problem: "Develop grounded first-principles fluency in how software runs across hardware, operating systems, and networks.",
    challenge: "Documenting and verifying every system concept with reproducible terminal and Python evidence.",
    bullets: [
      "Completed Missions 0–8 individually covering CLI pipes, POSIX permissions, PIDs, and compiled vs. interpreted execution.",
      "Wrote a Python decimal/binary/hexadecimal converter (reimagined as Lab Instrument 02 above).",
      "Verified DNS lookups, latency checks, and Git branch/PR workflows."
    ],
    outcome: "Public documented repository serving as the systems foundation for this portfolio’s interactive labs."
  },
  {
    id: "dev-wall",
    flagship: false,
    cat: "coursework",
    categoryLabel: "Open Source",
    year: "2026",
    title: "Our Dev Wall",
    subtitle: "First class fork, branch & merged Pull Request contribution",
    tech: "Git · GitHub PR · JSON",
    github: "https://github.com/Anuraj070/our-dev-wall",
    live: "",
    problem: "Practice collaborative open-source contribution workflows safely from scratch.",
    challenge: "Following exact directory conventions, valid JSON schema, and PR review etiquette.",
    bullets: [
      "Forked repository, created students/Anuraj/profile.json, and opened a clean Pull Request.",
      "Established workflow habits later applied in team hackathon PRs."
    ],
    outcome: "First merged open-source Pull Request."
  }
];

/* --------------------------------------------------------------------------
   Chronological Journey Data (Accurate, Verifiable)
   -------------------------------------------------------------------------- */
const JOURNEY = [
  {
    date: "EARLY SEM 1",
    kind: "COMPETITION · ROBOTICS",
    title: "VajraX Mini Robo Soccer 2026",
    context: "My first college event experience, conducted by the VajraX robotics club at Newton School of Technology × S-VYASA.",
    contribution: "Contributed to the overall robot infrastructure build and mechanical/assembly integration.",
    learned: "Hardware leaves zero room for fragile shortcuts; sturdy fundamentals beat last-minute complexity.",
    certId: "robosoccer",
    link: null
  },
  {
    date: "SEM 1",
    kind: "FOUNDATIONS · OPEN SOURCE",
    title: "Digital Detective & First Merged PR",
    context: "Completed 9 independent systems missions (IPOS, CLI, OS permissions, binary/hex, networking) alongside my first class PR on our-dev-wall.",
    contribution: "Authored mission documentation, a Python base converter, and structured student JSON PR.",
    learned: "Understanding processes, encodings, Git history, and HTTP demystifies every framework built on top.",
    certId: null,
    link: { label: "GitHub Repo ↗", href: "https://github.com/Anuraj070/digital-detective-8443" }
  },
  {
    date: "OCT 3, 2026",
    kind: "CONTEST · ALGORITHMS",
    title: "ICPC Asia West Online Round — Amritapuri Region",
    context: "Official participation in the Amrita Vishwa Vidyapeetham online round, paired with ongoing Python competitive programming practice.",
    contribution: "Prepared reusable Python contest patterns via a custom fpdf cheatsheet generator and competed in the online round.",
    learned: "Timed problem solving sharpens invariant thinking and clean edge-case discipline before writing code.",
    certId: "icpc",
    link: null
  },
  {
    date: "OCT 2026",
    kind: "HACKATHON · TEAM OF 4",
    title: "Hacktoberfest @ NST — RepoMind",
    context: "Built an AI-assisted codebase exploration tool with three teammates at Newton School of Technology, Bengaluru.",
    contribution: "Shipped PR #2 (+292 / −40 lines, 4 files): Good-First-Issue Matchmaker with AST Isolation Score and draft patch flow.",
    learned: "Cleanly separating static AST facts from LLM explanations produces far more trustworthy developer tools.",
    certId: null,
    link: { label: "View AdiYogeeZ ↗", href: "https://github.com/Anuraj070/AdiYogeeZ" }
  },
  {
    date: "NOV 21, 2026",
    kind: "SELECTION · TOP 150 / 2,500+",
    title: "Cashfree × Sarvam AI Buildathon",
    context: "Over 2,500 participants registered in prelims; our team of 5 was among the 150 selected for the in-person Bengaluru buildathon.",
    contribution: "Co-built and demoed a unique Voice AI relay agent integrating Sarvam Voice AI around Cashfree workflows.",
    learned: "Did not win — came away with sharper instinct for real-time voice latency, MVP scoping, and live pitching.",
    certId: "cashfree",
    link: null
  },
  {
    date: "DEC 5, 2026",
    kind: "EVENT · HANDS-ON WORKSHOP",
    title: "DevFest Bengaluru 2026 at Google Ananta",
    context: "Ticketed GDG Bangalore hands-on workshop held at Google’s Ananta campus, Mahadevapura, Bengaluru.",
    contribution: "Attended the AI agents workshop using Google Cloud Console, explored platform services, and connected with Bengaluru’s developer community.",
    learned: "Saw firsthand how cloud agent orchestration connects developer tooling, evaluation, and scalable platform services.",
    certId: "google-ananta",
    link: null
  }
];

/* --------------------------------------------------------------------------
   Certificates Archive (Zero 404s: real WebP thumbs -> untouched originals)
   -------------------------------------------------------------------------- */
const ARCHIVE = [
  {
    id: "cashfree",
    cat: "hackathon",
    categoryLabel: "Hackathon · Participation",
    title: "Cashfree × Sarvam AI Buildathon 2026",
    issuer: "Cashfree × Sarvam AI · Bengaluru · 21 Nov 2026",
    thumb: "./assets/certificates/thumbs/cashfree-sarvam.webp",
    full: "./assets/certificates/cashfree-sarvam.jpg",
    pdf: ""
  },
  {
    id: "icpc",
    cat: "competition",
    categoryLabel: "Contest · Participation",
    title: "ICPC Asia West Online Round 2026",
    issuer: "Amritapuri Region · Amrita Vishwa Vidyapeetham · 3 Oct 2026",
    thumb: "./assets/certificates/thumbs/icpc.webp",
    full: "./assets/certificates/icpc.png",
    pdf: "./assets/certificates/icpc.pdf"
  },
  {
    id: "robosoccer",
    cat: "competition",
    categoryLabel: "Competition · Semifinalist",
    title: "Mini Robo Soccer Event 2026",
    issuer: "VajraX Robotics Club · NST × S-VYASA · 2026",
    thumb: "./assets/certificates/thumbs/robosoccer.webp",
    full: "./assets/certificates/robosoccer.jpg",
    pdf: ""
  },
  {
    id: "google-ananta",
    cat: "event",
    categoryLabel: "Registration Confirmation",
    title: "DevFest Bengaluru 2026 — Hands-On Workshop",
    issuer: "GDG Bangalore · Google Ananta, Bengaluru · 5 Dec 2026",
    thumb: "./assets/certificates/thumbs/google-ananta.webp",
    full: "./assets/certificates/google-ananta.jpg",
    pdf: ""
  }
];

const PENDING_RECORDS = [
  { id: "hacktoberfest", title: "Hacktoberfest — RepoMind (PR #2)", note: "Newton School of Technology · Optional certificate image not yet attached." },
  { id: "worldquant", title: "WorldQuant BRAIN Research", note: "Quantitative research log summary · Optional certificate image not yet attached." }
];

const HTTP_STAGES = [
  { name: "DNS", title: "1. DNS Resolution", desc: "A recursive resolver translates the hostname into an IPv4/IPv6 address so packets know where to travel.", detail: "nslookup example.github.io → IP address" },
  { name: "TCP", title: "2. TCP Handshake", desc: "Client and server synchronize sequence numbers via SYN → SYN-ACK → ACK to ensure ordered, reliable delivery.", detail: "Three-way connection setup over port 443" },
  { name: "TLS", title: "3. TLS Encryption", desc: "The server presents its X.509 certificate; both sides negotiate ephemeral symmetric keys for HTTPS privacy.", detail: "Prevents eavesdropping and in-transit tampering" },
  { name: "Request", title: "4. HTTP GET Request", desc: "The browser transmits a structured HTTP request specifying path, protocol version, and headers.", detail: "GET / HTTP/2 · Accept: text/html" },
  { name: "Response", title: "5. Server Response", desc: "The host returns a status code, caching/content headers, and the compressed HTML payload.", detail: "200 OK · Content-Type: text/html; charset=utf-8" },
  { name: "Parse", title: "6. DOM / CSSOM / JS", desc: "HTML constructs the DOM, CSS constructs the CSSOM, and deferred js/main.js wires interactivity without blocking paint.", detail: "Zero build step · inline theme script prevents flash" },
  { name: "Paint", title: "7. Layout & Paint", desc: "Geometry is calculated and composited on the GPU — animating only transform and opacity for steady frame pacing.", detail: "Honors prefers-reduced-motion: reduce" }
];

let toastTimer = null;
let activeLightboxIdx = 0;

/* --------------------------------------------------------------------------
   Toast & Clipboard
   -------------------------------------------------------------------------- */
function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
}

async function copyEmail() {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(EMAIL);
    } else {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    const hint = document.getElementById("copyHint");
    if (hint) {
      hint.textContent = "Copied";
      setTimeout(() => { hint.textContent = "Copy"; }, 1800);
    }
    showToast(`Copied: ${EMAIL}`);
  } catch (e) {
    showToast(EMAIL);
  }
}

/* --------------------------------------------------------------------------
   Hero Signature Visual — Harmonic Signal Study (Illustrative, Lightweight)
   -------------------------------------------------------------------------- */
function initSignalCanvas() {
  const canvas = document.getElementById("signalCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let phase = 0;
  let running = true;
  let rafId = 0;

  function renderFrame() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 520, h = 360;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const gridColor = isLight ? "rgba(15,23,42,0.06)" : "rgba(255,255,255,0.045)";
    const axisColor = isLight ? "rgba(15,23,42,0.16)" : "rgba(255,255,255,0.12)";
    const accent = isLight ? "#0369A1" : "#7DD3FC";
    const accentSoft = isLight ? "rgba(3,105,161,0.22)" : "rgba(125,211,252,0.24)";
    const secondary = isLight ? "rgba(82,82,91,0.35)" : "rgba(161,161,170,0.28)";

    // Precision grid
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 40; y < h; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Center axis
    const cy = h / 2;
    ctx.strokeStyle = axisColor;
    ctx.beginPath(); ctx.moveTo(28, cy); ctx.lineTo(w - 28, cy); ctx.stroke();

    // Sampled vertical stems + composite harmonic curve
    const sampleY = (x, t) => {
      const u = (x - 28) / (w - 56);
      return cy
        - Math.sin(u * Math.PI * 2.8 + t) * 58
        - Math.sin(u * Math.PI * 5.6 - t * 0.65) * 26
        - Math.cos(u * Math.PI * 1.4 + t * 0.3) * 18;
    };

    const envelopeY = (x, t) => {
      const u = (x - 28) / (w - 56);
      return cy - Math.sin(u * Math.PI * 2.1 - t * 0.45) * 44;
    };

    // Secondary reference curve
    ctx.beginPath();
    for (let x = 28; x <= w - 28; x += 4) {
      const y = envelopeY(x, phase);
      if (x === 28) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = secondary;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Discrete stems
    for (let x = 44; x <= w - 44; x += 22) {
      const y = sampleY(x, phase);
      ctx.strokeStyle = accentSoft;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, cy); ctx.lineTo(x, y); ctx.stroke();

      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
    }

    // Primary composite curve
    ctx.beginPath();
    for (let x = 28; x <= w - 28; x += 3) {
      const y = sampleY(x, phase);
      if (x === 28) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Axis ticks
    ctx.fillStyle = isLight ? "rgba(82,82,91,0.55)" : "rgba(161,161,170,0.45)";
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillText("0.0", 30, cy - 8);
    ctx.fillText("π", w / 2 - 4, h - 18);
    ctx.fillText("2π", w - 42, h - 18);
  }

  function loop() {
    if (!running || reduced) { renderFrame(); return; }
    phase += 0.012;
    renderFrame();
    rafId = requestAnimationFrame(loop);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running && !reduced) { cancelAnimationFrame(rafId); loop(); }
    }).observe(canvas);
  }
  window.addEventListener("as-theme-change", renderFrame);
  renderFrame();
  if (!reduced) loop();
}

/* --------------------------------------------------------------------------
   Render Flagship Projects & Supporting Ledger
   -------------------------------------------------------------------------- */
function renderProjects(filter = "all") {
  const flagContainer = document.getElementById("flagshipsContainer");
  const ledgerEl = document.getElementById("projectLedger");
  const countLbl = document.getElementById("ledgerCountLabel");

  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);
  const flagships = filtered.filter((p) => p.flagship);
  const supporting = filtered.filter((p) => !p.flagship);

  flagContainer.style.display = flagships.length ? "grid" : "none";
  flagContainer.innerHTML = flagships.map((p, idx) => `
    <article class="flagship reveal in ${idx % 2 === 1 ? "reverse" : ""}">
      <div class="fs-visual" data-open-proj="${p.id}" role="button" tabindex="0" aria-label="Open architecture details for ${p.title}">
        <div class="fs-visual-top">
          <span class="meta">${p.diagramLabel}</span>
          <span class="meta">ILLUSTRATIVE</span>
        </div>
        <div class="fs-diagram-wrap">${DIAGRAMS[p.diagram]}</div>
      </div>

      <div class="fs-copy">
        <span class="fs-num">${p.num} · ${p.categoryLabel.toUpperCase()} · ${p.year}</span>
        <h3 class="fs-title">${p.title}</h3>
        <p class="fs-subtitle">${p.subtitle}</p>
        <p class="fs-summary">${p.summary}</p>
        <p class="fs-contrib">${p.contribution}</p>
        <p class="fs-tech">${p.tech}</p>
        <div class="fs-links">
          <button type="button" class="fs-action primary" data-open-proj="${p.id}">Case Study →</button>
          ${p.github ? `<a class="fs-action" href="${p.github}" target="_blank" rel="noopener">Source ↗</a>` : ""}
          ${p.live ? `<a class="fs-action" href="${p.live}" target="_blank" rel="noopener">Live Demo ↗</a>` : ""}
        </div>
      </div>
    </article>
  `).join("");

  countLbl.textContent = supporting.length
    ? `SUPPORTING BUILDS (${supporting.length})`
    : "NO SUPPORTING BUILDS IN THIS FILTER";

  ledgerEl.innerHTML = supporting.map((p) => `
    <button type="button" class="pl-row" data-open-proj="${p.id}">
      <span class="pl-cat">${p.categoryLabel} · ${p.year}</span>
      <span class="pl-title">${p.title}<span class="pl-sub">${p.subtitle}</span></span>
      <span class="pl-stack">${p.tech}</span>
      <span class="pl-arrow">Inspect →</span>
    </button>
  `).join("");

  document.querySelectorAll("[data-open-proj]").forEach((el) => {
    const open = () => openProjectDrawer(el.dataset.openProj);
    el.addEventListener("click", open);
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    }
  });
}

function openProjectDrawer(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  document.getElementById("drawerCategory").textContent = `${p.categoryLabel.toUpperCase()} · ${p.year}`;
  document.getElementById("drawerTitle").textContent = p.title;
  document.getElementById("drawerSub").textContent = p.subtitle;

  const links = [
    p.github ? `<a class="btn btn-outline btn-sm" href="${p.github}" target="_blank" rel="noopener">GitHub Source ↗</a>` : "",
    p.live ? `<a class="btn btn-primary btn-sm" href="${p.live}" target="_blank" rel="noopener">Open Live Demo ↗</a>` : ""
  ].filter(Boolean).join("");

  document.getElementById("drawerBody").innerHTML = `
    ${p.diagram ? `<div class="lab-canvas-wrap" style="padding:12px;">${DIAGRAMS[p.diagram]}</div>` : ""}
    <div><h4>Problem</h4><p>${p.problem}</p></div>
    <div><h4>Technical Challenge</h4><p>${p.challenge}</p></div>
    <div><h4>My Personal Contribution</h4><ul>${p.bullets.map((b) => `<li>${b}</li>`).join("")}</ul></div>
    <div><h4>Outcome</h4><p>${p.outcome}</p></div>
    <div><h4>Technologies</h4><p class="mono" style="font-size:0.8rem; color:var(--text);">${p.tech}</p></div>
    ${links ? `<div style="display:flex; gap:10px; flex-wrap:wrap; padding-top:6px;">${links}</div>` : ""}
  `;
  document.getElementById("drawerBackdrop").hidden = false;
}

/* --------------------------------------------------------------------------
   Editorial Chronological Journey + Scroll-Linked Progress Rail
   -------------------------------------------------------------------------- */
function renderJourney() {
  const el = document.getElementById("editorialTimeline");
  el.innerHTML = JOURNEY.map((j, idx) => `
    <li class="et-item ${idx === 0 ? "is-active" : ""}">
      <span class="et-dot" aria-hidden="true"></span>
      <div class="et-meta">
        <span class="meta">${j.date}</span>
        <span class="et-kind">${j.kind}</span>
      </div>
      <h3 class="et-title">${j.title}</h3>
      <p class="et-context">${j.context}</p>
      <dl class="et-details">
        <div><dt>My Contribution</dt><dd>${j.contribution}</dd></div>
        <div><dt>What I Learned</dt><dd>${j.learned}</dd></div>
      </dl>
      <div class="et-actions">
        ${j.certId ? `<button type="button" class="fs-action primary" data-open-cert="${j.certId}">View Evidence ↗</button>` : ""}
        ${j.link ? `<a class="fs-action" href="${j.link.href}" target="_blank" rel="noopener">${j.link.label}</a>` : ""}
      </div>
    </li>
  `).join("");

  el.querySelectorAll("[data-open-cert]").forEach((btn) => {
    btn.addEventListener("click", () => openLightboxById(btn.dataset.openCert));
  });
}

function initScrollEffects() {
  const progressBar = document.getElementById("scrollProgress");
  const header = document.getElementById("siteHeader");
  const timelineWrap = document.getElementById("timelineWrap");
  const timelineProg = document.getElementById("timelineProgress");
  const timelineItems = document.querySelectorAll(".et-item");

  let ticking = false;
  function update() {
    ticking = false;
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 12);

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.transform = `scaleX(${Math.min(1, y / maxScroll).toFixed(4)})`;

    if (timelineWrap && timelineProg) {
      const rect = timelineWrap.getBoundingClientRect();
      const total = Math.max(1, rect.height - 120);
      const progressed = Math.min(1, Math.max(0, (window.innerHeight * 0.52 - rect.top) / total));
      timelineProg.style.transform = `scaleY(${progressed.toFixed(4)})`;

      timelineItems.forEach((item) => {
        const ir = item.getBoundingClientRect();
        item.classList.toggle("is-active", ir.top < window.innerHeight * 0.62);
      });
    }
  }

  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* --------------------------------------------------------------------------
   Systems & Research Lab (3 Interactive Instruments)
   -------------------------------------------------------------------------- */
function initLab() {
  const tabs = document.querySelectorAll(".lab-tab");
  const panes = document.querySelectorAll(".lab-pane");
  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      tabs.forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-selected", "false"); });
      t.classList.add("active");
      t.setAttribute("aria-selected", "true");
      panes.forEach((p) => { p.hidden = p.dataset.pane !== t.dataset.lab; });
    });
  });

  // 01: Live SVG AST Fan-In Graph
  const slider = document.getElementById("astSlider");
  const countEl = document.getElementById("astCallerCount");
  const readout = document.getElementById("astReadout");
  const svg = document.getElementById("astGraphSvg");

  function drawAst(n) {
    countEl.textContent = String(n);
    const score = Math.max(14, Math.min(96, 94 - n * 8));
    let cls = "ast-safe", label = "Leaf Node · Safe for first PR", color = "var(--ok)", note = "Minimal upstream coupling. Low risk of unintended side effects.";
    if (n >= 3 && n <= 6) {
      cls = "ast-warn"; label = "Moderate Coupling · Test Callers"; color = "var(--warn)";
      note = "Several modules depend on this target. Check callers and add unit tests.";
    } else if (n > 6) {
      cls = "ast-risk"; label = "Core Hub · High Blast Radius"; color = "var(--risk)";
      note = "Wide downstream impact across the codebase. Coordinate closely before modifying.";
    }

    readout.innerHTML = `
      <div class="ast-score-line">
        <span class="ast-score-val" style="color:${color};">${score}<span style="font-size:0.95rem;color:var(--text-muted);">/100</span></span>
        <span class="ast-pill ${cls}">${label}</span>
      </div>
      <p style="margin:0; font-size:0.86rem; color:var(--text-secondary);">${note}</p>
    `;

    const cx = 310, cy = 155;
    let edges = "", nodes = "";
    const names = ["auth.py", "routes.py", "cli.py", "worker.py", "index.ts", "api.ts", "hook.ts", "sync.py", "view.tsx", "main.py"];
    for (let i = 0; i < n; i++) {
      const ratio = n === 1 ? 0.5 : i / (n - 1);
      const y = 38 + ratio * 234;
      const x = 68 + Math.sin(ratio * Math.PI) * 32;
      edges += `<path d="M ${x + 36} ${y} C 185 ${y}, 215 ${cy}, ${cx - 46} ${cy}" stroke="${color}" stroke-opacity="0.55" stroke-width="1.35" fill="none" />`;
      nodes += `
        <rect x="${x - 36}" y="${y - 12}" width="72" height="24" rx="5" fill="var(--diagram-node)" stroke="var(--border-strong)" />
        <text x="${x}" y="${y + 3}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--text-secondary)">${names[i]}</text>`;
    }

    const emptyHint = n === 0
      ? `<text x="115" y="159" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text-muted)">0 upstream importers</text>`
      : "";

    svg.innerHTML = `
      ${edges}
      ${nodes}
      ${emptyHint}
      <rect x="${cx - 46}" y="${cy - 26}" width="112" height="52" rx="8" fill="var(--bg-subtle)" stroke="${color}" stroke-width="1.8" />
      <text x="${cx + 10}" y="${cy - 3}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="var(--text)">target.py</text>
      <text x="${cx + 10}" y="${cy + 14}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="${color}">in_degree = ${n}</text>
    `;
  }
  slider.addEventListener("input", () => drawAst(Number(slider.value)));
  drawAst(Number(slider.value));

  // 02: Interactive 8-Bit Toggle Matrix + Base Converter
  let currentByte = 65;
  const bitGrid = document.getElementById("bitGrid");
  const decIn = document.getElementById("convDec");
  const binIn = document.getElementById("convBin");
  const hexIn = document.getElementById("convHex");
  const asciiOut = document.getElementById("convAscii");
  const decOut = document.getElementById("convDecOut");
  const hexOut = document.getElementById("convHexOut");

  function renderByte(val, source) {
    currentByte = val;
    const binStr = val.toString(2).padStart(8, "0");
    if (source !== decIn) decIn.value = String(val);
    if (source !== binIn) binIn.value = binStr;
    if (source !== hexIn) hexIn.value = val.toString(16).toUpperCase().padStart(2, "0");

    const ch = val >= 32 && val <= 126 ? `'${String.fromCharCode(val)}'` : (val <= 127 ? "CTRL" : "EXT");
    asciiOut.textContent = ch;
    decOut.textContent = String(val);
    hexOut.textContent = `0x${val.toString(16).toUpperCase().padStart(2, "0")}`;

    bitGrid.innerHTML = Array.from({ length: 8 }, (_, idx) => {
      const bitPos = 7 - idx;
      const isOn = (val >> bitPos) & 1;
      return `<button type="button" class="bit-cell ${isOn ? "on" : ""}" data-bit="${bitPos}" aria-pressed="${Boolean(isOn)}" aria-label="Toggle bit ${bitPos}">
        <span class="bit-val">${isOn}</span>
        <span class="bit-pos">2^${bitPos}</span>
      </button>`;
    }).join("");

    bitGrid.querySelectorAll("[data-bit]").forEach((btn) => {
      btn.addEventListener("click", () => renderByte(currentByte ^ (1 << Number(btn.dataset.bit)), null));
    });
  }

  decIn.addEventListener("input", () => {
    const raw = decIn.value.trim();
    if (/^\d+$/.test(raw)) {
      const n = parseInt(raw, 10);
      if (n >= 0 && n <= 255) renderByte(n, decIn);
    }
  });
  binIn.addEventListener("input", () => {
    const raw = binIn.value.trim();
    if (/^[01]{1,8}$/.test(raw)) renderByte(parseInt(raw, 2), binIn);
  });
  hexIn.addEventListener("input", () => {
    const raw = hexIn.value.trim().replace(/^0x/i, "");
    if (/^[0-9a-fA-F]{1,2}$/.test(raw)) renderByte(parseInt(raw, 16), hexIn);
  });
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => renderByte(Number(btn.dataset.preset), null));
  });
  renderByte(65, null);

  // 03: HTTP Lifecycle Trace
  let httpIdx = 0;
  const rail = document.getElementById("httpRail");
  const detail = document.getElementById("httpDetail");

  function renderHttp() {
    rail.innerHTML = HTTP_STAGES.map((s, i) => `
      <button type="button" class="http-step ${i === httpIdx ? "active" : ""}" data-hi="${i}">
        <span class="s-idx">0${i + 1}</span>
        <span class="s-name">${s.name}</span>
      </button>
    `).join("");
    const cur = HTTP_STAGES[httpIdx];
    detail.innerHTML = `<h4>${cur.title}</h4><p>${cur.desc}</p><code>${cur.detail}</code>`;
    rail.querySelectorAll("[data-hi]").forEach((b) => {
      b.addEventListener("click", () => { httpIdx = Number(b.dataset.hi); renderHttp(); });
    });
  }
  document.getElementById("httpPrev").addEventListener("click", () => { httpIdx = (httpIdx - 1 + HTTP_STAGES.length) % HTTP_STAGES.length; renderHttp(); });
  document.getElementById("httpNext").addEventListener("click", () => { httpIdx = (httpIdx + 1) % HTTP_STAGES.length; renderHttp(); });
  renderHttp();
}

/* --------------------------------------------------------------------------
   Evidence Archive + Lightbox (Zero 404s!)
   -------------------------------------------------------------------------- */
function renderArchive(filter = "all") {
  const grid = document.getElementById("archiveGrid");
  const list = filter === "all" ? ARCHIVE : ARCHIVE.filter((a) => a.cat === filter);

  grid.innerHTML = list.map((a) => `
    <article class="archive-item" data-open-cert="${a.id}" role="button" tabindex="0" aria-label="Open full-resolution preview for ${a.title}">
      <div class="archive-mat">
        <img src="${a.thumb}" alt="${a.title} — ${a.issuer}" loading="lazy" />
      </div>
      <div class="archive-meta">
        <h3 class="archive-title">${a.title}</h3>
        <span class="meta">${a.categoryLabel}</span>
      </div>
      <p class="archive-issuer">${a.issuer}</p>
    </article>
  `).join("");

  grid.querySelectorAll("[data-open-cert]").forEach((el) => {
    const open = () => openLightboxById(el.dataset.openCert);
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
}

function renderPendingArchive() {
  const wrap = document.getElementById("pendingArchive");
  wrap.innerHTML = PENDING_RECORDS.map((r) => `
    <div class="pending-row">
      <div>
        <strong>${r.title}</strong>
        <span>${r.note}</span>
      </div>
      <label class="pending-upload">
        Preview local file
        <input type="file" accept="image/*" data-pending-id="${r.id}" />
      </label>
    </div>
  `).join("");

  wrap.querySelectorAll("[data-pending-id]").forEach((inp) => {
    inp.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      const rec = PENDING_RECORDS.find((x) => x.id === inp.dataset.pendingId);
      const existing = ARCHIVE.find((x) => x.id === rec.id);
      if (existing) {
        existing.thumb = url;
        existing.full = url;
      } else {
        ARCHIVE.push({
          id: rec.id,
          cat: "hackathon",
          categoryLabel: "Local Preview",
          title: rec.title,
          issuer: "Loaded locally in this browser session (not uploaded).",
          thumb: url,
          full: url,
          pdf: ""
        });
      }
      renderArchive("all");
      showToast("Preview loaded locally");
    });
  });
}

function renderLightbox(idx) {
  activeLightboxIdx = (idx + ARCHIVE.length) % ARCHIVE.length;
  const item = ARCHIVE[activeLightboxIdx];
  document.getElementById("lbCategory").textContent = item.categoryLabel.toUpperCase();
  document.getElementById("lbTitle").textContent = item.title;
  document.getElementById("lbIssuer").textContent = item.issuer;
  document.getElementById("lbBody").innerHTML = `
    <img class="lb-img" src="${item.full}" alt="${item.title}" />
    ${item.pdf ? `<div style="display:flex; justify-content:flex-end;"><a class="btn btn-outline btn-sm" href="${item.pdf}" target="_blank" rel="noopener">Open Original PDF ↗</a></div>` : ""}
  `;
}

function openLightboxById(id) {
  const idx = ARCHIVE.findIndex((a) => a.id === id);
  if (idx < 0) return;
  renderLightbox(idx);
  document.getElementById("lbBackdrop").hidden = false;
}

/* --------------------------------------------------------------------------
   Command Palette
   -------------------------------------------------------------------------- */
const CMD_LIST = [
  { label: "Selected Projects & Ledger", hint: "#projects", run: () => { location.hash = "#projects"; } },
  { label: "Engineering Journey", hint: "#journey", run: () => { location.hash = "#journey"; } },
  { label: "Systems & Research Lab", hint: "#lab", run: () => { location.hash = "#lab"; } },
  { label: "Certificates & Evidence Archive", hint: "#certificates", run: () => { location.hash = "#certificates"; } },
  { label: "View A4 Resume", hint: "resume.html", run: () => window.open("./resume.html", "_blank", "noopener") },
  { label: "Copy Email Address", hint: EMAIL, run: copyEmail },
  { label: "Toggle Dark / Light Theme", hint: "theme", run: () => document.getElementById("themeBtn").click() },
  ...PROJECTS.map((p) => ({ label: `Case Study: ${p.title}`, hint: p.year, run: () => openProjectDrawer(p.id) }))
];

function renderCmd(query = "") {
  const q = query.trim().toLowerCase();
  const list = document.getElementById("cmdList");
  const hits = CMD_LIST.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
  list.innerHTML = hits.length
    ? hits.map((h) => `<li><button type="button" class="cmd-item" data-ci="${CMD_LIST.indexOf(h)}"><span>${h.label}</span><span class="meta">${h.hint}</span></button></li>`).join("")
    : `<li style="padding:14px; font-size:0.86rem; color:var(--text-muted);">No matching items.</li>`;
  list.querySelectorAll("[data-ci]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("cmdBackdrop").hidden = true;
      CMD_LIST[Number(btn.dataset.ci)].run();
    });
  });
}

/* --------------------------------------------------------------------------
   Bootstrap
   -------------------------------------------------------------------------- */
function closeAllOverlays() {
  document.getElementById("drawerBackdrop").hidden = true;
  document.getElementById("lbBackdrop").hidden = true;
  document.getElementById("cmdBackdrop").hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
  // Theme switching
  const themeBtn = document.getElementById("themeBtn");
  const themeMeta = document.getElementById("themeMeta");
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    if (themeMeta) themeMeta.setAttribute("content", next === "light" ? "#FAFAFA" : "#09090B");
    try { localStorage.setItem("as_theme", next); } catch (e) {}
    window.dispatchEvent(new Event("as-theme-change"));
  });

  // Render content
  renderProjects("all");
  renderJourney();
  renderArchive("all");
  renderPendingArchive();
  initLab();
  initSignalCanvas();
  initScrollEffects();

  // Project filters
  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  // Archive filters
  document.querySelectorAll("[data-cfilter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cfilter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderArchive(btn.dataset.cfilter);
    });
  });

  // Email copy
  document.getElementById("copyEmailBtn").addEventListener("click", copyEmail);
  document.getElementById("heroCopyEmail").addEventListener("click", copyEmail);

  // Close overlays
  document.getElementById("drawerClose").addEventListener("click", closeAllOverlays);
  document.getElementById("lbClose").addEventListener("click", closeAllOverlays);
  document.getElementById("lbPrev").addEventListener("click", () => renderLightbox(activeLightboxIdx - 1));
  document.getElementById("lbNext").addEventListener("click", () => renderLightbox(activeLightboxIdx + 1));
  ["drawerBackdrop", "lbBackdrop", "cmdBackdrop"].forEach((id) => {
    document.getElementById(id).addEventListener("click", (e) => { if (e.target.id === id) closeAllOverlays(); });
  });

  // Command palette
  const openCmd = () => {
    const bd = document.getElementById("cmdBackdrop");
    const inp = document.getElementById("cmdInput");
    bd.hidden = false;
    inp.value = "";
    renderCmd("");
    setTimeout(() => inp.focus(), 10);
  };
  document.getElementById("cmdBtn").addEventListener("click", openCmd);
  document.getElementById("cmdInput").addEventListener("input", (e) => renderCmd(e.target.value));

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCmd();
    } else if (e.key === "Escape") {
      closeAllOverlays();
      const drawer = document.getElementById("mobileDrawer");
      if (!drawer.hidden) {
        drawer.hidden = true;
        document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
      }
    } else if (!document.getElementById("lbBackdrop").hidden) {
      if (e.key === "ArrowLeft") renderLightbox(activeLightboxIdx - 1);
      if (e.key === "ArrowRight") renderLightbox(activeLightboxIdx + 1);
    }
  });

  // Mobile nav
  const menuBtn = document.getElementById("menuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  menuBtn.addEventListener("click", () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  mobileDrawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Scrollspy & reveal
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          document.querySelectorAll("[data-nav]").forEach((l) => l.classList.toggle("active", l.dataset.nav === entry.target.id));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

    const rev = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          rev.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => rev.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }
});
