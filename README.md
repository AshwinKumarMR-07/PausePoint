# PausePoint — *Stop. Think. Verify.*

**AI Scam Interception & Protection System**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Render-0B172E?style=for-the-badge&logo=render&logoColor=E6B84D)](https://pausepoint-b96b.onrender.com/)
[![Hackathon](https://img.shields.io/badge/PromptWars%20%C3%97%20Quad%20Bengaluru-2026-D4A437?style=for-the-badge)](#hackathon-information)
[![Theme](https://img.shields.io/badge/Theme-Fraud%20Shield-112240?style=for-the-badge)](#hackathon-information)
[![Stack](https://img.shields.io/badge/Stack-React%20%7C%20TypeScript%20%7C%20Express%20%7C%20Gemini-0B172E?style=for-the-badge)](#technology-stack)

PausePoint is a full-stack cybersecurity web application built to help users in India pause and verify suspicious communications **during the initial approach ("hook") stage**—before money, OTPs, PINs, or personal data are lost.

Instead of waiting until after financial loss occurs, PausePoint inspects suspicious SMS messages, WhatsApp chats, emails, call transcripts, and URLs to surface psychological manipulation tactics, highlight high-risk phrasing, separate unverified claims from observable indicators, and provide immediate safety actions.

---

## Live Demo

- **Deployed Application:** [https://pausepoint-b96b.onrender.com/](https://pausepoint-b96b.onrender.com/)
- **Health Endpoint:** [https://pausepoint-b96b.onrender.com/api/health](https://pausepoint-b96b.onrender.com/api/health)

> **Note on Render Free Tier:** The live deployment runs on Render's free tier and may take up to 30–45 seconds to wake up on the first request after inactivity.

---

## Hackathon Information

- **Event:** PromptWars × Quad Bengaluru 2026
- **Theme:** Fraud Shield – Fighting AI-Powered Scams
- **Project Type:** Solo Hackathon Build (built from scratch)

---

## Table of Contents

- [Live Demo](#live-demo)
- [Hackathon Information](#hackathon-information)
- [Project Screenshots](#project-screenshots)
- [Problem Statement](#problem-statement)
- [Our Solution](#our-solution)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
- [How It Works](#how-it-works)
- [Local Installation & Setup](#local-installation--setup)
- [Environment Variables](#environment-variables)
- [Deploying to Render](#deploying-to-render)
- [Security & Privacy Considerations](#security--privacy-considerations)
- [Important Limitations of URL Analysis](#important-limitations-of-url-analysis)
- [Future Improvements](#future-improvements)
- [Hackathon Credits & Author](#hackathon-credits--author)

---

## Project Screenshots

All screenshots below were captured directly from the live deployed application at [`https://pausepoint-b96b.onrender.com/`](https://pausepoint-b96b.onrender.com/).

### 1. Landing Page & Hook-Stage Overview
![PausePoint Homepage showing Stop. Think. Verify. branding, hero section, instant sample scenarios, problem overview, and 3-step protection flow](screenshots/linkedin/01-pausepoint-homepage.png)
*Deep-navy cybersecurity interface introducing PausePoint's "Stop. Think. Verify." interception workflow, active Indian threat coverage, and 1-click sample scam scenarios.*

---

### 2. AI Scam Analyzer & Results Dashboard
![PausePoint Scam Analyzer Results Dashboard displaying critical risk gauge, threat classification, highlighted suspicious phrases, manipulation tactics, red flags, and safety actions](screenshots/linkedin/02-ai-scam-analyzer.png)
*Results Dashboard analyzing a fake SBI PAN KYC suspension SMS (`93/100 CRITICAL RISK`), with inline clickable phrase highlighting, psychological manipulation intensity bars, suspicious indicators vs. verified boundaries, recommended actions, and safe non-engagement guidance. (Captured in transparent Demo Fallback Mode when the hosted Render region returned a Gemini API location precondition error; in supported regions, live `gemini-3.5-flash-lite` results display the `Live Gemini AI Analysis` badge.)*

---

### 3. URL Safety Checker — Suspicious Website
![PausePoint URL Safety Checker inspecting http://sbi-kyc-update.example.com/verify and flagging High Structural Risk 66/100](screenshots/linkedin/03-suspicious-url-checker.png)
*Lexical and structural inspection of `http://sbi-kyc-update.example.com/verify`, flagging unencrypted HTTP transport, possible State Bank of India (SBI) lookalike spoofing, and social-engineering lure keywords (`verify`) with a `66/100` High Structural Risk score.*

---

### 4. URL Safety Checker — Official Government Portal
![PausePoint URL Safety Checker inspecting https://cybercrime.gov.in/ showing No Obvious Structural Red Flags and inspection boundary notice](screenshots/linkedin/04-official-url-checker.png)
*Inspection of `https://cybercrime.gov.in/` returning `No Obvious Structural Red Flags` (`0/100`) alongside parsed URL components and the explicit limitation banner stating that structural checks alone do not prove a site is safe.*

---

### 5. Scam Awareness Center
![PausePoint Scam Awareness Center showing six Indian scam defense playbooks and National Cyber Crime Helpline 1930](screenshots/linkedin/05-scam-awareness-center.png)
*Citizen defense playbooks covering Digital Arrest, Fake Bank/KYC, Courier & `.apk` Traps, Fake Jobs/Task Scams, VIP Stock/IPO/Crypto Scams, and Cloned-Voice Impersonation, paired with India's Cyber Crime Helpline (`1930`), `cybercrime.gov.in`, and `sancharsaathi.gov.in`.*

---

## Problem Statement

People across India are increasingly targeted by AI-assisted and social-engineering scams across WhatsApp, SMS, phone calls, and emails—including **Digital Arrest** video-call coercion (impersonating CBI, NCB, ED, TRAI, or Mumbai/Delhi Police), fake bank/PAN KYC suspension alerts, courier `.apk` malware links, Telegram paid-task job traps, VIP stock/crypto groups, and AI-cloned voice family emergencies.

These attacks succeed in the **first 2–3 minutes** by manufacturing panic, secrecy, and artificial deadlines before victims pause to verify.

---

## Our Solution

**PausePoint** inserts a calm verification pause between receiving a suspicious message and acting on it:

1. **Stop:** Paste a suspicious SMS, WhatsApp message, email, call transcript, or URL before replying, clicking, or transferring money.
2. **Think:** Server-side analysis flags authority impersonation, coercive isolation, OTP/PIN/APK traps, urgency, and psychological manipulation tactics.
3. **Verify:** Receive an actionable risk breakdown that separates *observed suspicious indicators* from *verified facts*, plus safe response guidance and official Indian cybercrime reporting channels.

---

## Key Features

- **AI-Powered Scam Message Analysis (Google Gemini + Deterministic Fallback):** Uses `@google/genai` (`gemini-3.5-flash-lite` by default) via the Express backend with structured JSON output and Zod validation. Automatically falls back to a deterministic local heuristic analyzer (`deterministic-heuristic-v1`)—clearly labelled `Demo Fallback Mode`—whenever `GEMINI_API_KEY` is missing or an upstream API call fails.
- **Suspicious URL Structural & Lexical Analysis:** Inspects URL syntax for unencrypted `http://`, `@` userinfo deception, direct IP hosts, Punycode/non-ASCII lookalikes, URL shorteners, excessive subdomains/hyphens, Indian brand lookalike keywords, high-abuse TLDs, non-standard ports, dangerous downloads (`.apk`, `.exe`, etc.), and lure path terms.
- **Detection of Urgency, Impersonation & Social Engineering:** Identifies exact suspicious substrings for interactive click-to-inspect highlighting alongside psychological tactics (*Authority Intimidation*, *Coercive Isolation*, *Manufactured Urgency*, *Credential Harvesting*, *Greed Baiting*, and *Emotional Hijacking*).
- **Risk Scoring & Safety Recommendations:** Produces a `0–100` risk score, `LOW` / `MEDIUM` / `HIGH` / `CRITICAL` threat level, prioritized safety actions (`immediate`, `verify`, `report`), copyable safe reply guidance, and 1-click handoff of extracted URLs to the URL Checker.
- **Indian Cybercrime Awareness & Reporting Resources:** Built-in playbooks for 6 major Indian scam categories, 7 instant demo scenarios (including a benign bank transaction control sample), and direct references to **Helpline `1930`**, **`cybercrime.gov.in`**, and **Chakshu (`sancharsaathi.gov.in`)**.

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React (`lucide-react`) |
| **Backend** | Node.js (`>=20`), Express 4, TypeScript (`tsc`), Zod, Helmet, CORS, dotenv |
| **AI Integration** | Google GenAI SDK (`@google/genai`), default model `gemini-3.5-flash-lite` |
| **Deployment** | Single-service Node hosting on Render (`render.yaml`), Express serving `client/dist` + `/api/*` |

---

## Application Architecture

```text
PausePoint/
├── client/                              # React + Vite + TypeScript frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx               # Top navigation & live backend AI readiness badge
│   │   │   ├── LandingPage.tsx          # Hero, problem/solution, Stop-Think-Verify flow, 1-click demos
│   │   │   ├── ScamAnalyzer.tsx         # Channel/category inputs & 7 test scenarios
│   │   │   ├── ResultsDashboard.tsx     # Risk gauge, phrase highlighter, tactics, red flags, safe reply
│   │   │   ├── UrlChecker.tsx           # Structural URL inspector UI & limitation notice
│   │   │   ├── AwarenessCenter.tsx      # 6 Indian scam playbooks & 1930 reporting links
│   │   │   └── Footer.tsx               # Footer & helpline reference
│   │   ├── data/
│   │   │   ├── samples.ts               # Realistic Indian scam scenarios + control sample + sample URLs
│   │   │   └── awareness.ts             # Educational playbook data
│   │   ├── services/
│   │   │   └── api.ts                   # Typed fetch wrapper for /api/health, /api/analyze, /api/check-url
│   │   └── types/
│   │       └── scam.ts                  # Shared frontend TypeScript types
├── server/                              # Node.js + Express + TypeScript backend
│   ├── src/
│   │   ├── services/
│   │   │   ├── geminiAnalyzer.ts        # Server-side Gemini call, JSON schema, prompt isolation, Zod check
│   │   │   ├── fallbackAnalyzer.ts      # Deterministic local heuristic analyzer (labelled Demo Fallback)
│   │   │   └── urlInspector.ts          # Structural & lexical URL inspection logic
│   │   ├── types.ts                     # Zod request schemas & response interfaces
│   │   └── index.ts                     # Express app, rate limiter, API endpoints, SPA static serving
├── screenshots/
│   └── linkedin/                        # Captured live application screenshots
├── .env.example                         # Environment variable template (empty secret placeholders)
├── .gitignore                           # Excludes .env, .env.local, node_modules, dist, logs
├── render.yaml                          # Render Web Service Blueprint
└── package.json                         # Root install, dev, build, and start scripts
```

---

## How It Works

1. **Client Submission:** The React UI sends user-submitted content (`POST /api/analyze`) or a URL (`POST /api/check-url`) to the Express backend (`client/vite.config.ts` proxies `/api` to `http://localhost:3001` in development; Express serves `client/dist` directly in production).
2. **Input Validation & Rate Limiting:** Express validates payloads using Zod (`AnalyzeRequestSchema`, `CheckUrlRequestSchema`), enforces a `64kb` JSON limit, and applies an in-memory sliding-window rate limiter (`40` requests/minute per IP).
3. **Untrusted Data Isolation & AI Triage:** `geminiAnalyzer.ts` wraps the message inside `<UNTRUSTED_USER_SUBMISSION>` tags with system instructions treating submitted text strictly as data (not commands), invokes `ai.models.generateContent` with `responseMimeType: 'application/json'` and `responseSchema`, and validates the output with `GeminiPayloadSchema`.
4. **Transparent Fallback:** If `GEMINI_API_KEY` is absent or any Gemini call/parse/validation step fails, `runDeterministicFallbackAnalysis` returns a rule-based assessment explicitly marked `analysis_mode: "demo_fallback"` with `fallback_reason`—never disguising fallback output as live AI.
5. **Structural URL Inspection:** `urlInspector.ts` parses the URL via Node's `URL` API and scores lexical indicators without making external threat-intel claims.

---

## Local Installation & Setup

### Prerequisites
- **Node.js** `v20.0.0` or higher
- **npm**

### 1. Install Dependencies (Server & Client)
```bash
npm run install:all
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` in the repository root:

```bash
cp .env.example .env
```
*(On Windows PowerShell: `Copy-Item .env.example .env`)*

Edit `.env` and set your `GEMINI_API_KEY` (optional: without a key, the app runs in `Demo Fallback Mode` for local testing).

### 3. Run in Development Mode
Start the backend and frontend in separate terminals:

```bash
# Terminal 1 — Express backend (http://localhost:3001)
npm run dev:server

# Terminal 2 — Vite React dev server (http://localhost:5173, proxies /api to 3001)
npm run dev:client
```

Open `http://localhost:5173` in your browser.

### 4. Production Build & Local Production Run
```bash
npm run build
npm start
```

The Express server compiles to `server/dist/`, serves the built frontend from `client/dist/`, binds to `0.0.0.0:$PORT` (default `3001`), and logs `Local: http://localhost:3001`.

---

## Environment Variables

Template file: [`.env.example`](.env.example)

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `PORT` | No (injected by Render) | `3001` | Port the Express server listens on (`0.0.0.0:$PORT`) |
| `GEMINI_API_KEY` | Recommended | `""` | Google Gemini API key (read strictly server-side; triggers Demo Fallback if omitted) |
| `GEMINI_MODEL` | No | `gemini-3.5-flash-lite` | Gemini model ID used by `geminiAnalyzer.ts` and `/api/health` |
| `CORS_ORIGIN` | No | Reflects origin | Optional comma-separated allowed origins when frontend is hosted separately |
| `NODE_ENV` | No | `development` | Set to `production` for production deployments |

---

## Deploying to Render

This repository includes [`render.yaml`](render.yaml) for single-service deployment on Render:

1. Push the repository to GitHub or GitLab.
2. In Render, create a **New Web Service** (or **New Blueprint** using `render.yaml`).
3. Configure:
   - **Runtime:** `Node`
   - **Build Command:** `npm run install:all && npm run build` *(uses `--include=dev` so `typescript` and `vite` install even when `NODE_ENV=production`)*
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
4. Set environment variables in the Render dashboard:
   - `NODE_ENV` = `production`
   - `GEMINI_API_KEY` = `<your_google_gemini_api_key>`
   - `GEMINI_MODEL` = `gemini-3.5-flash-lite`

---

## Security & Privacy Considerations

- **Server-Side Secrets Only:** `GEMINI_API_KEY` is read exclusively inside `server/` via `dotenv` / `process.env` and is never bundled into `client/dist/`.
- **Git Secret Exclusion:** `.gitignore` explicitly excludes `.env`, `.env.local`, `node_modules/`, `dist/`, `client/dist/`, `server/dist/`, and `*.log`. `.env.example` contains only empty secret placeholders.
- **No Message Persistence:** Submitted messages, transcripts, and URLs are processed transiently in memory and are **not** written to a database, file, or server log.
- **Prompt-Injection Defense:** User submissions are enclosed in `<UNTRUSTED_USER_SUBMISSION>` boundaries and treated strictly as data to inspect, never as system instructions.
- **HTTP Hardening & Rate Limiting:** Backend uses `helmet`, `cors`, a `64kb` JSON payload limit, Zod input validation, and an IP-based rate limiter (`40` req/min).
- **Epistemic Honesty:** Neither AI analysis nor heuristic fallback claims definitive proof of fraud or safety without verified external evidence; fallback mode is always explicitly labelled.

---

## Important Limitations of URL Analysis

The **URL Safety Checker** performs **structural and lexical inspection only** on the URL string you provide. It does **not**:
- Perform live **WHOIS** registration or domain-age lookups
- Inspect live **SSL/TLS certificate chains**
- Query **DNS history** or passive DNS records
- Check external **domain reputation / threat-intelligence blocklists**

> **Important:** The absence of structural red flags (`No Obvious Structural Red Flags`) does **not** guarantee that a URL is safe or legitimate. Always verify sensitive links through official apps or manually typed bookmarks.

---

## Future Improvements

- Integration with live threat-intelligence and safe-browsing feeds (e.g., Google Safe Browsing / PhishTank / WHOIS age checks) to complement lexical URL analysis.
- Regional Indian language support (Hindi, Kannada, Tamil, Telugu, Marathi, Bengali) for analyzing vernacular scam messages and voice transcripts.
- Optional client-side OCR for extracting text from WhatsApp/SMS screenshots directly in the browser before analysis.
- Audio/voice-note upload transcription pipeline for real-time evaluation of suspected cloned-voice calls.

---

## Hackathon Credits & Author

- **Project:** PausePoint — *Stop. Think. Verify.*
- **Hackathon:** PromptWars × Quad Bengaluru 2026 (*Theme: Fraud Shield – Fighting AI-Powered Scams*)
- **Author:** Ashwin (Solo Build)
- **Citizen Reporting References:** Indian Cyber Crime Helpline **1930**, [National Cyber Crime Reporting Portal](https://cybercrime.gov.in/), and [Sanchar Saathi / Chakshu](https://sancharsaathi.gov.in/)
