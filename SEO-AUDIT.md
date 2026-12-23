# OPERZAA website — SEO & AI Search Optimization audit

**Date:** 2026-12-17
**Scope:** every page of the production build (29 HTML pages), plus `robots.txt`, `sitemap.xml`, `llms.txt`, the Open Graph image, the 404 page and response headers.
**Method:** a crawl of the production build with a page-by-page check of:
- metadata, headings and canonicals
- robots directives and the sitemap
- structured data and internal links
- page content in the server HTML

Mobile measurements were taken in a browser at 375px width on the same build.

## Update, 2026-12-23

- **Domain:** the site now defaults to `https://operzaa.com`, the live canonical host.
- **Addresses:** page addresses end in a slash, exactly as Google has indexed them. All 23 pages in the live sitemap keep their address, and older ones redirect permanently.
- **Now indexable:** the privacy policy, the terms, the first published article and its Business Growth category. The sitemap has 23 pages.
- **Analytics:** Google Tag Manager with a consent banner is in place.
- **Company details:** the Organization schema now includes the legal name.

The sections below describe the audit of 2026-12-17.

## Summary

| Area | Before | After |
| --- | --- | --- |
| Titles over 60 characters (truncated in results) | 16 of 19 indexable pages | 0 |
| Descriptions over 160 characters | 14 of 19 | 0 |
| Heading hierarchy | Insights listings jumped from H1 to H3; About reused the homepage H1 | Clean on every page |
| Structured data | Organization, WebSite, Service, FAQPage, BreadcrumbList | Plus a page node on every page and a service catalog on the Organization, all linked by `@id` |
| Sitemap `lastmod` | Build time on every page (changes on every deploy) | Real content date from config |
| Fonts preloaded on mobile | 5 files (103 KB) | 2 files (the label font loads without blocking) |
| `llms.txt` | Page list | Key facts, commitments, pricing model and page list |

The final crawl found no problems:
- Every link resolves.
- Every page has one H1, a title, a description, a self-referencing canonical, Open Graph and Twitter tags, and valid JSON-LD.
- No titles or descriptions are duplicated.

## Completed improvements

### Metadata
- **Titles:** rewritten to 60 characters or less on 16 pages, keeping the main search phrase and the brand. For example:
  - "Real Estate SEO, Local Search & Lead Management | OPERZAA"
  - "Customer Experience & Operations Outsourcing | OPERZAA"
- **Doubled brand removed:** "Contact OPERZAA — … | OPERZAA" and "About OPERZAA — … | OPERZAA" no longer repeat the name.
- **Descriptions:** rewritten to 160 characters or less on 14 pages. Each still says what OPERZAA does and for whom.

### Headings
- **About page:** the H1 is now "OPERZAA is a technology-enabled growth partner". The page previously reused the homepage H1. The new one is a clear, quotable definition of the entity.
- **Contact page:** the H1 is now "Talk to OPERZAA about your growth plans". It previously repeated the CTA headline used on other pages, in title case.
- **Insights listings:** on `/insights` and the category pages, article card titles are now H2s (they were H3s with no H2). `ArticleCard` has a new `headingLevel` prop, so related articles under an H2 still use H3.

### Structured data and entity clarity
All new structured data uses facts already on the site. Nothing was invented: no reviews, ratings, founding date, address, staff count or credentials.

**Page nodes (`webPageSchema` in `src/lib/seo.ts`):** every page now outputs a node of the right type:
- `AboutPage` for About
- `ContactPage` for Contact
- `CollectionPage` for the Services, Industries and Insights hubs and the Insights categories
- `WebPage` for everything else

Each node links to the WebSite and to its BreadcrumbList. The home, About and Contact nodes also link to the Organization. The nodes are generated automatically from the breadcrumb trail, so future pages get them too.

**Organization:** now has a `hasOfferCatalog` listing the four divisions and the SEO & AI Search Optimization service. Each entry points to the `Service` node on its own page. Search engines and AI systems can now see what OPERZAA offers from one entity.

**BreadcrumbList:** now has an `@id`, so page nodes can reference it.

**Kept as they were:**
- **FAQPage markup:** it matches visible FAQ content. Since 2023, Google shows FAQ rich results only for government and health sites, but the markup is still valid and helps AI systems parse question-and-answer content.
- **`BlogPosting`:** still output only for published articles, with an organization byline unless a real named author is supplied. Drafts get none.

### Indexability, sitemap and robots
- **Sitemap dates:** `lastmod` now comes from `siteConfig.contentUpdatedAt` in `src/config/site.ts`, not the build time. Published articles use their own `updatedAt` or `publishedAt`. Update the config date whenever page content changes.
- **Already correct:**
  - **The sitemap** contains exactly the 19 indexable pages.
  - **Ten pages are `noindex, follow` and kept out of the sitemap:**
    - the draft privacy policy
    - the 3 draft articles
    - the 6 Insights categories (empty until an article is published)
  - **robots.txt** allows all crawlers, including AI search crawlers, blocks `/api/` and lists the sitemap.
  - **Unknown URLs** return a real 404 with `noindex`.

### Internal linking
- Every indexable page is reachable from the header and footer, so there are no orphan pages, and every page is linked from all 29 pages.
- **Contextual links already in place:**
  - Division pages link to their related industries.
  - The SEO page links to pricing and the assessment.
  - The pricing page links to the other divisions.
  - Articles link to the assessment and to related articles.
  - The homepage outcome cards link to the SEO page and the division pages.

No changes were needed.

### AI search discoverability
- **`/llms.txt` adds a "Key facts" section**, all from existing site content:
  - what OPERZAA is and isn't
  - where it is based and the markets it serves
  - the three outcomes and the four divisions
  - the published pricing model
  - its commitments (no guaranteed rankings or AI citations, no link schemes or fake reviews)
  - how to get started
  - a "last reviewed" date
- **More in llms.txt:** links to the Home and Services pages, and published articles once there are any. The contact email is added automatically once it's supplied.
- **Already correct:**
  - Every page is pre-rendered, so the full text is in the HTML for crawlers that don't run JavaScript.
  - FAQ answers use native `<details>`, so they're in the HTML even when collapsed.
  - Scroll animations are progressive enhancement: content is visible without JavaScript.
  - The key pages state definitions plainly, for example "OPERZAA is a technology-enabled growth partner…" and the SEO page's explanations of SEO and AI search optimization.

### Mobile performance
Measured on the production build at 375px width. This is on localhost **without network or CPU throttling**, so treat the timings as best case. Sizes are compressed transfer sizes.

| Metric | Home | SEO & AI Search page |
| --- | --- | --- |
| Largest Contentful Paint (LCP) | 0.6 s (hero H1 text) | 0.4 s (hero intro text) |
| Cumulative Layout Shift (CLS) | 0 | 0 |
| HTML | 37 KB | 37 KB |
| JavaScript | 174 KB, 11 files | 174 KB |
| CSS | 14 KB | 14 KB |
| Fonts | 103 KB; preloads cut from 5 to 2 | same |
| DOM nodes | ~1,170 | ~1,190 |
| Images | 0 (LCP is text) | 0 |

**Change made:** IBM Plex Mono, used only for small labels, no longer preloads its three files. Inter and Plus Jakarta Sans still preload, because the headline and body text depend on them.

**Already in place:**
- self-hosted fonts with `font-display: swap`
- no layout shift
- static pages with long cache headers
- no horizontal overflow at 320px or 375px

## What still needs external configuration or real information

1. **Live domain:** done (`https://operzaa.com`).
2. **Redirects and HTTPS:** at your host or DNS, redirect HTTP to HTTPS and choose one host (www or not), redirecting the other. HSTS belongs at the host too (Vercel adds it automatically).
3. **Search engine accounts:** verify the site in **Google Search Console** and **Bing Webmaster Tools**, then submit `/sitemap.xml` to both. Bing's index feeds ChatGPT search and Microsoft Copilot, so it matters for AI visibility. Verification can use DNS, or the `verification` field in the root layout metadata.
4. **Official profiles:** create the company's real profiles (LinkedIn first) and add them to `social` in `src/config/site.ts`. They become `sameAs` links in the Organization schema, one of the strongest entity signals for search engines and AI systems.
5. **Contact details:** the business email (contact@operzaa.com) is in place. Add the phone number in `src/config/site.ts`. It appears on the contact page and in the Organization schema automatically.
6. **Proof:** publish real case studies and testimonials, with written client permission, in `src/components/sections/Proof.tsx`. Experience and trust signals are the biggest content gap for both rankings and AI citations.
7. **Articles:**
   - Review and publish the three drafts. This removes `noindex` and adds `BlogPosting` schema, a sitemap entry and an `llms.txt` entry.
   - Use a real named author with a short bio where possible.
   - Before publishing, shorten each title to about 50 characters or less, or add a separate SEO title. The current titles (58–71 characters) will be cut off in search results once the " | OPERZAA" suffix is added.
8. **Privacy policy:** done. The published policy and terms are at `/privacy/` and `/terms/`.
9. **Real-world performance:** after launch, run PageSpeed Insights on the live URLs, and watch Core Web Vitals in Search Console once there is real traffic.
10. **AI crawler policy (a business decision):** all crawlers are currently allowed, including AI search crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot) and model-training crawlers (GPTBot, Google-Extended, CCBot). To block training while staying visible in AI search, add `disallow` rules for the training bots only in `src/app/robots.ts`.
11. **Off-site consistency:** use the same name ("OPERZAA"), description and website on every directory, social profile and partner listing. AI answers lean heavily on third-party sources, so earned mentions and digital PR matter more than anything on the site itself.
12. **Analytics:** done (Google Tag Manager with Consent Mode v2 and a cookie banner).
13. **Optional:** per-page Open Graph images. Every page currently shares one branded image, which is fine for search but less distinctive when shared on social media.

## Files changed in this audit

- `src/lib/seo.ts`: `webPageSchema`, a BreadcrumbList `@id`, and the Organization `hasOfferCatalog`
- `src/components/layout/Breadcrumbs.tsx`: outputs the page node with the breadcrumb
- `src/app/page.tsx`: the homepage page node, and shared title and description constants
- `src/app/sitemap.ts` and `src/config/site.ts`: the content-date `lastmod` (`contentUpdatedAt`)
- `src/app/llms.txt/route.ts`: the key facts section
- `src/app/layout.tsx`: the label font is no longer preloaded
- `src/components/insights/ArticleParts.tsx`, `src/app/insights/page.tsx` and `src/app/insights/category/[category]/page.tsx`: heading levels
- **Titles, descriptions and H1s:**
  - `src/app/about`, `contact`, `free-visibility-assessment`, `industries`, `insights`, `services` and `services/seo-ai-search-optimization` pages
  - `src/content/services.ts`
  - `src/content/industries.ts`
