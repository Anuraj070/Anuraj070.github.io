/* ==========================================================================
   anuraj.satav — Interactive Semester 1 Portfolio Controller
   Plain ES6+ · Zero dependencies · Offline-ready for viva
   ========================================================================== */

const EMAIL = "anurajsatav06@gmail.com";

const SNAPSHOT_TABS = {
  overview: [
    ["student", "Anuraj Prafulla Satav"],
    ["institute", "NST × S-VYASA Bengaluru"],
    ["program", "B.Tech CSE (AI/ML) · Sem 1"],
    ["focus", "Systems · Applied AI · Quant"],
    ["github", "github.com/Anuraj070"]
  ],
  exposures: [
    ["01_robotics", "VajraX Robo Soccer (Semifinal)"],
    ["02_hackathon", "Hacktoberfest · RepoMind PR #2"],
    ["03_buildathon", "Cashfree × Sarvam (150/2,500+)"],
    ["04_google", "DevFest BLR @ Google Ananta"],
    ["bonus_cp", "ICPC Asia West Online Round"]
  ],
  quant: [
    ["platform", "WorldQuant BRAIN (Alphas)"],
    ["auto_evals", "71 evaluated · 13 passed gates"],
    ["batch_peak", "2.64 Sharpe · 2.28 Fitness"],
    ["turnover", "15.6% on top candidate"],
    ["policy", "Formulas & IDs kept private"]
  ]
};

const JOURNEY = [
  {
    id: "robosoccer",
    num: "01",
    short: "RoboSoccer",
    badge: "1st Exposure · Robotics",
    date: "VajraX Club · NST × S-VYASA",
    title: "Mini Robo Soccer 2026 — Semifinalist",
    desc: "My very first college event experience, conducted by our robotics club VajraX. We built a competitive soccer robot as a team, reaching the semifinals before bowing out — and earned our first college certificate.",
    points: [
      ["My contribution:", "Overall robot infrastructure build and mechanical/assembly integration."],
      ["Outcome:", "Reached the semifinals; earned official VajraX participation certificate."],
      ["Key lesson:", "Under pressure, sturdy wiring and reliable hardware beats fancy last-minute features."]
    ],
    certId: "robosoccer",
    links: []
  },
  {
    id: "hacktoberfest",
    num: "02",
    short: "Hacktoberfest",
    badge: "2nd Exposure · Hackathon",
    date: "NST Bengaluru · Team of 4",
    title: "Hacktoberfest — RepoMind (AdiYogeeZ)",
    desc: "My first software hackathon at Newton School of Technology, Bengaluru, collaborating with 3 friends on RepoMind — an intelligent codebase explorer and open-source onboarding tool.",
    points: [
      ["My exact PR:", "Merged PR #2 (+292 / −40 lines across 4 files) building the Good-First-Issue Matchmaker."],
      ["Technical core:", "compute_isolation_score_meta() counts incoming AST dependency callers to flag safe leaf files vs. risky core hubs."],
      ["Frontend UX:", "Updated ContributionAssistantView.tsx, api.ts, and types.ts with isolation scores and draft Git patch support."]
    ],
    certId: "hacktoberfest",
    links: [
      { label: "GitHub Repo ↗", href: "https://github.com/Anuraj070/AdiYogeeZ" },
      { label: "Live Demo ↗", href: "https://adiyogeez.vercel.app" }
    ]
  },
  {
    id: "cashfree",
    num: "03",
    short: "Cashfree × Sarvam",
    badge: "3rd Exposure · Top 150 / 2,500+",
    date: "Nov 21, 2026 · Bengaluru · Team of 5",
    title: "Cashfree × Sarvam AI Buildathon",
    desc: "Out of over 2,500 participants registered in prelims, only 150 were selected for the in-person hackathon — and our group of 5 made it in to build and demo a unique Cashfree × Sarvam Voice AI relay experience.",
    points: [
      ["Selection:", "Top ~6% (150 selected from 2,500+ preliminary registrations)."],
      ["What we built:", "Voice AI relay AI agent demo combining Cashfree workflows with Sarvam Voice AI."],
      ["Takeaway:", "Didn’t win, yet gained authentic experience pitching, debugging live voice latency, and shipping under deadline."]
    ],
    certId: "cashfree",
    links: []
  },
  {
    id: "google",
    num: "04",
    short: "Google Ananta",
    badge: "4th Exposure · DevFest BLR",
    date: "Dec 5, 2026 · Mahadevapura, Bengaluru",
    title: "DevFest Bengaluru 2026 at Google Ananta",
    desc: "Attended a ticketed hands-on workshop hosted by GDG Bangalore inside Google’s Ananta campus in Bengaluru — learning how to build AI agents using Google Cloud Console and exploring Google platform services.",
    points: [
      ["Hands-on lab:", "Walked through building AI agents with Google Cloud Console and platform services."],
      ["Campus experience:", "Explored Google’s Ananta office, networked with developers, and picked up exclusive event swag."],
      ["Verified proof:", "KonfHub registration confirmation attached (Booking ID visible only in image)."]
    ],
    certId: "google-ananta",
    links: []
  },
  {
    id: "quant-icpc",
    num: "05",
    short: "Quant & ICPC",
    badge: "Ongoing Research & CP",
    date: "WorldQuant BRAIN · Amritapuri Region",
    title: "Alpha Mining & Competitive Programming",
    desc: "Outside events, I research quantitative equity alphas on WorldQuant BRAIN using an automated Python simulation pipeline, and practice Python competitive programming — participating in the ICPC Asia West Online Round 2026 (Amritapuri Region).",
    points: [
      ["WorldQuant BRAIN:", "Automated alpha miner logged 71 evaluated candidates (13 gate-passed; 2.64 peak Sharpe in latest batch). Raw formulas withheld."],
      ["ICPC (Oct 3, 2026):", "Official participation in ICPC Asia West Online Round 2026 — Amritapuri Region (Amrita Vishwa Vidyapeetham)."],
      ["CP tooling:", "Built a personal Python ICPC Quick-Reference Cheatsheet PDF generator (fpdf)."]
    ],
    certId: "icpc",
    links: []
  }
];

const PROJECTS = [
  {
    id: "gharsetu",
    cat: "personal",
    badge: "Personal · Live Prototype",
    year: "2026",
    title: "GharSetu (घर सेतु)",
    sub: "Home Repair & Renovation Coordination Platform",
    desc: "Converts plain-language repair problems into itemized preliminary scopes with CPWD reference cost benchmarks across 5 trades (Plumbing, Electrical, Painting, Waterproofing, Carpentry).",
    stack: ["FastAPI", "Python", "SQLite3"],
    github: "https://github.com/Anuraj070/Ghar-Setu",
    live: "https://gharsetu-5vze.onrender.com",
    problem: "Homeowners face vague scopes, repeated site visits, and opaque pricing when coordinating local repair trades.",
    arch: `Homeowner Request ─► Trade Detection ─► Deterministic Estimator (CPWD)\n                                                │\nRender Prototype ◄── SQLite3 Demo Store ◄── Itemized Scope & Tracker`,
    bullets: [
      "Built the conversational scoper and offline-resilient deterministic estimation core.",
      "Created benchmark lookup tables, quote-request drawer, and milestone tracker UI.",
      "Clearly scoped as a pre-pilot planning-layer prototype with illustrative demo data."
    ],
    viva: "Highlight the offline fallback estimator (works even if external AI APIs drop) and honest prototype scoping."
  },
  {
    id: "repomind",
    cat: "hackathon",
    badge: "Hacktoberfest · PR #2",
    year: "Oct 2026",
    title: "RepoMind (AdiYogeeZ)",
    sub: "Good-First-Issue Matchmaker with AST Isolation Score",
    desc: "Core contribution inside a 4-person NST Hacktoberfest team: PR #2 (+292 / −40 lines across 4 files) using AST dependency edges to score beginner-safety on open GitHub issues.",
    stack: ["FastAPI", "TypeScript", "AST Analysis"],
    github: "https://github.com/Anuraj070/AdiYogeeZ",
    live: "https://adiyogeez.vercel.app",
    problem: "Beginners often pick open-source issues that silently touch heavily imported core files, risking regressions.",
    arch: `GitHub Issue ─► Target Files ─► AST Dependency Table\n                                       │\nContributor UI ◄── Safety Score ◄── Incoming Caller Count`,
    bullets: [
      "Authored compute_isolation_score_meta() in backend/app/api/routes_contribution.py.",
      "Updated ContributionAssistantView.tsx, api.ts, and types.ts with isolation labels and draft patch flow.",
      "Merged cleanly as PR #2 into the team’s live Vercel deployment."
    ],
    viva: "Always state clearly which 4 files were YOUR commit vs. what teammates built (3D graph, embeddings)."
  },
  {
    id: "cashfree-sarvam",
    cat: "hackathon",
    badge: "Top 150 / 2,500+",
    year: "Nov 21, 2026",
    title: "Cashfree × Sarvam AI Buildathon",
    sub: "AI Agent & Voice Relay Demo (Team of 5)",
    desc: "Cleared competitive prelims (150 selected from 2,500+ registrants) to build and demo a unique voice-powered Cashfree AI agent using Sarvam Voice AI in Bengaluru.",
    stack: ["Sarvam Voice AI", "Cashfree Track", "Live Demo"],
    github: "",
    live: "",
    problem: "Reduce friction in payment-related user interactions through real-time conversational Voice AI.",
    arch: `User Speech ─► Sarvam Voice AI Relay ─► Agent Logic ─► Live Demo UI`,
    bullets: [
      "Selected in top ~6% (150 / 2,500+) alongside 4 teammates.",
      "Shipped and presented a working voice relay AI agent demo during the buildathon.",
      "Certified participation in the Bengaluru Buildathon (21 Nov 2026)."
    ],
    viva: "Focus on real-time latency trade-offs, demo scoping under deadline, and lessons learned."
  },
  {
    id: "ashavani",
    cat: "hackathon",
    badge: "Build Bengaluru 2.0",
    year: "Gnani.ai Track",
    title: "AshaVani (आशा-वाणी)",
    sub: "Multilingual Voice Register for ASHA Workers",
    desc: "Zero-touch Hindi, Kannada, and English voice field register featuring Web Audio Auto-dB AGC, Gnani.ai Prisma STT, Indic clinical NLU, MoHFW triage, and Nalini TTS confirmation.",
    stack: ["React 19", "TypeScript", "Web Audio API"],
    github: "https://github.com/Anuraj070/ashavani",
    live: "",
    problem: "Frontline ASHA workers manually fill 10+ paper registers outdoors across languages and noisy environments.",
    arch: `Mic Audio ─► Auto-dB AGC (16kHz WAV) ─► Gnani Prisma STT\n                                              │\nVoice Loop ◄── Nalini TTS ◄── MoHFW Triage ◄── Clinical NLU`,
    bullets: [
      "Encodes Float32 PCM to 16kHz mono 16-bit WAV with automatic gain boost for faint speech.",
      "Extracts vitals across Devanagari, Kannada, and Latin scripts via clinicalParser.ts.",
      "Deterministic MoHFW danger-sign alerts (no hallucinated prescriptions)."
    ],
    viva: "Explain why deterministic threshold rules beat LLMs for medical emergency triage."
  },
  {
    id: "wq-alpha",
    cat: "quant",
    badge: "Quantitative Research",
    year: "WorldQuant BRAIN",
    title: "Automated Alpha Mining Pipeline",
    sub: "Hypothesis Batching & Diagnostic Mutation (Private)",
    desc: "Local Python automation pipeline evaluating equity alpha hypotheses against Sharpe, Fitness, Turnover, and Drawdown gates. Raw expressions and internal IDs intentionally kept private.",
    stack: ["Python", "REST API", "Quant Finance"],
    github: "",
    live: "",
    problem: "Manual expression backtesting is slow and repetitive when iterating on turnover and correlation gates.",
    arch: `Hypothesis Batch ─► Syntax Dry-Run ─► Simulation API\n                                            │\nJSONL Logs ◄── Diagnostic Mutator ◄── Risk Gates`,
    bullets: [
      "71 candidates evaluated automatically; 13 passed threshold gates (best auto-run Sharpe 2.17 / Fitness 1.51).",
      "Latest multi-factor research batch reached 2.64 Sharpe, 2.28 Fitness, and 15.6% turnover.",
      "No proprietary formulas, field names, or credentials exposed publicly."
    ],
    viva: "Define Sharpe ratio (risk-adjusted return), turnover (cost drag), and sector neutralization in one crisp sentence each."
  },
  {
    id: "digital-detective",
    cat: "coursework",
    badge: "Systems & AI · 9 Missions",
    year: "2026",
    title: "The Digital Detective",
    sub: "IPOS, OS, Binary/Hex Converter, Git & HTTP/DNS",
    desc: "Nine documented systems missions exploring computer fundamentals, CLI pipes, POSIX permissions, compiled vs. interpreted languages, number-base conversion, and networking.",
    stack: ["Python", "Linux CLI", "HTTP/DNS"],
    github: "https://github.com/Anuraj070/digital-detective-8443",
    live: "",
    problem: "Build first-principles intuition about how software executes on hardware, OS, and networks.",
    arch: `Input ─► CPU/RAM ─► OS (PIDs, rwx) ─► Binary/Hex/UTF-8 ─► Git & HTTP/HTTPS`,
    bullets: [
      "Completed and committed Missions 0–8 independently with verification notes.",
      "Wrote a Python decimal/binary/hex converter (live twin in the Systems Lab above).",
      "Tested DNS (nslookup), latency (ping), and GitHub Pull Request workflows."
    ],
    viva: "Pair this with the HTTP/HTTPS Lifecycle Stepper and Base Converter right inside your live viva demo."
  },
  {
    id: "dev-wall",
    cat: "coursework",
    badge: "Open Source · First PR",
    year: "2026",
    title: "Our Dev Wall",
    sub: "First Fork, Branch & Pull Request Contribution",
    desc: "Class open-source collaboration wall where I practiced forking, creating a student folder, editing JSON metadata, and getting my first Pull Request merged.",
    stack: ["Git", "GitHub PR", "JSON"],
    github: "https://github.com/Anuraj070/our-dev-wall",
    live: "",
    problem: "Learn collaborative Git workflows safely through a real pull-request review cycle.",
    arch: `Fork Repo ─► students/Anuraj/profile.json ─► Pull Request ─► Merged`,
    bullets: [
      "Created clean structured profile metadata under students/Anuraj/profile.json.",
      "Practiced upstream sync and atomic commit messages."
    ],
    viva: "Briefly contrast Fork+PR (external contributors) vs. Branch+PR (shared team repo)."
  }
];

const HTTP_STEPS = [
  { label: "1. DNS", title: "DNS Lookup", desc: "The browser asks a DNS resolver to translate a domain name (e.g., anuraj070.github.io) into a numeric IP address.", detail: "Example: nslookup anuraj070.github.io → IPv4/IPv6 address" },
  { label: "2. TCP", title: "TCP 3-Way Handshake", desc: "Browser and server establish a reliable connection using SYN, SYN-ACK, and ACK packets so bytes arrive in order.", detail: "Client SYN → Server SYN-ACK → Client ACK" },
  { label: "3. TLS", title: "TLS Handshake (HTTPS)", desc: "For HTTPS, both sides verify the server certificate and negotiate symmetric encryption keys.", detail: "Protects traffic against eavesdropping and tampering" },
  { label: "4. Request", title: "HTTP GET Request", desc: "Browser sends a structured text request asking for the HTML document and headers.", detail: "GET / HTTP/1.1 · Host: anuraj070.github.io" },
  { label: "5. Server", title: "Server Processing", desc: "The static host (or FastAPI backend) locates the requested resource, checks permissions, and prepares response headers.", detail: "Status 200 OK · Content-Type: text/html; charset=utf-8" },
  { label: "6. Parse", title: "DOM, CSSOM & JS Execution", desc: "Browser parses HTML into DOM, CSS into CSSOM, executes js/main.js, and loads fonts/certificates.", detail: "Why inline theme script sits in <head>: avoids flicker" },
  { label: "7. Paint", title: "Layout & Pixel Paint", desc: "Browser computes element geometry, composites layers onto the GPU, and renders this interactive webpage.", detail: "60fps updates via CSS transforms & opacity" }
];

const CERTIFICATES = [
  { id: "robosoccer", title: "Mini Robo Soccer Event 2026", issuer: "VajraX · NST × S-VYASA (Semifinalist)", file: "./assets/certificates/robosoccer.jpg", tag: "ROBOTICS" },
  { id: "cashfree", title: "Cashfree × Sarvam AI Buildathon 2026", issuer: "21 Nov 2026, Bengaluru · Top 150 / 2,500+", file: "./assets/certificates/cashfree-sarvam.jpg", tag: "BUILDATHON" },
  { id: "icpc", title: "ICPC Asia West Online Round 2026", issuer: "Amritapuri Region · Amrita Vishwa Vidyapeetham (3 Oct 2026)", file: "./assets/certificates/icpc.png", pdf: "./assets/certificates/icpc.pdf", tag: "ICPC" },
  { id: "google-ananta", title: "DevFest Bengaluru 2026 (Registration)", issuer: "GDG Bangalore · Google Ananta (5 Dec 2026)", file: "./assets/certificates/google-ananta.jpg", tag: "GOOGLE" },
  { id: "hacktoberfest", title: "Hacktoberfest — RepoMind", issuer: "Newton School of Technology, Bengaluru", file: "./assets/certificates/hacktoberfest.jpg", tag: "OSS" },
  { id: "worldquant", title: "WorldQuant BRAIN Researcher", issuer: "Quantitative Alpha Research & Simulation", file: "./assets/certificates/worldquant-brain.jpg", tag: "QUANT" }
];

const previewMap = new Map();
let activeCertIdx = 0;

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */
let toastTimer = null;
function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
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
    toast(`Copied: ${EMAIL}`);
  } catch (e) {
    toast(EMAIL);
  }
}

/* --------------------------------------------------------------------------
   Snapshot Card (Hero)
   -------------------------------------------------------------------------- */
function renderSnapshot(key) {
  const rows = SNAPSHOT_TABS[key] || [];
  document.getElementById("snapBody").innerHTML = rows
    .map(([k, v]) => `<div class="snap-row"><span>${k}</span><strong>${v}</strong></div>`)
    .join("");
}

function initSnapshot() {
  renderSnapshot("overview");
  const tabs = document.querySelectorAll(".snap-tab");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderSnapshot(btn.dataset.snap);
    });
  });
}

/* --------------------------------------------------------------------------
   Interactive Journey Explorer
   -------------------------------------------------------------------------- */
function renderJourneyPanel(id) {
  const item = JOURNEY.find((j) => j.id === id) || JOURNEY[0];
  const cert = CERTIFICATES.find((c) => c.id === item.certId);
  const imgSrc = cert ? (previewMap.get(cert.id) || cert.file) : "";
  const panel = document.getElementById("journeyPanel");

  const actionBtns = [
    ...item.links.map((l) => `<a class="btn btn-outline btn-sm" href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`),
    cert ? `<button class="btn btn-primary btn-sm" type="button" data-open-cert="${cert.id}">View Proof ↗</button>` : ""
  ].join("");

  panel.innerHTML = `
    <div>
      <div class="jp-meta">
        <span class="pill-badge">${item.badge}</span>
        <span class="jp-date">${item.date}</span>
      </div>
      <h3 class="jp-title">${item.title}</h3>
      <p class="jp-desc">${item.desc}</p>
      <ul class="jp-points">
        ${item.points.map(([k, v]) => `<li><strong>${k}</strong> ${v}</li>`).join("")}
      </ul>
      <div class="jp-actions">${actionBtns}</div>
    </div>
    <div class="jp-media" data-open-cert="${cert ? cert.id : ""}" role="button" tabindex="0" aria-label="Expand proof for ${item.title}">
      ${imgSrc
        ? `<img src="${imgSrc}" alt="${item.title} proof" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';" />
           <div class="jp-media-fallback" style="display:none;"><strong>${cert.tag}</strong><span>Add image at ${cert.file} or click Preview in Certificates below.</span></div>`
        : `<div class="jp-media-fallback"><strong>${item.badge}</strong><span>Explore details</span></div>`
      }
    </div>
  `;

  panel.querySelectorAll("[data-open-cert]").forEach((el) => {
    if (!el.dataset.openCert) return;
    const open = () => openLightboxById(el.dataset.openCert);
    el.addEventListener("click", open);
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    }
  });
}

function initJourney() {
  const tabsEl = document.getElementById("journeyTabs");
  tabsEl.innerHTML = JOURNEY.map((j, idx) => `
    <button class="journey-tab ${idx === 0 ? "active" : ""}" role="tab" aria-selected="${idx === 0}" data-j="${j.id}" type="button">
      <span class="jt-num">${j.num}</span>
      <span class="jt-name">${j.short}</span>
    </button>
  `).join("");

  tabsEl.querySelectorAll("[data-j]").forEach((btn) => {
    btn.addEventListener("click", () => {
      tabsEl.querySelectorAll("[data-j]").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderJourneyPanel(btn.dataset.j);
    });
  });

  renderJourneyPanel(JOURNEY[0].id);
}

/* --------------------------------------------------------------------------
   Filterable Projects & Case Study Drawer
   -------------------------------------------------------------------------- */
function renderProjects(filter = "all") {
  const grid = document.getElementById("projectsGrid");
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  grid.innerHTML = list.map((p) => `
    <article class="project-card" data-open-proj="${p.id}" tabindex="0" role="button" aria-label="Open details for ${p.title}">
      <div class="pc-top">
        <span class="pill-badge">${p.badge}</span>
        <span class="pc-year">${p.year}</span>
      </div>
      <h3 class="pc-title">${p.title}</h3>
      <p class="pc-sub">${p.sub}</p>
      <p class="pc-desc">${p.desc}</p>
      <div class="chip-group">${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
      <div class="pc-foot">
        <div class="pc-links">
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener" data-stop>GitHub ↗</a>` : ""}
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" data-stop>Live ↗</a>` : ""}
        </div>
        <span class="pc-open">Inspect →</span>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-stop]").forEach((a) => a.addEventListener("click", (e) => e.stopPropagation()));
  grid.querySelectorAll("[data-open-proj]").forEach((card) => {
    const open = () => openProjectDrawer(card.dataset.openProj);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
}

function openProjectDrawer(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  document.getElementById("drawerBadge").textContent = p.badge;
  document.getElementById("drawerTitle").textContent = p.title;
  document.getElementById("drawerSub").textContent = `${p.sub} · ${p.year}`;

  const links = [
    p.github ? `<a class="btn btn-outline btn-sm" href="${p.github}" target="_blank" rel="noopener">GitHub Repo ↗</a>` : "",
    p.live ? `<a class="btn btn-primary btn-sm" href="${p.live}" target="_blank" rel="noopener">Open Live Demo ↗</a>` : ""
  ].filter(Boolean).join("");

  document.getElementById("drawerBody").innerHTML = `
    <div><h4>Problem</h4><p>${p.problem}</p></div>
    <div><h4>Architecture</h4><pre class="arch-pre">${p.arch}</pre></div>
    <div><h4>What I Built</h4><ul>${p.bullets.map((b) => `<li>${b}</li>`).join("")}</ul></div>
    <div><h4>Tech Stack</h4><div class="chip-group">${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div></div>
    <div class="viva-tip"><strong>Viva Tip:</strong> ${p.viva}</div>
    ${links ? `<div style="display:flex; gap:10px; flex-wrap:wrap;">${links}</div>` : ""}
  `;
  document.getElementById("drawerBackdrop").hidden = false;
}

/* --------------------------------------------------------------------------
   Interactive Systems & AI Mini-Lab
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

  // Base Converter
  const dec = document.getElementById("convDec");
  const bin = document.getElementById("convBin");
  const hex = document.getElementById("convHex");
  const ascii = document.getElementById("convAscii");

  function syncBase(num, src) {
    if (!Number.isInteger(num) || num < 0 || num > 1048575) {
      ascii.textContent = "Range: 0 – 1,048,575";
      return;
    }
    if (src !== dec) dec.value = String(num);
    if (src !== bin) bin.value = num.toString(2);
    if (src !== hex) hex.value = num.toString(16).toUpperCase();
    const padded = num <= 255 ? num.toString(2).padStart(8, "0") : num.toString(2);
    const ch = num >= 32 && num <= 126 ? `'${String.fromCharCode(num)}'` : (num <= 127 ? "control char" : "Unicode");
    ascii.textContent = `${padded} · ${ch}`;
  }
  dec.addEventListener("input", () => syncBase(/^\d+$/.test(dec.value.trim()) ? parseInt(dec.value.trim(), 10) : -1, dec));
  bin.addEventListener("input", () => syncBase(/^[01]+$/.test(bin.value.trim()) ? parseInt(bin.value.trim(), 2) : -1, bin));
  hex.addEventListener("input", () => syncBase(/^[0-9a-fA-F]+$/.test(hex.value.trim().replace(/^0x/i, "")) ? parseInt(hex.value.trim().replace(/^0x/i, ""), 16) : -1, hex));
  document.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => syncBase(Number(b.dataset.preset), null)));

  // HTTP Lifecycle Stepper
  let httpIdx = 0;
  const stepsEl = document.getElementById("httpSteps");
  const detailEl = document.getElementById("httpDetail");

  function renderHttp() {
    stepsEl.innerHTML = HTTP_STEPS.map((s, i) => `<button class="step-btn ${i === httpIdx ? "active" : ""}" type="button" data-step="${i}">${s.label}</button>`).join("");
    const cur = HTTP_STEPS[httpIdx];
    detailEl.innerHTML = `<h4>${cur.title}</h4><p>${cur.desc}</p><code>${cur.detail}</code>`;
    stepsEl.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => { httpIdx = Number(b.dataset.step); renderHttp(); }));
  }
  document.getElementById("httpPrev").addEventListener("click", () => { httpIdx = (httpIdx - 1 + HTTP_STEPS.length) % HTTP_STEPS.length; renderHttp(); });
  document.getElementById("httpNext").addEventListener("click", () => { httpIdx = (httpIdx + 1) % HTTP_STEPS.length; renderHttp(); });
  renderHttp();

  // AST Isolation Score Simulator (models RepoMind PR #2 heuristic)
  const slider = document.getElementById("callerSlider");
  const countLbl = document.getElementById("callerCountLabel");
  const astOut = document.getElementById("astResult");

  function renderAst() {
    const callers = Number(slider.value);
    countLbl.textContent = String(callers);
    const score = Math.max(12, Math.min(96, 92 - callers * 7));
    let cls = "ast-safe", label = "Safe for Beginners (Leaf Node)", color = "var(--ok)", note = "Isolated file with minimal upstream blast radius. Good candidate for a first PR.";
    if (callers >= 3 && callers <= 6) {
      cls = "ast-warn"; label = "Moderate Coupling (Check Tests)"; color = "var(--warn)";
      note = "Several modules import this file. Verify callers and add targeted tests before opening a PR.";
    } else if (callers > 6) {
      cls = "ast-risk"; label = "Risky Core Hub (High Blast Radius)"; color = "var(--risk)";
      note = "Widely depended upon across the codebase. Best reviewed carefully with a maintainer first.";
    }
    astOut.innerHTML = `
      <div class="ast-score-row">
        <span class="mono" style="font-size:0.76rem; color:var(--text-muted);">ISOLATION SCORE</span>
        <span class="ast-score" style="color:${color};">${score}/100</span>
      </div>
      <div class="ast-bar"><div class="ast-bar-fill" style="width:${score}%; background:${color};"></div></div>
      <span class="ast-status ${cls}">${label}</span>
      <p style="font-size:0.88rem; color:var(--text-muted);">${note}</p>
    `;
  }
  slider.addEventListener("input", renderAst);
  renderAst();
}

/* --------------------------------------------------------------------------
   Certificates Gallery + Keyboard Lightbox
   -------------------------------------------------------------------------- */
function renderCerts() {
  const grid = document.getElementById("certsGrid");
  grid.innerHTML = CERTIFICATES.map((c) => {
    const src = previewMap.get(c.id) || c.file;
    return `
      <article class="cert-card">
        <div class="cert-img-wrap" data-lb="${c.id}" role="button" tabindex="0" aria-label="View ${c.title}">
          <img src="${src}" alt="${c.title}" loading="lazy"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';" />
          <div class="cert-empty" style="display:none;">
            <strong>${c.tag}</strong>
            <span>Optional slot · preview local file below</span>
          </div>
        </div>
        <div class="cert-body">
          <h3 class="cert-title">${c.title}</h3>
          <p class="cert-issuer">${c.issuer}</p>
          <div class="cert-foot">
            <label class="upload-btn">Preview File<input type="file" accept="image/*" data-upload="${c.id}" /></label>
            <button class="pc-open" type="button" data-lb="${c.id}">Expand ↗</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-upload]").forEach((inp) => {
    inp.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      previewMap.set(inp.dataset.upload, URL.createObjectURL(file));
      renderCerts();
      renderJourneyPanel(document.querySelector(".journey-tab.active")?.dataset.j || JOURNEY[0].id);
      toast("Certificate preview loaded locally");
    });
  });

  grid.querySelectorAll("[data-lb]").forEach((el) => {
    const open = () => openLightboxById(el.dataset.lb);
    el.addEventListener("click", open);
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    }
  });
}

function renderLightboxAt(idx) {
  activeCertIdx = (idx + CERTIFICATES.length) % CERTIFICATES.length;
  const c = CERTIFICATES[activeCertIdx];
  const src = previewMap.get(c.id) || c.file;
  document.getElementById("lbTitle").textContent = c.title;
  document.getElementById("lbIssuer").textContent = c.issuer;
  document.getElementById("lbBody").innerHTML = `
    <img class="lb-img" src="${src}" alt="${c.title}"
         onerror="this.outerHTML='<div class=\\'cert-empty\\'><strong>${c.tag}</strong><span>No file found at <code>${c.file}</code>. Click <strong>Preview File</strong> on the card to inspect it locally.</span></div>';" />
    ${c.pdf ? `<div style="display:flex; justify-content:flex-end;"><a class="btn btn-outline btn-sm" href="${c.pdf}" target="_blank" rel="noopener">Open Original PDF ↗</a></div>` : ""}
  `;
}

function openLightboxById(id) {
  const idx = CERTIFICATES.findIndex((c) => c.id === id);
  renderLightboxAt(idx >= 0 ? idx : 0);
  document.getElementById("lightboxBackdrop").hidden = false;
}

/* --------------------------------------------------------------------------
   Command Palette
   -------------------------------------------------------------------------- */
const COMMANDS = [
  { label: "Jump to Semester 1 Journey", hint: "section", run: () => { location.hash = "#journey"; } },
  { label: "Jump to Projects & Research", hint: "section", run: () => { location.hash = "#projects"; } },
  { label: "Jump to Interactive Systems Lab", hint: "lab", run: () => { location.hash = "#lab"; } },
  { label: "Jump to Certificates Gallery", hint: "proof", run: () => { location.hash = "#certificates"; } },
  { label: "Open Printable A4 Resume", hint: "resume.html", run: () => window.open("./resume.html", "_blank", "noopener") },
  { label: "Copy Email Address", hint: EMAIL, run: copyEmail },
  { label: "Toggle Dark / Light Theme", hint: "ui", run: () => document.getElementById("themeBtn").click() },
  ...JOURNEY.map((j) => ({
    label: `Milestone: ${j.title}`,
    hint: "story",
    run: () => {
      location.hash = "#journey";
      document.querySelector(`.journey-tab[data-j="${j.id}"]`)?.click();
    }
  })),
  ...PROJECTS.map((p) => ({ label: `Inspect: ${p.title}`, hint: "project", run: () => openProjectDrawer(p.id) }))
];

function renderCmd(q = "") {
  const term = q.trim().toLowerCase();
  const matches = COMMANDS.filter((c) => c.label.toLowerCase().includes(term) || c.hint.toLowerCase().includes(term));
  const list = document.getElementById("cmdList");
  list.innerHTML = matches.length
    ? matches.map((m) => `<li><button class="cmd-item" type="button" data-ci="${COMMANDS.indexOf(m)}"><span>${m.label}</span><small>${m.hint}</small></button></li>`).join("")
    : `<li style="padding:12px; color:var(--text-muted); font-size:0.86rem;">No matches found.</li>`;
  list.querySelectorAll("[data-ci]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("cmdBackdrop").hidden = true;
      COMMANDS[Number(btn.dataset.ci)].run();
    });
  });
}

/* --------------------------------------------------------------------------
   Theme, Nav, Scrollspy, Reveal & Bootstrap
   -------------------------------------------------------------------------- */
function closeOverlays() {
  document.getElementById("drawerBackdrop").hidden = true;
  document.getElementById("lightboxBackdrop").hidden = true;
  document.getElementById("cmdBackdrop").hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
  // Theme
  const applyTheme = (t) => {
    document.documentElement.setAttribute("data-theme", t);
    document.getElementById("themeIcon").textContent = t === "dark" ? "☀" : "☾";
    try { localStorage.setItem("as_theme", t); } catch (e) {}
  };
  applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
  document.getElementById("themeBtn").addEventListener("click", () => {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  // Render sections
  initSnapshot();
  initJourney();
  renderProjects("all");
  initLab();
  renderCerts();

  // Filters
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  // Copy email buttons
  document.getElementById("copyEmailBtn").addEventListener("click", copyEmail);
  document.getElementById("heroCopyEmail").addEventListener("click", copyEmail);

  // Overlays
  document.getElementById("drawerClose").addEventListener("click", closeOverlays);
  document.getElementById("lbClose").addEventListener("click", closeOverlays);
  document.getElementById("lbPrev").addEventListener("click", () => renderLightboxAt(activeCertIdx - 1));
  document.getElementById("lbNext").addEventListener("click", () => renderLightboxAt(activeCertIdx + 1));
  ["drawerBackdrop", "lightboxBackdrop", "cmdBackdrop"].forEach((id) => {
    document.getElementById(id).addEventListener("click", (e) => { if (e.target.id === id) closeOverlays(); });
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
      closeOverlays();
      const drawer = document.getElementById("mobileDrawer");
      if (!drawer.hidden) {
        drawer.hidden = true;
        document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
      }
    } else if (!document.getElementById("lightboxBackdrop").hidden) {
      if (e.key === "ArrowLeft") renderLightboxAt(activeCertIdx - 1);
      if (e.key === "ArrowRight") renderLightboxAt(activeCertIdx + 1);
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
  mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    mobileDrawer.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }));

  // Sticky header blur
  const header = document.getElementById("siteHeader");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scrollspy & reveals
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
