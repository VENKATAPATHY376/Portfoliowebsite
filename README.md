# VENKATAPATHY S. — Portfolio

A Swiss editorial portfolio built with Next.js App Router, TypeScript, GSAP and Lenis.

## Run locally

Requirements: Node.js 18.17+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm run start
```

## Before launch

1. Content lives in `src/data/profile.ts` and `src/data/projects.ts`, written from the résumé. Confirm you are happy to publish the YaazTech project details, and add `href` links when repos or demos exist.
2. `public/Venkatapathy_S_Resume.pdf` is your résumé and includes your phone number. Replace it with a version without one if you prefer.
3. Update `metadataBase` in `src/app/layout.tsx` to your deployed domain.
4. Add a favicon and social preview image under `public/`.
5. Confirm the contact address and social profile URLs.
6. Run `npm run build` locally and resolve any environment-specific issues before deployment.

## Contact form

The form posts to `src/app/api/contact/route.ts`, which emails you through [Resend](https://resend.com) (free tier). It validates input, ignores bots with a hidden honeypot field, and limits each IP to 5 messages per 10 minutes.

1. Create a Resend account and an API key.
2. In Vercel (Project Settings, Environment Variables) add `RESEND_API_KEY`, then redeploy. Optionally add `CONTACT_TO_EMAIL` and `CONTACT_FROM`; see `.env.example`.
3. For local testing, copy `.env.example` to `.env.local` and put your Resend key after `RESEND_API_KEY=`. Restart `npm run dev` after changing environment variables. Never put a real key in `.env.example` or commit it to Git.

Until `RESEND_API_KEY` is set, the form shows an "email me directly" message instead of failing silently. With Resend's default sender, mail only reaches the address you signed up with; verify a domain to change that.

## Deploy to Vercel

Push the project to a Git repository, import it in Vercel, keep the detected Next.js settings, configure `RESEND_API_KEY` in the project environment variables, and deploy.

## Architecture notes

- The homepage is a Server Component; Lenis smooth scrolling, the project viewer and the GSAP motion are small Client Components.
- Content is typed and centralized in `src/data/profile.ts` and `src/data/projects.ts`.
- GSAP drives two motions only: the hero entrance, and the timeline line filling on scroll. Lenis is synced to ScrollTrigger.
- Reduced-motion preferences disable Lenis and the GSAP motion.

## Content integrity

All copy comes from details supplied by the owner. No metrics, outcomes or experience have been invented.

## Design

The site is locked to the Swiss editorial / brutalist direction: paper background, black rules, one red accent, oversized uppercase Archivo headlines and Inter body text. Tokens and type are in `src/app/swiss.css` (set by `data-theme="swiss"` on `<html>`); shared layout is in `src/app/globals.css`. The 3D scene and the other four themes were removed, so there is no Three.js dependency.
