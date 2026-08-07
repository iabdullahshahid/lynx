export const SITE = {
  name: "LYNX",
  tagline: "Code Explainer",
  title: "LYNX — AI Code Explainer",
  description:
    "Paste any code snippet and get a clear explanation, bugs, complexity, and suggested fixes — powered by Gemini.",
  demoUrl: "https://lynx.algoriphy.com/",
  email: "ashahid.dev@gmail.com",
} as const;

export const HERO = {
  badge: "AI Explainer",
  heading: "Paste your code. Get clarity.",
  subheading:
    "Drop any snippet and Lynx walks you through what it does — clearly, with bugs and fixes.",
  placeholder: "Paste your code here…",
} as const;

export const DEVELOPER = {
  name: "Abdullah Shahid",
  experience: "10+ years",
  summary:
    "Full-stack developer building custom solutions across frontend, backend, and apps. Focused on clean product experiences and practical AI tooling.",
  focus: [
    "Full-stack web apps",
    "Custom product solutions",
    "Frontend & backend systems",
    "Mobile & cross-platform apps",
  ],
} as const;

export const USE_CASES = [
  {
    title: "Learn unfamiliar code faster",
    description:
      "Paste a snippet you just inherited and get a plain-language walkthrough before you dive into the repo.",
  },
  {
    title: "Catch bugs before review",
    description:
      "Spot syntax issues, logic mistakes, and edge cases early — then copy a suggested fix into your editor.",
  },
  {
    title: "Explain code to teammates",
    description:
      "Turn dense functions into clear summaries you can share in PRs, standups, or mentoring sessions.",
  },
  {
    title: "Interview & practice prep",
    description:
      "Break down algorithms and complexity so you understand not just what the code does, but why.",
  },
] as const;

export const ASSETS = {
  logo: "/images/logo.png",
  favicon: "/images/favicon.png",
  dayIcon: "/images/day.png",
  nightIcon: "/images/night.png",
  screenshot: "/screenshots/1.png",
} as const;
