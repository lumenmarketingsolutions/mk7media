# Phase 2: technical and entity foundation (before vs after)

Date: 20 December 2026 · Branch `seo/ai-visibility-phase1`, merged to `main`.

Decisions from MaryKate (20 Dec): **no prices on the site**; **founder = Marykate Ghazarian**; keep **@mk7_media** (being recovered); **don't list clients**; OK to set up tracking.

| Area | Before | After |
|---|---|---|
| **GA4** | No tag on any page | GA4 `G-8FMRK14CVZ` (the existing "mk7media.com" property) loads on every page. Page views come from enhanced measurement. |
| **Conversion events** | Only Meta `Lead` on form submit | GA4 events on every page: `whatsapp_click` (with page, link location, package), `call_click`, `email_click`, `form_submit`. Meta `Contact` fires on WhatsApp and phone clicks. The code can also send Google Ads conversions directly if labels are added in `TRACKING.adsLabels`. |
| **Google Ads** | Optimising without site conversions | GA4 is already linked to Google Ads 952-676-0305. **Next step after deploy:** once the first events arrive, mark `whatsapp_click` and `form_submit` (and `call_click`) as key events in GA4, then import them into Google Ads as conversions. GA4 only allows this after an event has been received. |
| **WhatsApp** | No floating button. 2 taps from any landing page. Bare `wa.me` links. | Floating WhatsApp button on every page (English, Arabic, French). The pre-filled message names the page, e.g. *Hi MK7, I'm on your "SEO Company in Lebanon" page (mk7media.com/seo-agency-lebanon)…*. 1 tap. |
| **Founder** | Not named; no Person schema; blog author = Organization | `/about` has a new **"MK7 Media at a glance"** facts block (name, what we do, founded 2023, based in Beirut, languages, founder, services, work, contact) with a `#founder` anchor. A `Person` entity (Marykate Ghazarian) is linked as `founder` from the home page schema and output on /about. Blog posts show **"By Marykate Ghazarian, founder of MK7 Media"** plus a short author bio, and `BlogPosting.author` = that Person. |
| **llms.txt** | No founder, contact or link to a full version | Adds founder, contact line and a link to llms-full.txt. |
| **llms-full.txt** | 404 | Generated at build: llms.txt plus home FAQs, all 8 services (description, intro, FAQs) and all 24 blog guides in markdown (≈33,500 words). |
| **Sitemap lastmod** | Build time on almost every URL | Each URL's lastmod = the latest git commit that touched the files the page is built from. During the build the sitemap fetches the full git history (the CI checkout is shallow) to work these out. |
| **Share images** | 35 pages had no `og:image` (services, tools, blog) | All pages now have one. |
| **Titles** | 20 over 60 characters | The " \| MK7 Media" suffix is only added when the title stays ≤ 60. Ecommerce, social media and WhatsApp service titles were shortened. A few long blog headlines (which are also the H1) stay as they are. |
| **Descriptions** | 7 over 155 characters | All 7 trimmed to 136–150. |
| **Arabic/French discoverability** | 16 pages with fewer than 2 internal links pointing in | Footer on the 10 English Lebanon pages now links "اقرأ هذه الصفحة بالعربية · Lire cette page en français" to their versions. |
| **hreflang** | Audit said the home page was missing it | **Correction:** hreflang was already right. /ar and /fr pair with /marketing-agency-lebanon, not the home page, and the "duplicate en" was a visible language-switch link. No change needed. |
| **AI crawler access** | Already allowed (robots.txt plus live user-agent test) | No change. |

## Not done in this phase, and why
- **Prices, Offer schema and a pricing page:** you said no prices.
- **Arabic `/ar/services/*`:** the Arabic Lebanon pages already cover the same services. A second Arabic set would compete with them. I'll revisit in Phase 3 with the keyword map.
- **Core Web Vitals re-test of service pages:** PageSpeed quota was used up today. The home page was 95 on 18 December, and the new button is a small inline SVG with no image or font.
- **Rich Results Test:** I'll run it on the live URLs after deploy.

## Open question
The About story still says MK7 started with **two founders** ("The other was running an agency in America… he moved his desk to Beirut", and "with an American founder"). The new facts block says founded by Marykate Ghazarian. Should the story be rewritten around you as the single founder?
