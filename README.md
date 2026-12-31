# ARULRAJ.DEV — Digital Solutions Portfolio

Multi-page personal portfolio and lead-generation website for **Arulraj**, an independent **Digital Solutions Developer** based in India (`https://arulraj.dev`).

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **Zod**.

## Pages

- `/` — Home (Hero, Capability Strip, Services Preview, Featured Projects, Why Work With Me, 7-Step Process, Final CTA)
- `/services` — All 8 services with descriptions, problems solved, business benefits, deliverables, technologies, and individual inquiry CTAs
- `/projects` — Portfolio showcase with category filters (`Websites`, `Web Applications`, `SaaS`, `Dashboards`, `APIs`, `Desktop Applications`)
- `/projects/[slug]` — Reusable case-study detail page supporting overview, problem, solution, challenges, implementation, features, deliverables, optional verified results, screenshots, live URL, and GitHub URL
- `/about` — Introduction, approach, development interests, collaboration preferences, optional profile photo slot, and grouped **Technologies I work with** stack
- `/contact` — Validated project inquiry form, real email (`arulraj2024aj@gmail.com`), WhatsApp (`+91 8754202319`) with prefilled inquiry messages, LinkedIn, and GitHub
- `/privacy` — Simple, transparent privacy policy

## Local Development

```powershell
# If PowerShell says npm is not recognized after installing Node.js:
$env:Path = "C:\Program Files\nodejs;" + $env:Path

cd D:\1\portfolio
npm.cmd install
Copy-Item .env.example .env.local
npm.cmd run dev
```

Open `http://localhost:3000`.

## Updating Personal Information & Adding Real Projects

All editable content lives under `src/data/`:

- `src/data/site.ts` — Personal info, contact details, markets, navigation, About copy, optional profile photo (`public/images/portrait.jpg`)
- `src/data/services.ts` — All 8 services, deliverables, and technologies
- `src/data/projects.ts` — Replace clearly labeled sample/demo entries with your real personal projects (`isDemo: false`, `statusLabel: "Personal Project"`, add `liveDemoUrl`, `githubUrl`, optional `results`, and `screenshots` under `/public/images/projects/`)
- `src/data/tech.ts` — Technology categories and items
- `src/data/trust.ts` — Why Work With Me pillars
- `src/data/process.ts` — 7-step development process

## Contact Form Configuration (`/api/contact`)

The inquiry form validates input on both client and server and **never fakes delivery**. Until credentials are added, it returns HTTP `503` and provides instant **Send via WhatsApp**, **Open Email App**, and **Copy brief** buttons.

Configure either provider in `.env.local` (and in Vercel Environment Variables):

```env
# Option A: Resend email delivery
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_FROM_EMAIL=onboarding@resend.dev
CONTACT_TO_EMAIL=arulraj2024aj@gmail.com

# Option B: Any webhook (Make, Zapier, n8n, Slack, Discord)
CONTACT_WEBHOOK_URL=https://...
```

## Build & Deploy to Vercel

1. Verify locally:
   ```powershell
   npm.cmd run typecheck
   npm.cmd run build
   ```
2. Push this folder to a GitHub repository under `https://github.com/Arulraj25`.
3. Import the repo at [vercel.com](https://vercel.com/).
4. Add environment variables (`NEXT_PUBLIC_SITE_URL=https://arulraj.dev`, plus optional Resend/webhook keys).
5. Deploy, then connect **`arulraj.dev`** under **Project Settings → Domains**.
