# RimansTech Industries

Premium website for RimansTech Industries — a London atelier for software, AI, and studio products.

## Stack

- Next.js (App Router)
- Tailwind CSS
- next-themes (dark / light)
- Generated atelier imagery in `public/images`

## Develop

```bash
npm install
npm run dev
```

## Atelier assistant

A streaming chat widget on every page. Paste `OPENAI_API_KEY` into `.env.local` (copy from `.env.example`) and restart `npm run dev`.

Optional: `RESEND_API_KEY` emails briefs from `/contact`. Turnstile keys, if set, gate the chat API.

## Contact / Firebase

Briefs from `/contact` are emailed with Resend and stored in Firestore collection `inquiries`.

Firestore rules must allow **create** on `inquiries` only. See the site assistant for the exact rules snippet.

## Contact / Supabase

The contact form posts to `/api/contact`. When you have a Supabase project:

1. Create a table `inquiries` with columns: `name`, `email`, `organisation`, `intent`, `message`, `created_at`.
2. Copy `.env.example` to `.env.local` and paste your URL and key.

Until those variables exist, the form still validates and confirms — so the site is complete without a database.

## Products

Studio products are first-class on this site:

- **AI Quest** — physical waitlist (Amazon) + digital enquiry
- **Young AI Explorers** — book, live on Amazon
- **Young AI Explorer** — platform, ages 9–14
- **Younger AI Explorer** — younger learners
