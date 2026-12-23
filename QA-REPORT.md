# OPERZAA website — QA and production-readiness report

**First pass:** 2026-12-17. **Final pass before publishing:** 2026-12-23.
**Build tested:** Next.js 16.5.3 production build (`next build` + `next start`) on localhost.
**Browser:** Chromium-based in-app browser, with viewports emulated at 320, 375, 768, 1024 and 1440 px.

## Final pass, 2026-12-23

The services from the live operzaa.com were carried over, then tested on the production build.

| Area | What was checked | Result |
| --- | --- | --- |
| Live addresses | All 23 pages in the live sitemap | All return 200 at the same address, with a matching canonical, and are in the new sitemap |
| Old addresses | 14 redirects, including `/solutions/`, `/how-it-works/`, `/blog/…`, `/index.html` and `/privacy-policy/` | All reach the right page |
| Links and metadata | `npm run check:links` | 32 URLs, no problems |
| Layout and accessibility | 33 pages at 5 widths (165 renders), with the cookie banner showing | No overflow, accessibility or contrast failures. Two footer links were under 24 px tall and were enlarged |
| Form API | 11 cases: valid, spam, invalid, malformed, too large, rate limit, webhook working, webhook down | All correct. If a webhook fails, the lead goes to FormSubmit instead |
| Forms in the browser | Contact and assessment, with FormSubmit's reply simulated | Success goes to `/thank-you/` and reports one lead. Failure shows an honest message and keeps what was typed. Opening `/thank-you/` directly counts nothing |
| Consent and Tag Manager | `GTM-ML9MT3TP` on a local test address, with GA4 sending turned off | Loads after interaction with everything denied and no cookies. Accept, reject, reopen and remember all work. Withdrawing deletes the `_ga` cookies |

**After publishing, on operzaa.com:** one test through each form. FormSubmit accepted both without asking for activation, but took about 85 seconds each time because its server was slow to respond. As a result:

- After 6 seconds, both forms now say they are still sending and ask the visitor to keep the page open.
- The browser finishes sending if the visitor leaves. Tested against a slow local stand-in: leaving mid-send lost the enquiry before this change and delivered it after.

**Not tested:** arrival of the FormSubmit emails in the inbox, GA4 receiving data, the Global Privacy Control path in a browser that sends the signal, and everything under "Not tested" below.

## First pass, 2026-12-17

The build passed TypeScript. Every issue found was fixed and re-tested on the production build. Form delivery has changed since: see the final pass above.

| Area | Method | Result |
| --- | --- | --- |
| Build | `next build` | Passes, exit code 0. 29 HTML pages, 2 API routes, sitemap, robots, `llms.txt`, Open Graph image and icons |
| Page loading | Requested every URL on the production server | All 200. Median server response 9 ms, slowest 27 ms (localhost, so best case) |
| Broken links | `npm run check:links` crawl | 30 URLs, no broken links |
| Metadata | Same crawl | Every page has one H1, a title, a description, a self-referencing canonical and valid JSON-LD. No duplicates |
| Console errors | Loaded all 29 pages and the 404 page | None. The only entries were the expected 404 status of the 404 page and the expected 503 from testing the unconnected forms |
| Responsiveness | Each page in a frame at 5 widths (145 renders) | No horizontal overflow at any width |
| Accessibility (automated rules) | Same sweep at 375 and 1440 px | No failures. Checked: language, title, one H1, heading order, landmarks, nav labels, duplicate ids, broken ARIA references, link, button and control names, image alt, iframe titles, positive tabindex, unlabelled SVGs, focusable content inside `aria-hidden` |
| Colour contrast | Computed text against background at 1440 px | No text below WCAG AA on solid backgrounds. Text over gradients or images is skipped by the check |
| Tap targets | Interactive elements at 375 px | None below 24×24 px (WCAG 2.2) after the fix below |
| Navigation | Mouse and real keyboard input | Dropdowns, mobile menu and accordion work (details below) |
| Forms | Real typing and clicks, plus 14 direct API cases | Validation, spam handling, failure, success and rate limit all behave correctly (details below) |
| Lead webhook | Second production instance pointed at a local test receiver | Delivery works, and a failing webhook is reported honestly |
| Security headers | Inspected the response headers | All present (see `next.config.ts`) |

## Issues found and fixed

| # | Issue | Fix | Verified |
| --- | --- | --- | --- |
| 1 | **Desktop dropdowns, keyboard.** After opening Services or Industries, Tab skipped the menu and went to the next header item. The panels come after the nav in the page source. | Tab or ArrowDown on an open toggle moves into its panel. Tab past the last link moves on and closes the panel. Shift+Tab from the first link returns to the toggle. The menu closes when focus leaves it. (`Header.tsx`) | Real key presses, production build |
| 2 | **Mobile menu, keyboard and screen reader.** Tab could leave the open menu and reach the hidden page behind it. | The page behind the menu is made `inert`, and Tab and Shift+Tab wrap within the header. Escape closes the menu and returns focus to the menu button. | Production build |
| 3 | **Mobile accordion.** The Services and Industries toggles didn't say which list they control. | Added `aria-controls`. The lists are always rendered and hidden when collapsed, so the reference is always valid. | Sweep and production build |
| 4 | **Lead API crash.** A body of `null` made both APIs throw an error (HTTP 500). | New guard (`src/lib/lead-request.ts`) for both routes. It accepts only JSON objects (400 otherwise) and only the `application/json` type (415, which also blocks cross-site plain-text posts). It caps bodies at 32 KB (413) and limits each IP to 10 submissions per 10 minutes (429). | 14 API cases on the production build |
| 5 | **Rate-limit fallback.** As first written, requests without an IP header would all share one bucket. On such a host, every visitor would share 10 submissions. | Requests without a client IP are not rate-limited (other spam checks still apply). | Code review and API tests |
| 6 | **Form errors were easy to miss.** After a failed send (integration missing, rate limit, network), focus fell to the page body, and on mobile the message was off-screen above the form. A visitor tapping Send saw nothing happen. | The status message now receives focus and scrolls into view once it has rendered. (`useLeadSubmit.ts`, both forms) | Both forms, production build |
| 7 | **Small tap targets.** "Arrow" text links and breadcrumb links were 20–21 px tall. | Hit areas enlarged to 30–33 px. The extra padding is offset with negative margin, so the layout doesn't move. | Sweep, 0 small targets |
| 8 | **No error pages for runtime failures.** | Added `src/app/error.tsx` (branded, with Try again, Back to home and Contact us; header and footer stay) and `src/app/global-error.tsx` (self-contained fallback if the root layout fails). | A temporary failing route returned HTTP 500 with the new page. The route was then deleted |
| 9 | **Headers.** `Permissions-Policy` used the deprecated `interest-cohort`, and there was no CSP or HSTS. | Switched to `browsing-topics=()`. Added a narrow CSP that blocks framing by other sites, plugins, `<base>` hijacking and cross-origin form posts, but doesn't restrict scripts or the booking embed. Added HSTS (1 year, without subdomains). | Response headers, plus no CSP errors in the console on any page |
| 10 | **Booking URL.** Any value would be embedded, including a URL without `https://`, which would break. | Only full `https://` URLs are embedded. Anything else shows the "not connected" state. | Code and typecheck. The Cal.com calendar was tested later, see "Booking calendar" below |
| 11 | **Missing domain went unnoticed.** Building without `NEXT_PUBLIC_SITE_URL` silently used the placeholder domain. | `next build` now prints one clear warning. | Build output |
| 12 | **Desktop dropdowns, mouse** (found 2026-12-18, after the first report). Moving onto Services or Industries opened the menu, so the usual click straight after shut it again. Tapping on a large tablet is likely affected the same way. The first pass tested hover and click separately and missed this. | A click on a menu the pointer has just opened keeps it open, and the next click closes it. Keyboard toggling is unchanged. (`Header.tsx`) | Real pointer hover then click, plus keyboard, on the production build |

## Tested and working, no change needed

- **Header:**
  - Dropdowns open on click and on hover, including hover followed by a click (see issue 12).
  - Escape closes them and returns focus.
  - Clicking outside closes them.
  - Following a link closes them.
  - The mobile menu locks page scrolling and closes after navigation.
- **Contact form:**
  - Empty submit shows a summary, marks every invalid field (`aria-invalid` and a linked message) and focuses the first one.
  - Errors clear as each field is fixed.
  - Links such as `?service=…&package=…` prefill the service and message.
  - "Request a call using the form" ticks the call option and moves to the form.
  - On success, the visitor moves to `/thank-you/`.
- **Assessment form:** the same checks, and the success message says plainly that the review is done by a person, not an automated audit.
- **Spam handling:** a filled honeypot or a submission under 2.5 seconds gets a silent `{"ok":true}` and is not delivered. The honeypot is hidden from screen readers and keyboard users.
- **When delivery fails:** both forms say so and keep everything the visitor typed. No false confirmation.
- **The 404 page** returns HTTP 404 with `noindex`.
- **Generated files:** `robots.txt`, `sitemap.xml`, `llms.txt`, the Open Graph image and the icons return 200 with the correct content types.

## Not tested, or only partly tested

- **Resend email delivery:** needs a Resend API key and a verified sending domain. The code path has not run.
- **A real webhook service** (Zapier, Make, a CRM): tested only against a local stand-in receiver. Send one real test lead after connecting.
- **Booking calendar (Cal.com):** tested up to the booking form on desktop and mobile sizes, leaving the page and coming back, and the message shown when Cal.com can't load. No real booking was made, so confirmation emails and the calendar entry are untested.
- **Browsers and devices:** a Chromium-based browser with emulated viewports only. Safari (especially on iOS), Firefox and real phones were not tested.
- **Screen readers:** keyboard behaviour and ARIA were tested; announcements in NVDA, JAWS or VoiceOver were not.
- **Error page actions:** the "Try again" button wasn't clicked. `global-error.tsx` was built and typechecked but not triggered, since that needs the root layout itself to fail.
- **Real-world speed:** timings are from localhost. Run PageSpeed Insights on the live domain.

## After publishing

1. Send one test through the contact form and one through the assessment form. Confirm both arrive at contact@operzaa.com. If FormSubmit sends an activation email, click its link and test again.
2. Accept analytics on the live site and check the visit in GA4 (Reports > Realtime).
3. Run `npm run check:links -- https://operzaa.com`.
4. In Google Search Console, submit `https://operzaa.com/sitemap.xml`.
5. Run PageSpeed Insights on the home page and the SEO page.

## Recommended, or needed for specific features

| Feature | What's needed | Current state |
| --- | --- | --- |
| Online booking | Nothing. `bookingUrl` in `src/config/site.ts` holds the link | Connected to Cal.com (`operzaa/discovery-call`). The form is the alternative |
| Social profiles | URLs in `social` in `src/config/site.ts` (they become `sameAs` in the schema) | Empty |
| Rate limiting on Vercel | A firewall rule for `/api/contact/` and `/api/assessment/` | The built-in limit is per server instance only |
| Error monitoring | For example a Sentry DSN, logging from `error.tsx` | Errors go to the browser console and server logs only |
| Automated assessment engine | An implementation of `AssessmentEngine` (`src/lib/assessment-engine.ts`) | None. Requests are reviewed by a person, and the site says so |

## Placeholders visitors currently see

- **Home page:** a labelled note that case studies and testimonials will be published once clients approve them.
- **Contact page:** calls are requested through the form there. The live booking calendar is on `/book-a-discovery-call/`.
- **Insights:** three articles marked Draft. They are `noindex` and excluded from the sitemap.

Left off the page until supplied: phone number, office address and leadership profiles.

## Files changed in this QA pass

- `src/components/layout/Header.tsx`: dropdown keyboard focus, mobile-menu focus trap and inert background, accordion `aria-controls`
- `src/lib/lead-request.ts` (new), `src/app/api/contact/route.ts` and `src/app/api/assessment/route.ts`: request guard and rate limit
- `src/components/forms/useLeadSubmit.ts`, `ContactForm.tsx` and `AssessmentForm.tsx`: focus and reveal the status message after a failed send
- `src/components/ui/Button.tsx`, `src/components/layout/Breadcrumbs.tsx` and `src/app/services/page.tsx`: larger hit areas
- `src/app/error.tsx` and `src/app/global-error.tsx` (new): error pages
- `next.config.ts`: headers, and the build warning for a missing site URL
- `src/config/site.ts`: booking URL validation
- `README.md` and `.env.example`: deployment, security and integration notes
