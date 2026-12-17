# OPERZAA website

The marketing website for **OPERZAA** (Operzaa SMC Ltd), live at https://operzaa.com.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4 + Lucide icons**. Every page is statically generated at build time, so the site is fast and cheap to host.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
npm start          # serve the production build
```

Node.js 20 or newer is required.

## Deploying

The repository is connected to Vercel (team Operzaa_Tec_1, project `operzaa`). Every push to `main` deploys to production and every pull request gets a preview URL.

`vercel.json` sets `"framework": "nextjs"`, so Vercel builds the site as Next.js even though the project was originally created for the old static HTML site. No dashboard change should be needed. If a deployment ever serves raw files instead of pages, open **Vercel → Project → Settings → Build & Deployment** and set Framework Preset to **Next.js**, with Build Command, Output Directory and Install Command left on their defaults.

Optional environment variable (Vercel → Settings → Environment Variables):

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_LEAD_ENDPOINT` | Send all form submissions as JSON to your own endpoint (CRM, Zapier/Make/n8n webhook, or a future audit engine) instead of FormSubmit. |

## Where to change things

| What | File |
| --- | --- |
| Company facts, contact email, phone/address placeholders, booking link, GTM ID | `src/content/site.ts` |
| Service divisions and their copy | `src/content/services.ts` |
| SEO & AI Search Optimization page | `src/app/services/seo-ai-search-optimization/page.tsx` |
| Industries | `src/content/industries.ts` |
| Pricing packages, comparison table and pricing FAQ | `src/content/pricing.ts` |
| Homepage FAQ | `src/content/faqs.ts` |
| Form fields (contact, assessment, pop-up) | `src/content/forms.ts` |
| Insights articles and categories | `src/content/insights.ts` |
| Colours, fonts, buttons, form styles | `src/app/globals.css` |

### Placeholders to fill in

Placeholders are visibly labelled on the site and never presented as real proof.

- **Discovery call booking**: set `bookingUrl` in `src/content/site.ts` to a Calendly / Cal.com / HubSpot Meetings link. The contact page then embeds the calendar instead of the placeholder.
- **Phone number and address**: set `contact.phone` / `contact.address`. Empty values are hidden.
- **LinkedIn / X**: set `social.*`. They are added to the Organization schema automatically.
- **Case studies and testimonials** (homepage): replace the `Placeholder` blocks in `src/app/page.tsx` once a client approves publication.
- **Leadership team** (about page): replace the placeholder profiles in `src/app/about/page.tsx`.
- **Draft articles**: the three articles with `status: "draft"` are outlines. They show a DRAFT label, are `noindex`, and are left out of the sitemap and `llms.txt` until their status is changed to `"published"`.

### Adding an article

Add an object to `articles` in `src/content/insights.ts` with a unique `slug`, a `category`, `status: "published"`, a date and its sections. The table of contents, reading time, related articles, sitemap entry, `llms.txt` entry and BlogPosting schema are generated automatically.

## Forms and lead tracking

- Contact form, free visibility assessment and the discovery-call pop-up post to FormSubmit's AJAX endpoint, which emails `contact@operzaa.com` (`src/lib/leads.ts`). Each form validates in the browser and shows a clear error state if sending fails.
- On success the visitor goes to `/thank-you/?form=…`, which pushes `generate_lead` (with `form_type`) to the dataLayer once per real submission.
- The free assessment goes through `src/lib/assessment.ts`. It is a human-led review today; to connect an automated audit engine later, implement `AssessmentProvider` there. Nothing on the site claims an automated audit has run.

## Analytics and consent

Google Tag Manager `GTM-ML9MT3TP` loads on first interaction or after 5 seconds (immediately on `/thank-you/`), behind Google Consent Mode v2 defaults of "denied". The cookie banner stores the choice in `localStorage.oz_consent`; Global Privacy Control is treated as a reject.

## SEO and AI discovery

- Unique titles, meta descriptions, canonical URLs, Open Graph and Twitter cards on every page (`src/lib/seo.ts`).
- JSON-LD: Organization + WebSite on every page, BreadcrumbList on inner pages, Service (with Offers on pricing), FAQPage only where the same FAQ is visible on the page, BlogPosting on published articles.
- `/sitemap.xml`, `/robots.txt` (AI crawlers explicitly allowed) and `/llms.txt` are generated from the content files, so they stay in sync.
- Old URLs redirect permanently: `/solutions/` → `/services/`, `/how-it-works/` → `/about/#approach`, `/blog/*` → `/insights/*`.
