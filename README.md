# BlinkSites

A premium, dark-mode landing page for **BlinkSites** — a digital agency that builds fast, modern websites for local businesses and MSMEs. Single-page marketing site plus three fully-themed "live demo" sample sites that double as lead drivers.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## Features

- **Hero, trust bar, value props, portfolio, process, lead form, footer** — a complete conversion-focused one-pager.
- **Three bespoke demo sites** at `/work/aurora`, `/work/halo`, `/work/northbeam` — each with its own colors, fonts, and content (café, salon, interiors). All CTAs route back to the BlinkSites booking form.
- **Animated logo** — a custom "spark" mark with a gradient wordmark.
- **Subtle motion** — scroll reveals, a drifting hero aurora, parallax demo heroes.
- **Lead form** — posts to [Web3Forms](https://web3forms.com) with a honeypot + inline success state.
- **SEO-ready** — sitemap, robots, favicon, and auto-generated OpenGraph / Twitter share images.
- **Vercel Analytics** — visits + conversions tracked automatically once deployed.

---

## Tech stack

| Concern    | Choice                                  |
| ---------- | --------------------------------------- |
| Framework  | Next.js 14 (App Router) + TypeScript    |
| Styling    | Tailwind CSS (custom dark theme)        |
| Animation  | Framer Motion                           |
| Fonts      | Plus Jakarta Sans + Inter (`next/font`) |
| Icons      | lucide-react                            |
| Forms      | Web3Forms (client-side POST)            |
| Analytics  | @vercel/analytics                       |
| Hosting    | Vercel                                  |

---

## Getting started (local)

Requires **Node.js 18.17+**.

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.local.example .env.local
# then edit .env.local (see below)

# 3. Run the dev server
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Command         | What it does                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Start the dev server with hot reload  |
| `npm run build` | Production build                      |
| `npm run start` | Serve the production build locally    |
| `npm run lint`  | Run ESLint                            |

---

## Environment variables

Copy `.env.local.example` → `.env.local` and fill in:

| Variable                     | Required | Description                                                                                     |
| ---------------------------- | -------- | ----------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_WEB3FORMS_KEY`  | Yes\*    | Free access key from [web3forms.com](https://web3forms.com). Routes lead submissions to your inbox. |
| `NEXT_PUBLIC_SITE_URL`       | Yes      | Your live URL with no trailing slash (e.g. `https://blinksites.com`). Used for canonical, sitemap, and OG tags. |

\* Without a Web3Forms key, the lead form shows a **simulated** success state so local previews work — but no email is sent.

---

## Project structure

```
app/
  layout.tsx            Root layout, fonts, metadata, analytics
  page.tsx              Main one-page composition
  globals.css           Tailwind + custom utilities
  icon.svg              Favicon / app icon
  opengraph-image.tsx   Auto-generated social share image
  twitter-image.tsx     Twitter card (re-exports OG image)
  sitemap.ts            /sitemap.xml
  robots.ts             /robots.txt
  work/[slug]/page.tsx  Dynamic demo sample pages (SSG)
components/
  Nav.tsx
  ui/                   Logo, Button, GlassCard, DeviceMockup, Reveal
  sections/             Hero, TrustBar, ValueProps, Portfolio, Process, LeadForm, Footer
  demo/DemoLanding.tsx  Shared, theme-driven demo template
lib/
  content.ts            All landing-page copy + portfolio data
  demos.ts              The 3 demo themes + content
  fonts.ts              Per-demo display fonts
```

To edit copy, change `lib/content.ts`. To edit a demo, change `lib/demos.ts`.

---

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new) — Next.js is auto-detected, no config needed.
3. Add environment variables (`NEXT_PUBLIC_WEB3FORMS_KEY`, `NEXT_PUBLIC_SITE_URL`) in **Settings → Environment Variables**.
4. Deploy, then connect your custom domain under **Settings → Domains**.

See the full step-by-step guide in the project handover notes.

---

## License

Proprietary — © BlinkSites. All rights reserved.
