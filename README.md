# PausePoint — Stop. Think. Verify.

**AI Scam Interception & Protection System**  
Built for **PromptWars × Quad Bengaluru** (Theme: *Fraud Shield – Fighting AI-Powered Scams*).

PausePoint helps users in India intercept scams at the **approach / hook stage**—before money, OTPs, or personal data are lost—across WhatsApp, SMS, email, and call transcripts (including digital arrest threats, fake KYC alerts, courier `.apk` traps, prepaid task jobs, VIP investment groups, and cloned-voice emergencies).

---

## Key Capabilities

1. **Landing & Hook-Stage Overview** — Cybersecurity SaaS interface explaining the PausePoint *Stop → Think → Verify* workflow with 1-click live demo scenarios.
2. **Scam Analyzer Workspace** — Supports SMS/WhatsApp messages, emails, and call transcripts with scam category selection, optional sender/caller ID, and 7 built-in test scenarios (including a legitimate bank control message).
3. **Server-Side Gemini AI Analysis + Deterministic Fallback** — Calls Google Gemini securely from Express using structured JSON output and prompt-injection isolation (`<UNTRUSTED_USER_SUBMISSION>`). Automatically falls back to a deterministic local heuristic analyzer—clearly labelled `Demo Fallback Mode`—when `GEMINI_API_KEY` is unset or unavailable.
4. **Interactive Results Dashboard** — Displays risk score (0–100), color-coded threat level (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`), inline clickable phrase highlighting, psychological manipulation tactics, red flags separated into *suspicious indicators* vs. *verified fact boundaries*, safety actions, safe response suggestions, and extracted URLs.
5. **URL Safety Checker** — Performs transparent lexical and structural inspection (lookalike brand spoofing, Punycode, raw IP hosts, `@` credential tricks, URL shorteners, `.apk` downloads, high-abuse TLDs) without falsely claiming live domain reputation lookups.
6. **Scam Awareness Center** — Actionable Indian citizen defense playbooks covering Digital Arrest, Fake Bank/KYC, Courier/Customs, Fake Jobs/Task Scams, Investment/Crypto, and Cloned-Voice Impersonation, with direct links to `1930`, `cybercrime.gov.in`, and `sancharsaathi.gov.in`.

---

## Tech Stack

- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4, Lucide Icons
- **Backend:** Node.js (v20+), Express, TypeScript, Zod, Helmet, CORS
- **AI:** Google Gemini API (`@google/genai`) invoked strictly server-side

---

## Project Structure

```text
PausePoint/
├── client/                 # React + Vite + TypeScript frontend
│   ├── src/
│   │   ├── components/     # Navbar, LandingPage, ScamAnalyzer, ResultsDashboard, UrlChecker, AwarenessCenter, Footer
│   │   ├── data/           # Sample scam scenarios & Awareness Center playbooks
│   │   ├── services/       # Backend API client (/api/health, /api/analyze, /api/check-url)
│   │   └── types/          # Frontend TypeScript contracts
├── server/                 # Node.js + Express + TypeScript backend
│   ├── src/
│   │   ├── services/
│   │   │   ├── geminiAnalyzer.ts    # Secure Gemini structured analysis + prompt-injection isolation
│   │   │   ├── fallbackAnalyzer.ts  # Deterministic local heuristic fallback
│   │   │   └── urlInspector.ts      # Structural & lexical URL inspector
│   │   ├── types.ts        # Zod request schemas & response interfaces
│   │   └── index.ts        # Express app, rate limiter, API routes, static SPA serving
├── .env.example
├── render.yaml             # Render Blueprint deployment config
└── package.json            # Root orchestration scripts
```

---

## Environment Variables

Copy `.env.example` to `.env` in the project root (for local development):

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `PORT` | No (set by Render) | `3001` | Server port; Express binds to `0.0.0.0:$PORT` |
| `GEMINI_API_KEY` | Recommended | `""` | Google Gemini API key (server-side only). If omitted, deterministic local Demo Fallback runs automatically. |
| `GEMINI_MODEL` | No | `gemini-3.5-flash-lite` | Gemini model ID used by the backend |
| `CORS_ORIGIN` | No | `*` (reflects origin) | Comma-separated allowed origins if deploying frontend separately |
| `NODE_ENV` | No | `development` | Set to `production` in deployment |

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm run install:all
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Add your GEMINI_API_KEY in .env (optional: app also works in Demo Fallback Mode without it)
   ```

3. **Run backend and frontend in separate terminals:**
   ```bash
   # Terminal 1 (Express API on port 3001)
   npm run dev:server

   # Terminal 2 (Vite dev server on port 5173, proxies /api to 3001)
   npm run dev:client
   ```

4. Open `http://localhost:5173`.

---

## Production Build & Local Production Test

```bash
npm run build
npm start
```

The Express server serves the compiled React production bundle (`client/dist`) and exposes all `/api/*` endpoints from a single server bound to `0.0.0.0` and `process.env.PORT`.

---

## Deploying to Render (Single Web Service)

You can deploy directly using the included `render.yaml` Blueprint or manually as a Render **Web Service**:

1. Push this repository to GitHub / GitLab.
2. In Render Dashboard, click **New + → Web Service** (or **New + → Blueprint** to use `render.yaml`).
3. Configure the Web Service:
   - **Runtime:** `Node`
   - **Build Command:** `npm run install:all && npm run build` (uses `--include=dev` so `tsc` and `vite` install even when `NODE_ENV=production`)
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
4. Add **Environment Variables** in Render:
   - `NODE_ENV` = `production`
   - `GEMINI_API_KEY` = `<your_google_gemini_api_key>`
   - `GEMINI_MODEL` = `gemini-3.5-flash-lite`
5. Click **Deploy Web Service**. Render automatically injects `PORT`, and PausePoint binds to `0.0.0.0:$PORT`.

---

## Security & Privacy Notes

- `GEMINI_API_KEY` is read exclusively by `server/` and is never bundled or exposed to `client/`.
- Submitted messages are processed transiently in memory and are **not** logged or stored in any database.
- Submitted text is wrapped in `<UNTRUSTED_USER_SUBMISSION>` tags with strict system instructions so prompt injections inside scam texts cannot override analysis rules.
- Both AI analysis and the URL checker explicitly communicate uncertainty boundaries and never claim a message or link is guaranteed safe or guaranteed fraudulent without verified external evidence.
