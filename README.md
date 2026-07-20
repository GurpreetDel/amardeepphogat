# Amardeep Phogat — Tribute Website

A cinematic tribute website for Amardeep Phogat — actor, model and athlete
(Bewafa Tera Masoom Chehra 300M+ views, Fauji 2, Khara Khara Pani, Hum Jo
Baar Baar) — built for deployment at **https://amardeepphogat.vercel.app/**.

> ⚠️ This is an unofficial tribute site made by a friend. Biography, credits
> and quotes were compiled from public sources (Instagram @amardeep_phogat,
> IMDB nm12089936 — July 2026). Do not add invented facts about a real person;
> corrections welcome.

## Tech stack

- **Vite 7 + React 19 + TypeScript** — fast, modern build
- **Tailwind CSS v4** — styling (CSS-first config, no tailwind.config.js needed)
- **Framer Motion 12** — scroll reveals, parallax hero, micro-interactions
- **Fonts** — Playfair Display (display) + Space Grotesk (body)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Content

All content lives in **one file: `src/data/content.ts`** — bio, spotlight
cards, gallery, quotes and social links.

- **Photos** — image files live in `public/photos/`, referenced as
  `"/photos/name.jpg"`. Current photos come from his public Instagram
  (@amardeep_phogat).
- **Members page** — hash-routed at `#/members`
  (`src/components/Members.tsx`): ₹5,000 one-on-one sessions (gym, acting,
  fitness, diet, modeling, birthday video shoutout) plus a monthly
  subscription strip. All bookings go through Instagram DM
  (https://ig.me/m/amardeep_phogat); payment by UPI/bank transfer after
  confirmation — the site itself processes no payments.

## 🚀 Deploy to Vercel (amardeepphogat.vercel.app)

**Option A — via GitHub (recommended):**
1. Push this project to a GitHub repo named `amardeepphogat`.
2. On vercel.com: **Add New → Project → Import** the repo. Vercel auto-detects Vite.
3. Deploy. The project name `amardeepphogat` gives you `amardeepphogat.vercel.app`.

**Option B — via CLI:**
```bash
npm i -g vercel
vercel --prod
```

## Legal / etiquette notes

- Keep the "unofficial tribute" disclaimer visible (it's in the footer).
- Credit sources for any images and quotes you use.
- If Amardeep Phogat's team ever requests changes or takedown, comply promptly.
