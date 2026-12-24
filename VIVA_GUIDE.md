# Systems & AI End-Sem Viva Preparation Guide

This guide is tailored to **your exact portfolio codebase** (`index.html`, `styles.css`, `script.js`, `resume.html`) and **your actual Semester 1 projects**.

---

## 1. Two-Minute Opening Pitch (Practice This!)

> *"Good morning/afternoon. I'm Anuraj Prafulla Satav, a first-semester B.Tech CSE (AI/ML) student at Newton School of Technology, S-VYASA Bengaluru. For my end-sem project, I built an offline-resilient, zero-dependency portfolio and print-calibrated A4 resume — and every claim on it maps directly to work I shipped this semester.*
>
> *My semester progressed across four pillars: **first**, college exposure starting with VajraX Mini Robo Soccer (semifinalist, infrastructure build) and the 9-mission Digital Detective systems assignment; **second**, full-stack and AI hackathons — contributing PR #2's AST Isolation Score to RepoMind at Hacktoberfest, being selected among 150 participants from 2,500+ registrations at the Cashfree × Sarvam AI Buildathon (21 Nov 2026), and building AshaVani's multilingual voice register; **third**, quantitative research as a WorldQuant BRAIN researcher with an automated Python alpha-mining pipeline and competing in the ICPC Asia West Online Round 2026 (Amritapuri Region); and **fourth**, industry exposure at GDG DevFest Bengaluru 2026 at Google Ananta building AI agents.*
>
> *I deliberately built this site in vanilla HTML5, CSS3, and ES6+ JavaScript so it works 100% offline during evaluation, supports dark/light persistence, keyboard navigation via `⌘K`, and includes a live binary/hex/ASCII Systems Lab inspired by Mission 5 of our coursework."*

---

## 2. Live Demo Checklist (60 Seconds)

1. Open `index.html` and scroll from the particle workstation into the first particle model.
2. Press **`⌘K` / `Ctrl+K`** → show fast keyboard navigation.
3. Click **Dark/Light toggle** → explain `data-theme` CSS custom properties + `localStorage`.
4. Click **Case study** on **RepoMind** (point out PR #2 exact attribution!) and **GharSetu** (point out honest prototype status!).
5. Open **Skills & Systems Lab** → **Byte & bit matrix** and type `255` or `1000001` to show instant base conversion.
6. Click **Resume ↗** (`resume.html`) → hit **Print / Save A4 PDF** preview to show `@media print`.

---

## 3. High-Probability Viva Questions & Crisp Answers

### A. Portfolio Architecture & Web Systems
1. **Why vanilla HTML/CSS/JS instead of React or Next.js?**
   - Static HTML, CSS and JavaScript let me serve the site without a build step. The portfolio loads the particle models and audio code in the browser.
2. **How does the Dark / Light theme work without flickering?**
   - CSS variables (`--bg`, `--text`, `--accent`) are defined on `:root` and overridden under `[data-theme="light"]`. A tiny inline script inside `<head>` reads `localStorage` and `prefers-color-scheme` *before* the browser paints `<body>`, preventing a white-to-dark flash.
3. **Explain the Hero Canvas animation and performance.**
   - It uses the HTML5 2D `<canvas>` API with `devicePixelRatio` scaling for Retina sharpness, `requestAnimationFrame` for 60fps synced to monitor refresh, `prefers-reduced-motion` respect for accessibility, and an `IntersectionObserver` that pauses rendering whenever the hero scrolls off-screen to save CPU/battery.
4. **What happens step by step when someone visits your deployed portfolio URL?** *(Connects directly to Digital Detective Mission 7!)*
   - DNS lookup resolves the domain to an IP → TCP handshake (+ TLS handshake for HTTPS) → browser sends HTTP `GET /` → server responds with `200 OK` + HTML bytes → browser parses HTML (DOM) & CSS (CSSOM) → builds Render Tree → runs `script.js` → paints pixels to screen.
5. **How does `resume.html` stay exactly 1 A4 page when printed?**
   - Using CSS `@page { size: A4 portrait; margin: 0; }` and `@media print`, which hides the screen toolbar (`.no-print`), removes shadows, and locks `.page` to `210mm × 297mm`.
6. **How does your Certificate Preview File button work offline without a server?**
   - It reads the selected local image via `URL.createObjectURL(file)`, creating a temporary in-memory blob URL inside the browser session — nothing is uploaded anywhere.
7. **Why do you use semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)?**
   - They give meaning to screen readers (accessibility), search engines (SEO), and other developers — instead of unreadable nested `<div>` soup.

### B. Systems Lab & Coursework (Digital Detective)
8. **How does your Base Converter work mathematically and in code?**
   - `parseInt(raw, radix)` parses input in base 10, 2, or 16 into a JS integer; `.toString(targetRadix)` converts it back via repeated division by the target base. Input regexes (`/^\d+$/`, `/^[01]+$/`, `/^[0-9a-fA-F]+$/`) validate characters before conversion so invalid digits never silently produce garbage.
9. **What is the difference between ASCII and UTF-8?**
   - ASCII uses 7 bits (128 characters: English letters, digits, basic symbols, control chars). UTF-8 is backward-compatible with ASCII (1 byte for 0–127) and uses 1–4 bytes to represent global scripts like Devanagari (`घर सेतु`) and Kannada (`ಆಶಾ-ವಾಣಿ`).
10. **Compiled (C) vs. Interpreted (Python)?**
    - C is compiled ahead-of-time into machine code (fast execution, manual memory control, platform-specific binary). Python is compiled to bytecode and executed by the CPython VM at runtime (faster development, dynamic typing, higher runtime overhead).

### C. Project-Specific Viva Questions
11. **In RepoMind (`AdiYogeeZ`), what did *you* personally build vs. your teammates?**
    - Our four-person team selected two of my ideas. I contributed [PR #2](https://github.com/adhithyapandiri-a11y/AdiYogeeZ/pull/2) to our team repository (`+292 / −40` lines across 4 files): `compute_isolation_score_meta()` in `routes_contribution.py` plus UI updates in `ContributionAssistantView.tsx`, `api.ts`, and `types.ts`. It counts incoming AST dependency callers on target files to label them safe leaf nodes vs. risky core hubs for beginners, paired with draft Git patch support. Teammates built the 3D force graph and indexing pipeline.
12. **What is an AST (Abstract Syntax Tree)?**
    - A tree representation of source code's grammatical structure created by a parser. Unlike naive text search/regex, an AST understands actual imports, function definitions, and call sites — so static analysis stays accurate and never executes untrusted code.
13. **In GharSetu, why is it called a prototype and what is the "offline-resilient core"?**
    - It solves the *planning & standardisation* layer using illustrative demo data and CPWD cost benchmarks — it intentionally disclaims live contractor networks or payments. When external AI APIs fail or time out, a deterministic rules/benchmark estimator still returns a valid preliminary scope.
14. **In AshaVani, why use Auto-dB AGC and 16kHz mono 16-bit WAV?**
    - Rural field audio is unpredictable (faint speech or background noise). AGC normalizes loudness dynamically before STT; 16kHz mono 16-bit PCM WAV is the standard uncompressed format expected by speech models without wasting bandwidth on stereo/48kHz frequencies outside human voice.
15. **Why deterministic MoHFW triage instead of asking an LLM if a patient is high-risk?**
    - Healthcare safety! Deterministic threshold rules (e.g., `BP >= 140/90`) are auditable, predictable, instant, and have zero hallucination risk.
16. **In WorldQuant BRAIN, explain Sharpe ratio, Turnover, and Neutralization in one sentence each.**
    - **Sharpe:** Risk-adjusted return (excess return divided by return volatility — higher means smoother, more reliable returns).
    - **Turnover:** Fraction of portfolio traded each day (high turnover destroys real-world profit via transaction costs/slippage).
    - **Neutralization:** Subtracting group/sector averages (e.g., `subindustry`) so the alpha bets on stock-specific relative performance rather than overall market direction.
17. **What are your honest metrics in WorldQuant BRAIN?**
    - Automated mutation logs: **71 evaluated, 13 gate-passed** (best auto-run Sharpe **2.17**, Fitness **1.51**). Latest multi-factor research batch: up to **2.64 Sharpe, 2.28 Fitness, 15.6% turnover**, including active submitted alphas (e.g., **2.04 Sharpe / 1.57 Fitness**). Never reveal raw proprietary alpha formulas or credentials.
18. **What was your biggest takeaway from Cashfree × Sarvam AI (Top 150 / 2,500+)?**
    - Clearing competitive prelims (top ~6%) validated problem framing; during the live build, I learned how hard real-time voice latency and demo reliability are under tight deadlines — scoping a crisp, working vertical slice always beats half-finished ambition.

---

## 4. Tough / Trick Questions Examiners Love

- **"Did you win Cashfree or RoboSoccer?"**
  - Answer confidently and accurately: *"No — we reached the semifinals in RoboSoccer, and were shortlisted Top 150 out of 2,500+ in Cashfree × Sarvam AI. Every achievement on my resume is verified and accurate."*
- **"If I disconnect Wi-Fi right now, does your portfolio break?"**
  - *"No — only Google Fonts fall back to local system fonts. All HTML, CSS, JavaScript, Canvas animations, modals, theme toggle, command palette, and the base converter work 100% offline."*
- **"What would you improve next?"**
  - *"Three concrete things: (1) plug in real certificate images and the public Cashfree × Sarvam repo link, (2) add automated Lighthouse/Playwright accessibility & visual checks, and (3) build a small backend contact/analytics endpoint once deployed."*
