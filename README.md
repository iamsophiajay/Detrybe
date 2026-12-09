# De’trybe Academy website

The website for De’trybe Academy, built with Next.js and hosted on Vercel. Visitors can read about the academy, browse programs, apply in 4 short steps and pay a deposit or the full fee with Paystack.

The design follows the approved wireframes: Poppins font, deep purple `#3C096B`, mobile-first.

## Run it on your computer

1. Install Node.js 20 or newer.
2. Install packages:
   ```bash
   npm install
   ```
3. Copy the example settings and fill them in:
   ```bash
   cp .env.example .env.local
   ```
4. Start the site:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000.

## Where to change the content

All the text that changes often lives in `src/content/`:

| File | What it holds |
| --- | --- |
| `programs.ts` | Programs, fees, deposits, dates, modules |
| `stories.ts` | Graduate quotes on the home and stories pages |
| `posts.ts` | Blog articles |
| `faqs.ts` | FAQ questions and answers |
| `site.ts` | Name, Instagram, menu links |

**Before launch:** replace every `[bracketed]` placeholder. While a program’s `fee` or `deposit` is `null`, the site shows “Fee coming soon” and online payment for it stays off.

## Settings (environment variables)

See `.env.example` for the full list. Add them in Vercel under **Project → Settings → Environment Variables**.

| Name | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your live address, e.g. `https://detrybeacademy.com` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp buttons (digits only, with country code) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email shown on the contact page |
| `PAYSTACK_SECRET_KEY` | Taking payments |
| `RESEND_API_KEY`, `EMAIL_FROM`, `ADMIN_EMAIL` | Receipts, new-application alerts, contact form |
| `MAILCHIMP_API_KEY`, `MAILCHIMP_AUDIENCE_ID` | Newsletter sign-up (optional) |

Never commit `.env.local`. It is already in `.gitignore`.

## How payment works

1. The visitor fills in the apply form (`/apply`).
2. The server works out the amount from `programs.ts` and starts a Paystack payment (`/api/paystack/initialize`). The browser never decides the price.
3. The visitor pays on Paystack’s secure page and comes back to `/apply/success`, which checks the payment with Paystack.
4. Paystack also calls `/api/paystack/webhook`. The site checks Paystack’s signature, then emails the student a receipt and emails `ADMIN_EMAIL` the full application.

**Paystack setup:** in the Paystack dashboard, go to **Settings → API Keys & Webhooks** and set the webhook URL to `https://YOUR-DOMAIN/api/paystack/webhook`. Use the `sk_test_` key while testing, then swap it for the `sk_live_` key.

## Deploy on Vercel

1. In Vercel, click **Add New → Project** and import this GitHub repo.
2. Add the environment variables.
3. Click **Deploy**. Every push to `main` then updates the live site.

## Not in this first version (Phase 2)

- Student logins, dashboards and progress tracking
- A database of applications (for now they arrive by email and in the Paystack dashboard)
- File upload for CVs (applicants share a link instead)
- An editor for content (edit the files in `src/content/` for now)

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the site for local work |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` | Check the code for problems |
