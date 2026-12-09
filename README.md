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
| `programs.ts` | The 3 Master VA programs, prices, topics, flyers |
| `stories.ts` | Student quotes and wins |
| `posts.ts` | Blog articles |
| `faqs.ts` | FAQ questions and answers |
| `site.ts` | Name, Instagram, menu links |

Graduate stories and blog posts are empty for now. The Stories and Blog pages and menu links appear once you add some.

## How applications work right now

Until Paystack is set up, the apply form ends by opening **WhatsApp** (0815 872 3851) or **email** (detrybeacademy@gmail.com) with the application already written out. The applicant just presses send. The contact form works the same way.

## Settings (environment variables)

See `.env.example` for the full list. Add them in Vercel under **Project → Settings → Environment Variables**.

| Name | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your live address, e.g. `https://detrybeacademy.com` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional. WhatsApp buttons (defaults to 2348158723851) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional. Email shown on the site (defaults to detrybeacademy@gmail.com) |
| `NEXT_PUBLIC_PAYMENTS_ENABLED` | Set to `true` to turn on Paystack payments |
| `PAYSTACK_SECRET_KEY` | Taking payments |
| `RESEND_API_KEY`, `EMAIL_FROM`, `ADMIN_EMAIL` | Receipts, new-application alerts, contact form |
| `MAILCHIMP_API_KEY`, `MAILCHIMP_AUDIENCE_ID` | Newsletter sign-up (optional) |

Never commit `.env.local`. It is already in `.gitignore`.

## Turning on Paystack later

1. Check the prices in `src/content/programs.ts` (general ₦30,000, personal ₦45,000).
2. In Vercel add `PAYSTACK_SECRET_KEY` and set `NEXT_PUBLIC_PAYMENTS_ENABLED=true`.
3. Redeploy. The apply form then gets a 4th step to pay.

## How payment works (once turned on)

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
