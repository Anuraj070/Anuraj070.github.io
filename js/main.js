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
    id: "worldquant",
    chapterTitle: "Quant",
    cat: "quant",
    categoryLabel: "Quant Research",
    year: "2026",
    title: "WorldQuant BRAIN Research Pipeline",
    subtitle: "From an investment hypothesis to a tested equity signal",
    tech: "Python · BRAIN REST API · JSONL · unittest",
    github: "https://github.com/Anuraj070/worldquant-research",
    sourceLabel: "Research on GitHub",
    live: "",
    problem: "Two signals can look different but pick almost the same stocks. A strong backtest can also depend on a single good period. I wanted to know which ideas added something new and held up over time.",
    challenge: "Testing many variations makes it easy to repeat an experiment or lose track of why a signal failed. I needed a record of every attempt, including rejected candidates.",
    bullets: [
      "I turn a hypothesis into candidate signals, check their syntax and compare them with previous attempts to catch duplicates.",
      "My Python client runs batches through the BRAIN API and logs results in JSONL. It limits simultaneous runs and handles expired sessions without automatically repeating simulations.",
      "I review Sharpe ratio and fitness alongside turnover and drawdown. An offline report compares the full backtest with its most recent two years.",
      "I check how closely a candidate tracks existing signals and use the results to decide which idea to test next."
    ],
    outcome: "I can trace each decision back to a recorded run and revisit a rejected idea without repeating the entire batch.",
    resultsId: "quantResults"
  },
  {
    id: "codeforces",
    chapterTitle: "Codeforces",
    cat: "coursework",
    categoryLabel: "Competitive programming",
    year: "Anuraj77",
    title: "Codeforces",
    subtitle: "Rated contests and practice problems"
  },
  {
    id: "gharsetu",
    chapterTitle: "GharSetu",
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
    preview: "gharsetu",
    diagramLabel: "FIG. 03 — PLANNING & STANDARDISATION FLOW",
    github: "https://github.com/Anuraj070/Ghar-Setu",
    live: "https://gharsetu-5vze.onrender.com",
    problem: "Homeowners struggle with vague repair scopes, repeated contractor site visits, and opaque pricing across plumbing, electrical, painting, waterproofing, and carpentry.",
    challenge: "Keeping preliminary scopes useful and predictable even when external AI APIs are offline or rate-limited.",
    bullets: [
      "Engineered an offline-resilient deterministic estimation core grounded in standard CPWD reference schedules.",
      "Built category filtering, itemized quote-request drawers, and simulated project tracking with honest prototype disclaimers.",
      "Deployed the prototype on Render. The demo can take a minute to start after inactivity."
    ],
    outcome: "Demonstrates the complete planning & standardisation workflow without claiming live contractor dispatch or payments."
  },
  {
    id: "repomind",
    chapterTitle: "RepoMind",
    cat: "hackathon",
    categoryLabel: "Team hackathon",
    year: "Oct 2026",
    title: "RepoMind",
    subtitle: "Good-First-Issue Matchmaker · AST Isolation Score",
    summary:
      "Inside a 4-person NST Hacktoberfest team building RepoMind (AdiYogeeZ), I contributed the static AST isolation scorer that helps newcomers avoid high-blast-radius core files when choosing their first open-source issue.",
    contribution: "Authored PR #2 (+292 / −40 lines across 4 files): backend scorer compute_isolation_score_meta() plus frontend isolation labels and draft patch UI.",
    tech: "FastAPI · SQLAlchemy Async · TypeScript · Next.js 14 · AST Analysis",
    diagram: "repomind",
    diagramLabel: "FIG. 02 — AST ISOLATION HEURISTIC",
    github: "https://github.com/adhithyapandiri-a11y/AdiYogeeZ/pull/2",
    sourceLabel: "Merged PR #2",
    preview: "repomind",
    live: "https://adiyogeez.vercel.app",
    problem: "An issue can look small even when many other files depend on the code that needs editing.",
    challenge: "I needed a way to flag widely used files without running unfamiliar code. I used the dependency graph our team had already built.",
    bullets: [
      "Implemented compute_isolation_score_meta() in backend/app/api/routes_contribution.py querying AST Dependency edges stored in SQLite.",
      "Used incoming references to flag heavily shared files for closer review.",
      "Displayed risk labels and added a draft Git patch workflow to the contribution screen."
    ],
    outcome: "Our four-person team selected two of my ideas and merged my changes in PR #2. The score estimates how many files might be affected. A low count cannot guarantee a safe edit."
  },
  {
    id: "ashavani",
    chapterTitle: "AshaVani",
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
    problem: "ASHA workers need to record field visits across languages, often in noisy surroundings.",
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
    chapterTitle: "Voice AI",
    cat: "hackathon",
    categoryLabel: "Buildathon · Selection",
    year: "Nov 21, 2026",
    title: "Cashfree × Sarvam AI Buildathon",
    subtitle: "Voice AI agent demo · Selected among 150 from 2,500+ registrants",
    tech: "Sarvam Voice AI · Cashfree Track",
    github: "https://github.com/Anuraj070/cashfree-sarvam-voice-agent",
    sourceLabel: "GitHub write-up",
    live: "",
    problem: "Explore how real-time conversational Voice AI can streamline user interactions around Cashfree payment workflows.",
    challenge: "Coordinating live speech latency, agent reliability, and a crisp team demo inside strict hackathon time limits.",
    bullets: [
      "Selected among 150 participants from 2,500+ registrations. I worked on a team of five.",
      "Built and demoed a working Voice AI relay agent at the in-person Bengaluru buildathon.",
      "Earned official Cashfree × Sarvam AI Buildathon participation certificate (21 Nov 2026)."
    ],
    outcome: "Did not place among winners; gained real-world hackathon scoping, live debugging, and pitch execution experience."
  },
  {
    id: "digital-detective",
    chapterTitle: "Detective",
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
    id: "llm-pipeline",
    chapterTitle: "LLM Pipeline",
    cat: "coursework",
    categoryLabel: "AI · Interactive learning",
    year: "2026",
    title: "LLM Pipeline Explorer",
    subtitle: "From text to tokens and sentence embeddings",
    tech: "JavaScript · Transformers.js · MiniLM · Plotly.js",
    github: "https://github.com/Anuraj070/llm-pipeline-explorer-app",
    live: "https://llm-pipeline-explorer-rouge.vercel.app/",
    problem: "Two sentences can share almost no words and still mean the same thing. How can someone see that difference?",
    challenge: "A 3D view loses information. I wanted visitors to explore the plot without confusing distances on screen with the actual similarity scores.",
    bullets: [
      "Built a teaching tokenizer with a vocabulary slider so visitors can see which words keep their IDs as the vocabulary shrinks.",
      "Added two ways to compare sentences, one based on three-character fragments and another using MiniLM in the browser.",
      "Projected vectors into 3D with principal component analysis and ranked sentence pairs by cosine similarity in the original vector space."
    ],
    outcome: "Visitors can enter a sentence, inspect its tokens and compare its three closest matches in both modes without an API key."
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
    kind: "SYSTEMS COURSEWORK",
    title: "The Digital Detective",
    context: "Completed nine systems assignments covering command-line tools, file permissions, number systems and networking.",
    contribution: "I documented each experiment and wrote a Python converter for decimal, binary and hexadecimal numbers.",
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
    contribution: "Our team selected two of my ideas. In PR #2, I implemented dependency scoring and a draft patch workflow.",
    learned: "Cleanly separating static AST facts from LLM explanations produces far more trustworthy developer tools.",
    certId: null,
    link: { label: "View merged PR #2 ↗", href: "https://github.com/adhithyapandiri-a11y/AdiYogeeZ/pull/2" }
  },
  {
    date: "NOV 21, 2026",
    kind: "SELECTION · 150 FROM 2,500+",
    title: "Cashfree × Sarvam AI Buildathon",
    context: "Over 2,500 participants registered in prelims; our team of 5 was among the 150 selected for the in-person Bengaluru buildathon.",
    contribution: "Co-built and demoed a unique Voice AI relay agent integrating Sarvam Voice AI around Cashfree workflows.",
    learned: "Did not win — came away with sharper instinct for real-time voice latency, MVP scoping, and live pitching.",
    certId: "cashfree",
    link: { label: "GitHub write-up ↗", href: PROJECTS.find(p => p.id === "cashfree-sarvam").github }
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
      setTimeout(() => { hint.textContent = "Copy email"; }, 1800);
    }
    showToast(`Copied: ${EMAIL}`);
  } catch (e) {
    showToast(EMAIL);
  }
}

/* --------------------------------------------------------------------------
   Scroll-driven project gallery
   -------------------------------------------------------------------------- */
const workScenes = {
  codeforces: ["Codeforces", "CODEFORCES"],
  repomind: ["RepoMind", "REPO MIND", "RepoMind helps newcomers choose a first issue. I built a score that shows how many other files depend on the code they want to change.", "Team of four", "Our team selected two of my ideas. My merged PR added the score, risk labels and a draft patch workflow. Even a file with few callers can contain critical logic."],
  gharsetu: ["GharSetu", "GHAR SETU", "A homeowner describes a repair, like a leaking tap. My prototype breaks the job into tasks, materials and estimated costs before they request a quote.", "Five trades", "The planner covers plumbing, electrical work, painting, waterproofing and carpentry. If the AI service is down, it estimates costs using rules and CPWD reference rates."],
  ashavani: ["AshaVani", "ASHA VANI", "ASHA workers can dictate a field visit in Hindi, Kannada or English. The register extracts details and reads them back for confirmation.", "Audio pipeline", "I normalized quiet recordings before sending them for transcription. If one speech service fails, the register can switch to a second service."],
  "cashfree-sarvam": ["Cashfree × Sarvam", "VOICE AI", "Our five-person team built a voice agent for payment workflows. It passes spoken requests to the agent and reads the response aloud.", "Live demo", "Selected among 150 participants from over 2,500 registrations. We focused on keeping spoken responses fast."],
  worldquant: ["WorldQuant", "WORLDQUANT", "I research ways to rank stocks on WorldQuant BRAIN. I built a Python pipeline to turn market ideas into signals, backtest them and compare their risks.", "How I screen signals", "I check whether results hold up over time, how often the portfolio trades and how closely a signal tracks ideas I’ve already tested."],
  "digital-detective": ["Digital Detective", "DETECTIVE", "I traced how a computer handles data, from individual bits to an HTTP request, across nine systems assignments.", "From CLI to browser", "My Python number converter became the interactive byte matrix in the Systems Lab."],
  "llm-pipeline": ["LLM Pipeline Explorer", "LLM PIPELINE", "I built a browser experiment that turns text into tokens and plots sentence embeddings in 3D.", "Spelling or meaning?", "Try “The dog is asleep” and “The puppy is napping.” Switch modes to see how the similarity score changes."]
};
let gallery = [];
const track = document.getElementById("track");
const showroom = document.querySelector(".showroom");
const slides = document.getElementById("slides");
const rail = document.querySelector(".chapters");
let scenes = [], activeScene = -1, modelIds = [];

function buildTrack() {
  const section = (id, model, title, label) => ({
    id, model, title, label, el:document.querySelector('[data-chapter="'+id+'"]')
  });
  scenes = [
    { id:"top", model:"workstation", title:"Intro", label:"ANURAJ SATAV", el:document.querySelector(".hero") },
    ...gallery.map((p,i)=>({
      id:i ? "project-"+p.id : "projects", model:p.id, title:p.chapterTitle,
      label:workScenes[p.id][1], el:slides.children[i], project:true
    })),
    section("journey","journey","Journey","JOURNEY"),
    section("lab","lab","Skills & Systems Lab","SYSTEMS LAB"),
    section("certificates","archive","Archive","ARCHIVE"),
    section("contact","contact","Contact","CONTACT")
  ];
  modelIds = scenes.map(s=>s.model);
  track.innerHTML = scenes.map(s=>`<div id="${s.id}"></div>`).join("");
  // Keep direct links to the first project working alongside #projects.
  if (gallery.length) {
    const anchor = document.createElement("div");
    anchor.id = "project-" + gallery[0].id;
    track.children[1].append(anchor);
  }
  rail.innerHTML = scenes.map((s,i)=>`<a href="#${s.id}" data-nav="${s.id}"><span>${String(i+1).padStart(2,"0")}</span>${s.title}</a>`).join("");
  activeScene = -1;
  updateGallery();
}

function goToScene(index, behavior="auto") {
  const stop=track.children[index];
  if(stop) window.scrollTo({top:stop.offsetTop,behavior});
}

function updateGallery() {
  if(!scenes.length) return;
  // All stops share a single distance. The final stop fills the viewport.
  const last=scenes.length-1;
  const distance=track.lastElementChild.offsetTop;
  const progress=Math.max(0,Math.min(last,scrollY*last/Math.max(1,distance)));
  // Fade the intro copy before the workstation moves over it.
  if(progress<=1 || activeScene===0){
    const fade=Math.max(0,Math.min(1,(progress-.22)/.28));
    scenes[0].el.style.setProperty("--intro-alpha",1-fade*fade*(3-2*fade));
  }
  const next=Math.round(progress);
  const scene=scenes[next];
  if(activeScene!==next) {
    activeScene=next;
    scenes.forEach(({el},i)=>{
      el.inert=i!==next;
      el.classList.toggle("current",i===next);
      const link=rail.children[i];
      link.classList.toggle("active",i===next);
      if(i===next) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
    document.querySelector(".work-head").hidden=!scene.project;
    document.querySelector(".work-controls").hidden=next===0;
    document.querySelector(".return-top").hidden=next!==last;
    document.getElementById("position").textContent=String(next+1).padStart(2,"0")+" / "+String(scenes.length).padStart(2,"0");
    document.getElementById("nextWork").disabled=next===last;
    showroom.classList.toggle("inverse",next%2===1);
    document.body.classList.toggle("reverse-palette",next%2===1);
  }
  document.getElementById("scrollProgress").style.transform="scaleX("+progress/last+")";
  window.dispatchEvent(new CustomEvent("scenechange",{detail:{
    label:scene.label,index:next,progress,ids:modelIds
  }}));
}

function renderProjects(filter = "all") {
  gallery = PROJECTS.filter(p => filter === "all" || p.cat === filter);
  slides.innerHTML = gallery.map(p => {
    if(p.id==="codeforces") return codeforces.slide();
    const [title, , intro, heading, note] = workScenes[p.id];
    return `<article class="work" inert>
      <div class="work-story">
        <span class="work-date">${p.categoryLabel} · ${p.year}</span>
        <h3>${title}</h3>
        <p>${intro}</p>
        <div class="fs-links">
          <button class="start" type="button" data-open-proj="${p.id}">Case study ↗</button>
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener">${p.sourceLabel || "Source"} ↗</a>` : ""}
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Demo ↗</a>` : ""}
        </div>
      </div>
      <div class="work-note"><h4>${heading}</h4><p>${note}</p><small>${p.tech}</small></div>
    </article>`;
  }).join("");
  buildTrack();
}
slides.addEventListener("click", e => {
  const button = e.target.closest("[data-open-proj]");
  if (button) openProjectDrawer(button.dataset.openProj);
});
document.getElementById("prevWork").onclick = () => goToScene(activeScene - 1);
document.getElementById("nextWork").onclick = () => goToScene(activeScene + 1);
window.addEventListener("resize",updateGallery);

function openProjectDrawer(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  document.getElementById("drawerCategory").textContent = `${p.categoryLabel.toUpperCase()} · ${p.year}`;
  document.getElementById("drawerTitle").textContent = p.title;
  document.getElementById("drawerSub").textContent = p.subtitle;

  const links = [
    p.github ? `<a class="btn btn-outline btn-sm" href="${p.github}" target="_blank" rel="noopener">${p.sourceLabel || "GitHub Source"} ↗</a>` : "",
    p.live ? `<a class="btn btn-primary btn-sm" href="${p.live}" target="_blank" rel="noopener">Open Live Demo ↗</a>` : ""
  ].filter(Boolean).join("");

  document.getElementById("drawerBody").innerHTML = id==="codeforces" ? codeforces.details() : `
    <div><h4>Project overview</h4><p>${workScenes[p.id][2]}</p></div>
    ${p.diagram ? `<div class="case-diagram">${DIAGRAMS[p.diagram]}</div>` : ""}
    <div><h4>Problem</h4><p>${p.problem}</p></div>
    <div><h4>Technical Challenge</h4><p>${p.challenge}</p></div>
    <div><h4>My contribution</h4><ul>${p.bullets.map((b) => `<li>${b}</li>`).join("")}</ul></div>
    <div><h4>Outcome</h4><p>${p.outcome}</p></div>
    ${p.resultsId ? `<div><h4>Selected experiments</h4>${document.getElementById(p.resultsId).innerHTML}</div>` : ""}
    <div><h4>Technologies</h4><p class="mono" style="font-size:0.8rem; color:var(--text);">${p.tech}</p></div>
    ${p.preview ? `<a class="case-preview" href="./assets/${p.preview}.jpg" target="_blank" rel="noopener"><img src="./assets/${p.preview}.jpg" alt="${p.title} interface" />Enlarge product screenshot ↗</a>` : ""}
    ${links ? `<div style="display:flex; gap:10px; flex-wrap:wrap; padding-top:6px;">${links}</div>` : ""}
  `;
  const drawer = document.getElementById("drawerBackdrop");
  drawer.hidden = false;
  drawer.querySelector(".drawer-panel").scrollTop = 0;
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
  let ticking=false;
  window.addEventListener("scroll",()=>{
    if(ticking) return;
    ticking=true;
    requestAnimationFrame(()=>{ ticking=false; updateGallery(); });
  },{passive:true});
  const journey=document.querySelector("#journeyPanel .chapter-content");
  function updateJourney() {
    const wrap=document.getElementById("timelineWrap").getBoundingClientRect();
    const pct=Math.max(0,Math.min(1,(innerHeight*.55-wrap.top)/Math.max(1,wrap.height-120)));
    document.getElementById("timelineProgress").style.transform="scaleY("+pct+")";
    journey.querySelectorAll(".et-item").forEach(item=>{
      item.classList.toggle("is-active",item.getBoundingClientRect().top<innerHeight*.62);
    });
  }
  journey.addEventListener("scroll",updateJourney,{passive:true});
  showroom.addEventListener("click",e=>{
    const button=e.target.closest("[data-panel],[data-record]");
    if(!button) return;
    if(button.dataset.record) return openLightboxById(button.dataset.record);
    const panel=document.getElementById(button.dataset.panel+"Panel");
    panel.hidden=false;
    const content=panel.querySelector(".chapter-content");
    content.scrollTop=button.hasAttribute("data-end") ? content.scrollHeight : 0;
    if(button.dataset.tool) {
      const tab=panel.querySelector('[data-lab="'+button.dataset.tool+'"]');
      tab.click();
      content.scrollTop=Math.max(0,tab.getBoundingClientRect().top-92);
    }
    updateJourney();
  });
  document.querySelectorAll(".chapter-panel").forEach(panel=>{
    panel.addEventListener("click",e=>{
      if(e.target===panel || e.target.closest("[data-close-panel]")) panel.hidden=true;
    });
  });

  // Keep the scroll position and focus when opening a record over a panel.
  const layers=[...document.querySelectorAll(".backdrop")];
  const previous=new Map();
  let topLayer=null;
  function focusLayer(){
    const active=layers.filter(layer=>!layer.hidden).at(-1);
    const main=document.getElementById("main");
    main.inert=Boolean(active);
    document.getElementById("siteHeader").inert=Boolean(active);
    layers.forEach(layer=>layer.inert=layer!==active);
    if(active===topLayer) return;
    const old=topLayer;
    topLayer=active;
    if(old && old.hidden && previous.has(old)){
      previous.get(old).focus({preventScroll:true});
      previous.delete(old);
    }
    if(active && !active.contains(document.activeElement)){
      previous.set(active,document.activeElement);
      active.querySelector("button,input")?.focus({preventScroll:true});
    }
  }
  const observer=new MutationObserver(focusLayer);
  layers.forEach(layer=>observer.observe(layer,{attributes:true,attributeFilter:["hidden"]}));
  updateGallery();
}

/* --------------------------------------------------------------------------
   Skills & Systems Lab
   -------------------------------------------------------------------------- */
// Component order matches the five pickable parts of the motherboard.
// Pin code excerpts to commits so later edits cannot shift the linked lines.
const skills = [
  {
    name:"Backtesting", part:"Processor", project:"worldquant",
    detail:"I built a Python pipeline to screen equity signals and log successful and rejected backtests.",
    example:"In one screen, 13 of 71 candidates passed my filters. My offline report helps me check whether the results held up over time.",
    linkLabel:"Research results"
  },
  {
    name:"SQL", part:"Memory", project:"gharsetu",
    detail:"I built a SQLite search that combines a category filter with a keyword.",
    example:"The query checks product names, descriptions and tags. I passed search terms as parameters to keep them separate from the SQL.",
    linkLabel:"SQL query",
    url:"https://github.com/Anuraj070/Ghar-Setu/blob/cb1f601d174d52757a92b7dbb96c1081f329dd90/database.py#L547-L561"
  },
  {
    name:"Git workflow", part:"Expansion slots", project:"repomind",
    detail:"I used a fork and a pull request to contribute two features to our team’s repository.",
    example:"PR #2 added a risk label based on how many files depend on a module, plus a way to preview a Git patch.",
    linkLabel:"Merged PR #2", tool:"ast"
  },
  {
    name:"Binary & hex", part:"I/O ports", project:"digital-detective",
    detail:"I wrote a Python converter that displays one decimal number in binary and hexadecimal.",
    example:"Try 42 in the bit matrix. It appears as 00101010 in eight bits and 2A in hexadecimal.",
    linkLabel:"Python converter", tool:"bytes",
    url:"https://github.com/Anuraj070/digital-detective-8443/blob/0828033feab6e058fca16d7b585ab1380580dc0d/mission-05-numbers-data/number_converter.py#L1-L14"
  },
  {
    name:"Embeddings", part:"Chipset", project:"llm-pipeline",
    detail:"I used JavaScript to compare sentence embeddings with cosine similarity.",
    example:"I ranked the five closest pairs using the full vectors. The 3D plot shows a simplified view of those relationships.",
    linkLabel:"Similarity code",
    url:"https://github.com/Anuraj070/llm-pipeline-explorer-app/blob/d10283f5838f39e0520b8f1554d36e3797dd2cb7/index.html#L1333-L1368"
  }
];

function initSkills() {
  const list=document.getElementById("skillList");
  const caseButton=document.getElementById("skillCase");
  const evidence=document.getElementById("skillEvidence");
  const experiments=document.querySelector(".compact-lab");
  const tooltip=document.getElementById("boardTip");
  const part=document.getElementById("skillPart");
  let selected=-1, pinned=-1;
  function select(index) {
    part.classList.toggle("pinned",index===pinned);
    if(index===selected)return;
    selected=index;
    const skill=skills[index];
    Array.from(list.children).forEach((button,i)=>{
      button.setAttribute("aria-pressed",String(i===index));
    });
    document.getElementById("skillDetail").textContent=skill.detail;
    part.textContent=skill.part;
    document.getElementById("skillProject").textContent=workScenes[skill.project][0];
    document.getElementById("skillExample").textContent=skill.example;
    evidence.href=skill.url || PROJECTS.find(p=>p.id===skill.project).github;
    evidence.textContent=skill.linkLabel+" ↗";
    experiments.dataset.tool=skill.tool || "ast";
    window.dispatchEvent(new CustomEvent("skillchange",{detail:index}));
  }
  function pin(index) {
    pinned=pinned===index?-1:index;
    select(index);
    window.dispatchEvent(new CustomEvent("skillpin",{detail:{index,pinned:pinned===index}}));
  }
  document.getElementById("studio").addEventListener("boardcomponent",({detail})=>{
    const {index,commit,x,y}=detail;
    tooltip.hidden=index<0 || commit;
    if(index<0){
      if(pinned>=0)select(pinned);
      return;
    }
    if(commit){
      pin(index);
      return;
    }
    select(index);
    const skill=skills[index];
    tooltip.textContent=skill.part+" · "+skill.name+(index===pinned?" · Unpin":" · Click to pin");
    tooltip.style.left=Math.max(8,Math.min(x+16,innerWidth-tooltip.offsetWidth-8))+"px";
    tooltip.style.top=Math.max(8,y-44)+"px";
  });
  skills.forEach((skill,i)=>{
    const button=document.createElement("button");
    button.type="button";
    button.setAttribute("aria-controls","skillDetail skillProject skillExample skillEvidence skillCase");
    button.innerHTML='<span>0'+(i+1)+'</span>'+skill.name;
    button.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")select(i);});
    button.addEventListener("focus",()=>select(i));
    button.addEventListener("click",()=>pin(i));
    list.append(button);
  });
  list.addEventListener("pointerleave",()=>{
    if(pinned>=0 && !list.contains(document.activeElement))select(pinned);
  });
  caseButton.addEventListener("click",()=>openProjectDrawer(skills[selected].project));
  select(0);
}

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
  { label: "Selected Projects", hint: "#projects", run: () => { location.hash = "#projects"; } },
  { label: "Engineering Journey", hint: "#journey", run: () => { location.hash = "#journey"; } },
  { label: "Skills & Systems Lab", hint: "#lab", run: () => { location.hash = "#lab"; } },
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

  initSkills();
  initLab();

  initScrollEffects();

  // Project filters
  document.querySelectorAll("[data-filter]").forEach(b => b.setAttribute("aria-pressed", String(b.classList.contains("active"))));
  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll("[data-filter]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      renderProjects(btn.dataset.filter);
      goToScene(1, "instant");
      updateGallery();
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
    if(document.querySelector(".backdrop:not([hidden])")) return;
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
      if(!document.querySelector(".backdrop:not(.chapter-panel):not([hidden])")) {
        const panel=document.querySelector(".chapter-panel:not([hidden])");
        if(panel) panel.hidden=true;
      }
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

});
