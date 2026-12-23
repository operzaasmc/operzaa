# OPERZAA website

Marketing website for OPERZAA (Operzaa SMC Ltd), *the operating engine behind growing businesses*. Live address: https://operzaa.com
Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Quick start

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # optional: every integration is optional
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build (`PORT` env var, default 3000) |
| `npm run typecheck` | TypeScript check |
| `npm run check:links -- <url>` | QA crawl: status codes, one H1, titles/descriptions/canonicals, JSON-LD, anchors |

## Positioning

OPERZAA is presented as a technology-enabled growth partner, *the operating engine behind growing businesses*, not as an SEO or marketing agency. The site is organized around three outcomes:
- **Visibility:** being discovered across search, AI answers and digital channels.
- **Growth:** qualified prospects, customers and revenue operations.
- **Operations:** customer experience and efficiency through people, technology and AI.

The four divisions deliver those outcomes. SEO & AI Search Optimization is the lead *visibility capability*. It keeps its own in-depth page and published pricing, but it doesn't define the brand. Keep homepage copy outcome-led and free of SEO task lists.

## Where to edit content

| What | File |
| --- | --- |
| Company details, domain, contact details, Tag Manager ID | `src/config/site.ts` |
| Privacy policy and terms | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` |
| Leadership profiles (section hidden while empty) | `leadership` in `src/app/about/page.tsx` |
| Redirects from old addresses | `next.config.ts` |
| Navigation and CTAs | `src/content/navigation.ts` |
| The three outcomes (Visibility, Growth, Operations) | `src/content/outcomes.ts` |
| Divisions and services (`drives` links each division to its outcomes) | `src/content/services.ts` |
| Industry pages | `src/content/industries.ts` |
| Pricing, comparison table, exclusions | `src/content/pricing.ts` |
| Home and assessment FAQs | `src/content/faqs.ts` |
| Insights articles and categories | `src/content/insights.ts` |
| Case studies and testimonials (empty until real) | `src/components/sections/Proof.tsx` |

Nothing is invented. Case studies and testimonials show a labelled **placeholder** until they're real. An empty phone number, address or leadership list is simply left off the page.

**Publishing an article:** in `src/content/insights.ts`, set `status: "published"`, add `publishedAt` (YYYY-MM-DD), replace the editor notes, and use a real named author if you have one. Published articles are indexed, added to the sitemap and given BlogPosting schema. Drafts are labelled, noindex and kept out of the sitemap, and their editor notes only show in development. The first article in the list is the featured one.

## Visual design system

The layout is editorial: split heroes, numbered lists and restrained cards on a navy, sand and white base. A colour layer sits on top of it:
- dark sections lit by soft teal, azure and iris glows
- a teal-to-violet brand gradient on a few key words
- one colour per outcome, used on icons, labels and accents

| Piece | Where |
| --- | --- |
| Colour tokens: navy and teal brand core, plus azure, iris and coral supporting hues | `src/app/globals.css` (`@theme`) |
| Outcome and division colours: Visibility teal, Growth coral, Operations iris, AI & Automation azure | `src/lib/hues.ts` |
| Gradient lighting for dark sections (`<Aurora />`) | `src/components/ui/Aurora.tsx` |
| Brand gradient on key words, and the call-to-action panel's background | `text-gradient-brand`, `text-gradient-brand-ink` and `bg-mesh` in `globals.css` |
| Buttons, cards and section headings | `src/components/ui/Button.tsx`, `src/components/sections/Cards.tsx`, `src/components/ui/Typography.tsx` |

Motion is decorative only, and every animation stops for visitors who prefer reduced motion.

## Forms

The contact form and the free visibility assessment both work the same way:

1. The browser checks the fields, then posts them to `/api/contact/` or `/api/assessment/`.
2. The server checks them again, drops spam (a honeypot field plus a minimum fill time), and limits each IP to 10 submissions per 10 minutes and 32 KB each.
3. The lead is delivered:
   - to `LEAD_WEBHOOK_URL` and/or Resend, if they're set and working
   - otherwise through **FormSubmit**, which emails **contact@operzaa.com** (the default, no account needed)
4. The visitor moves to `/thank-you/`, which reports one `generate_lead` event. If delivery fails, the form says so, keeps everything typed and shows the email address.

In development, leads are printed to the terminal and no email is sent.

**FormSubmit activation:** the first submission from a new web address can trigger an activation email to the inbox. Click its link once.

**Webhook payload:**

```json
{ "type": "contact|assessment", "submittedAt": "ISO date", "source": "URL of the page the form was sent from", "data": { "...form fields": "" } }
```

**Visibility assessment:** requests are reviewed by a person, and the site never claims an automated audit ran. To add an automated engine later, implement the `AssessmentEngine` interface in `src/lib/assessment-engine.ts`.

## Analytics and consent

- Google Tag Manager `GTM-ML9MT3TP` loads GA4. The ID is `gtmId` in `src/config/site.ts`; clearing it removes both analytics and the cookie banner.
- Consent Mode v2 starts with everything denied. Analytics storage is granted only after "Accept analytics". Advertising storage is never granted.
- The choice is kept in the browser (`oz_consent`) and can be changed with "Cookie settings" in the footer. Rejecting also deletes the `_ga` cookies. A Global Privacy Control signal always counts as a rejection.
- The container loads on the first interaction or after 5 seconds, and straight away on `/thank-you/`. It never loads on `localhost`.
- Code: `src/components/analytics/`, `src/lib/consent.ts`, `src/lib/thank-you.ts`.

## Environment variables

All optional. See `.env.example` for notes.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Only for a copy on another address. The default is `https://operzaa.com`. |
| `NEXT_PUBLIC_BOOKING_URL` | Replaces the booking calendar on `/book-a-discovery-call/` with another full `https://` link. The default is `https://cal.com/operzaa/discovery-call` (`bookingUrl` in `src/config/site.ts`). |
| `LEAD_WEBHOOK_URL` | Sends each submission as JSON to Zapier, Make, n8n, a CRM or your API instead of FormSubmit. |
| `RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL`, `LEAD_FROM_EMAIL` | Emails each submission through Resend instead of FormSubmit. The sending domain must be verified. |

## Deployment

### Vercel
The GitHub repository is `operzaasmc/operzaa`. `vercel.json` sets the framework to Next.js, so a project first created for the old static site still builds correctly. Pushing to the branch Vercel uses for production (normally `main`) publishes the site. Other branches get a preview address.

### Any Node.js host (VPS, Render, Railway, Docker…)
```bash
npm ci
npm run build
PORT=3000 npm start
```
Put it behind HTTPS (for example Nginx or Caddy). A static export isn't possible because the form API routes need a server.

### Security and reliability (already in the code)
- Security headers on every response (`next.config.ts`): a narrow Content-Security-Policy (`frame-ancestors`, `object-src`, `base-uri`, `form-action`), HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`. No `X-Powered-By`.
- Branded error pages: `src/app/not-found.tsx` (404), `src/app/error.tsx` (a page fails to render) and `src/app/global-error.tsx` (the whole layout fails).
- The per-IP rate limit is held in memory per server instance. On Vercel or other serverless hosts, also add a rate-limit rule for `/api/contact/` and `/api/assessment/` in the platform firewall.

### After deploying
- Run `npm run check:links -- https://your-domain`.
- Submit `https://operzaa.com/sitemap.xml` to Google Search Console and Bing Webmaster Tools.
- Send a test enquiry and a test assessment request, and confirm both arrive at contact@operzaa.com.
- Run PageSpeed Insights on the home page and the SEO page.

## Still to add

- [ ] Send one real test through each form after publishing, and activate FormSubmit if it asks.
- [ ] Make one real test booking on the live `/book-a-discovery-call/` page, then cancel it in Cal.com.
- [ ] Phone number and address, if you want them public (`src/config/site.ts`).
- [ ] Leadership names, roles and bios (`src/app/about/page.tsx`).
- [ ] Real case studies and testimonials, with client permission, in `Proof.tsx`.
- [ ] Review the 3 draft articles, then publish.
- [ ] Social profile links (`social` in `site.ts`), once the profiles exist.

## Notes

- Page addresses end in a slash (`trailingSlash` in `next.config.ts`) because those are the addresses Google has indexed.
- The free review is called **Free Visibility Assessment** everywhere. Its button label lives in `SECONDARY_CTA` (`src/content/navigation.ts`); it replaces the brief's "Get a Free Website Audit" so the button matches the page it opens.
- Spelling is US English (matching "Optimization"), except "enquiry", which the brief uses.
- `/llms.txt` is an optional plain-text summary for AI systems. It isn't a ranking factor.
- Security headers are set in `next.config.ts`.
- `QA-REPORT.md` records what was tested before launch and what still needs external setup.
