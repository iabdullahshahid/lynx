# LYNX — AI Code Explainer

**Paste code. Get clarity.**

LYNX turns any code snippet into a clear explanation — with bugs, complexity, and a suggested fix you can copy. Built for developers who want answers fast, without leaving the browser.

[![LYNX product screenshot](./public/screenshots/1.png)](#live-demo)

<p align="center">
  <a href="#live-demo"><strong>Live demo →</strong></a>
  &nbsp;·&nbsp;
  <a href="#how-it-works">How it works</a>
  &nbsp;·&nbsp;
  <a href="#features">Features</a>
  &nbsp;·&nbsp;
  <a href="#setup">Setup</a>
</p>

---

## Live demo

> **[Open the live demo](https://YOUR_DEMO_URL)**  
> Replace `YOUR_DEMO_URL` in this README (and in `src/lib/constants.ts` → `SITE.demoUrl`) after you deploy.

Or run locally and open [http://localhost:3000](http://localhost:3000).

---

## What it is

LYNX is a free AI-powered code explainer. You paste a snippet, hit **Explain code**, and get a structured analysis in a split view:

| Left | Right |
| --- | --- |
| Your code (line numbers + copy) | Explanation · Bugs found · Suggested fix · Complexity / Lines / Language |

Powered by **Google Gemini** through a Next.js API route — your key stays on the server.

---

## How it works

```
Browser (paste code)
        ↓
   POST /api/explain
        ↓
   Gemini (structured JSON)
        ↓
   Modal tiles: explanation, bugs, fix, meta
```

1. Paste a snippet on the home page  
2. Press **Explain code** (or `⌘/Ctrl + Enter`)  
3. Lynx analyzes the code with Gemini  
4. Results open in a dark-friendly tile panel — every section is copyable  

---

## Features

- **Plain-language explanations** — understand unfamiliar code in seconds  
- **Bug detection** — syntax & logic issues with a count badge  
- **Suggested fix** — improved snippet ready to copy  
- **Complexity & language** — time complexity, line count, detected language  
- **One-click copy** — code panel and every result tile  
- **Dark mode by default** — light mode available via the header toggle  
- **Free to use** — no signup wall for the core experience  

---

## Screenshots

### Product overview

![LYNX overview](./public/screenshots/1.png)

---

## Built by

**Abdullah Shahid** — 10+ years in full-stack development.  
Custom solutions across frontend, backend, and apps.

Contact: [ashahid.dev@gmail.com](mailto:ashahid.dev@gmail.com)

---

## Setup

### 1. Install

```bash
npm install
```

### 2. Add your Gemini key

Create `.env.local`:

```bash
GEMINI_API_KEY=your_key_here
# Optional model override (default: gemini-3.6-flash)
# GEMINI_MODEL=gemini-3.5-flash
```

Get a key from [Google AI Studio](https://aistudio.google.com/apikey).

### 3. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Restart the server after changing env vars.

### 4. Deploy tip

Add `GEMINI_API_KEY` in your host’s environment settings (e.g. Vercel → Project → Settings → Environment Variables), then put the production URL in:

- this README (`Live demo` link)
- `SITE.demoUrl` in `src/lib/constants.ts`

---

## Tech stack

- **Next.js 16** (App Router)  
- **React 19** + **Tailwind CSS v4**  
- **Vercel AI SDK** (`ai` + `@ai-sdk/google`)  
- **Zod** structured output  
- **next-themes** (default dark)  
- **sonner** toasts  

---

## License

Private / personal project unless otherwise noted.
