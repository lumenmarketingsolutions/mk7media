# Phase 1 audit: mk7media.com (SEO, local SEO, AI search, conversion)

Date: 20 December 2026 · Read-only audit, no site changes made.
Method: crawled all 101 sitemap URLs as raw HTML (no JavaScript, like GPTBot or ClaudeBot see them), fetched each page with ten crawler user agents, and read the Next.js source in `site/`. Search Console numbers are from the 19 December check.

---

## 0. Fact check: your brief vs what the site says now

The site already avoids most risky claims. These are the places where the brief and the live site disagree, so you can decide which is right before Phase 2.

| Fact | Your brief | Live site / repo now | What I need |
|---|---|---|---|
| **Public prices** | Websites $300 / $500 / $1,000, Ads $400/mo, Social $300/mo, Content 7 videos $700 / 13 videos $1,200, SEO $650 + $300/mo | **No prices anywhere on the site.** The calculators show scope only. The internal draft `MK7_PACKAGES.md` (May 2026) has different numbers: Meta ads $450/mo, videos about $106–$120 each, bundles $1,500 / $1,750 / $1,980. Sortlist lists Website Creation and E-commerce "from €260". | Confirm the brief prices are the current public ones (I'll treat them as the source of truth unless you say otherwise) and say whether `MK7_PACKAGES.md` is retired. |
| **Founder** | Marykate Ghazarian, web developer with 8 years of experience | About page: **two founders**, "One of our founders saw it first. She…" and "The other was running an agency in America… moved his desk to Beirut", plus "an American founder". Nobody is named. No founder in schema. | Should the site name you as founder? Should the second founder be named, kept anonymous, or removed? I won't add any `founder` schema until you decide. |
| **Instagram** | @mk7_media | Footer, home page schema `sameAs`, llms.txt and Google Business Profile all link **instagram.com/mk7_media**. That account was **permanently disabled on 18 December**. | Which handle should be the official one now: @mk7_media_design, @mk7_web_agency, or another? A dead profile in `sameAs` weakens the entity signal. |
| **Markets** | Lebanon, plus UAE, Jordan, Australia, US | Site says "brands across nine countries" and has country pages for UAE, Saudi Arabia, Qatar, Kuwait, Jordan, Iraq, Cyprus, USA, UK, Canada and Australia. | No conflict. The site goes wider than the brief, which is fine. |
| **Founded** | 2023 | 2023 (schema, llms.txt, FAQs) | Matches. |
| **Phone / email** | +961 79 018 107 · mary@mk7media.com | Same everywhere (the form's "+961 70 123 456" is only a placeholder hint) | Matches. |
| **Portfolio** | mkatelier.club, silvaura.org, linksbeirut.com, nostalgiafridge.com, plus Reina Reichouni and Wear Drop | The four sites have case studies at /work/... (MK Atelier labelled as MK7's own brand). Reina and Wear Drop are **not** on the site (only on the DesignRush profile, with Feels Good Club). | Are Reina, Wear Drop and Feels Good Club OK to name **on the website**? Can Reina's work be a case study? |
| **"Founder builds the sites herself"** | Yes | Not stated anywhere | Fine to add once the founder question is settled. |
| **Results** | Real results only | Home and /work show anonymous results ($1.19M launch revenue, 8.5x ROAS, $30K/month in 90 days, $290K/$7.4K). You confirmed on 19 December that these are real. | No action, but they stay anonymous unless you say which client they belong to. |

Two other points about the brief:
- Phase 6 asks for "a review request message to send real past clients via WhatsApp". On 12 December you said no client review requests from me. I'll write the template for **you** to send if you want it, and I won't contact clients myself.
- Phase 2 asks for Arabic home, services and pricing pages. Arabic already exists for the home page and the 9 Lebanon service pages; the 8 `/services/*` pages and a pricing page are the gaps.

---

## 1. Technical

### Rendering: good
- The site is a **Next.js static export** served by Flask on Railway. Every page's text is in the raw HTML. Median page: 953 words visible without JavaScript; the lowest is 339 words.
- All 101 sitemap URLs return **200** with no redirect chains. www → root is a 301 (Cloudflare rule).
- Only the calculator tools need JavaScript to calculate. Their explanatory text is still in the HTML.

### robots.txt and AI crawlers: good
- `robots.txt` explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, ClaudeBot, Claude-SearchBot, Claude-User, Google-Extended, Applebot-Extended and Bingbot, and points to the sitemap. It only blocks internal paths (/palettes, /sampler, /logos, /admin).
- I fetched a page as GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-SearchBot, Googlebot, Bingbot, Applebot and Google-Extended. **All got 200 and the full 93 KB page.** The apex domain is DNS-only to Railway (no Cloudflare bot protection in front), so no firewall blocks them.
- Bing Webmaster Tools is verified and IndexNow is set up (key file is live).

### Sitemap
- 101 URLs. **Problem:** `lastmod` is the build time for almost every page (`lastModified: now` in `src/app/sitemap.ts`), so every deploy tells Google and Bing that all pages changed. Search engines learn to ignore lastmod when it's always "today". It should be each page's real last-edit date.

### Titles, descriptions, H1, canonicals
- Every page has a unique title, a unique description, exactly one H1, and a canonical that matches its URL. There's no `noindex` anywhere.
- **20 titles are over 60 characters**, mostly blog posts that still append " | MK7 Media" (the blog template doesn't use the `seoTitle()` helper), plus /ecommerce-website-lebanon, /social-media-marketing-lebanon, /work/silvaura and /work/links-beirut.
- **7 descriptions are over 155 characters**: /website-design-lebanon, /ecommerce-website-lebanon, /social-media-marketing-lebanon, /geo-services-lebanon, /ar/marketing-agency/iraq, /services/paid-ads and /blog/how-much-does-seo-cost-in-lebanon.
- **35 pages have no `og:image`**, including all 8 `/services/*` pages and the 4 tools, so shares on WhatsApp, LinkedIn and Facebook show no preview image.

### hreflang
- The 9 Lebanon service pages, /ar, /fr and the country pages have correct en/ar/fr alternates.
- **The home page `/` has no hreflang at all**, while /ar and /fr point back to it, so the language set isn't reciprocal. /ar and /fr also list `en` twice.

### Structured data (JSON-LD)
- Every page has JSON-LD and all of it parses (0 syntax errors). Types in use: BreadcrumbList (97 pages), FAQPage (76), Service (62), MarketingAgency/Organization (66), BlogPosting (24), CreativeWork on the 4 case studies, WebApplication on the tools, LocalBusiness-style home block with geo and hours.
- **Gaps:**
  - No `founder` Person (blocked on the founder question).
  - Blog `author` is the Organization, not a person, and there's no author bio or LinkedIn.
  - Only 3 `Offer`s exist and **no Service has a price**, because the site has none.
  - No `aggregateRating` (correct: there are no real reviews yet).
  - `sameAs` includes the disabled Instagram account and misses TechBehemoths.
- I couldn't run Google's Rich Results Test from here. That check goes into Phase 2.

### Core Web Vitals (mobile)
- PageSpeed on the home page (18 December): **Performance 95, Accessibility 100, Best Practices 100, SEO 100.**
- I couldn't re-test /services and a service page today: the free PageSpeed quota was used up and this Mac's sandbox blocks local Lighthouse. These run first in Phase 2.
- Pages are light (≈90 KB of HTML each), and the Flask server gzips text files.

### Other
- `/llms.txt` exists (≈800 words, with quick facts, case studies and key guides). **`/llms-full.txt` doesn't exist (404).**
- 404s: none in the sitemap. The 19 December Search Console check showed 1 redirect and 1 4xx outside the sitemap, both old URLs.

---

## 2. Entity consistency

| Fact | Status |
|---|---|
| Name | "MK7 Media" used 177 times in source, no variants. Google Business Profile writes "Mk7 Media" (capital k). Minor; a matching name helps. |
| Description | "Digital marketing agency in Beirut, Lebanon" is consistent. The brief's positioning line "Ads, Websites and WhatsApp Sales That Convert" appears on the Sortlist cover but **not on the site**. |
| Area | "Beirut, Lebanon" everywhere, no street address (a service-area business, as agreed). |
| Phone | +961 79 018 107 everywhere. |
| Email | mary@mk7media.com everywhere. |
| Socials | **Instagram @mk7_media is disabled** but still linked in the footer, schema, llms.txt and GBP. No LinkedIn, Facebook or TikTok is linked anywhere. |
| Off-site profiles | Google Business Profile ("Mk7 Media", verified), Clutch, The Manifest, DesignRush, GoodFirms, Sortlist, TechBehemoths. Sortlist's city is wrong ("Bhamdoun Al Mahatta"); a support ticket is open. A second Google profile ("Ghazarian residance") is still waiting on your decision. |
| Brand search | The LinkedIn result for "MK7 Media" is a **different US company** (Matthew Mckissick). MK7 has no LinkedIn page, so AI tools may mix the two brands up. |

---

## 3. Content

The full page-by-page table (target keyword, title and description length, word count, internal links in and out, schema) is in **Appendix A** at the end.

### What exists (101 indexable URLs)
- Home, About, Contact, Services hub, 8 service pages, Work hub plus 4 case studies, Blog hub plus 24 posts, 4 tools.
- 9 Lebanon service pages (marketing, SEO, Meta ads, Google Ads, website design, ecommerce, Shopify, social media, email/SMS, GEO) with Arabic and French versions.
- 8 Lebanon area pages, 11 country pages (Arabic for the Gulf ones, Greek for Cyprus).

### Weak spots
- **Thin pages:** the 4 case studies (339–390 words) and /contact. Case studies are the pages AI tools would quote as proof, so they should be richer: screenshots, scope, timeline, and stack.
- **Orphans or near-orphans (fewer than 2 internal links pointing in):** 16 pages, mostly the Arabic and French versions of the newer Lebanon pages and the Arabic country pages. They're reachable from /ar and /fr, but almost nothing else links to them.
- **Cannibalisation:** /services/seo still gets most "seo company lebanon" impressions (415 impressions, position 67.7) instead of /seo-agency-lebanon (263, position 47.6). This is being watched with a 26 December re-check.

### Missing pages (for Phase 3 and 4)
| Missing | Why it matters |
|---|---|
| **Pricing page** ("Prices in Lebanon 2026") | The single biggest AI-answer gap. "How much does a website cost in Lebanon" prompts quote pages that state a price, and MK7 states none. |
| **About / Facts page** | /about tells the story but has no plain list of facts (founded, founder, services, prices, clients, contact). |
| Arabic `/ar/services/*` and Arabic pricing | Arabic and Arabizi prompts. |
| Case study for Reina (and Wear Drop if allowed) | More named proof. |
| Industry pages (clothing, jewellery, beauty, restaurants, real estate, car dealers, clinics) | Only if built from real examples, not swapped copies. |
| Guides | Shopify vs Wix vs WooCommerce for Lebanon, how to sell online in Lebanon (payments, cash on delivery, delivery companies, WhatsApp), Meta ads costs and budgets in Lebanon (partly covered by existing posts), how to get your shop on Google Maps (partly covered by the Google Business Profile post). |
| Free website or ads audit offer page | Lead magnet. |
| /llms-full.txt | Full markdown dump for AI crawlers. |

---

## 4. Conversion

| Check | Finding |
|---|---|
| **Taps to WhatsApp** | From any landing page: the main button "Book a free strategy call" goes to /contact, then the WhatsApp link, so **2 taps**. The only 1-tap route is a plain-text "WhatsApp" link in the footer, at the very bottom of every page. |
| **Floating WhatsApp button** | **None** on any page, desktop or mobile. |
| **Pre-filled messages** | Every `wa.me` link is bare (`wa.me/96179018107`) except the website cost calculator. You can't tell which page or package a chat came from. |
| **Lead form** | /contact has name, WhatsApp, email, business (name or link), services and goals. There's no budget field. It fires a Meta `Lead` event with Conversions API dedup. |
| **GA4** | **Not installed.** No `G-` tag, no gtag, no Google Tag Manager on any of the 101 pages. |
| **Google Ads conversions** | **No Google tag on the site**, so Google Ads can't see a single WhatsApp click, form submit or call from mk7media.com. The MK7 Google Ads campaigns are optimising blind. This is the most urgent fix. |
| **Meta** | Pixel 2251653638703742 loads on every page (PageView), and the form fires Lead. **WhatsApp clicks fire nothing.** |
| **Call clicks** | No `tel:` links, and no call tracking. |
| **UTMs** | None found on outbound social and Instagram bio links (to check in Phase 5). |

---

## 5. Top 15 fixes, ranked by impact on inquiries ÷ effort

| # | Fix | Impact | Effort | Phase |
|---|---|---|---|---|
| 1 | **Install GA4 + Google Ads tag**, with `whatsapp_click` (page + package), `form_submit` and `call_click` events, marked as key events and imported into Google Ads | Very high: your Google Ads spend can't optimise without it | Low. I need your GA4 Measurement ID and Google Ads conversion ID/label, or permission to create them. | 5 (do early) |
| 2 | **Floating WhatsApp button on every page** with a page-specific pre-filled message, plus a Meta event on click | Very high: cuts 2 taps to 1, and shows which page sold | Low | 5 |
| 3 | **Publish real prices**: pricing page plus a price on each service page, with `Offer` schema | Very high for AI answers and qualified leads | Medium. Needs your confirmation of the prices. | 2/4 |
| 4 | **Replace the disabled Instagram** in footer, schema, llms.txt and Google Business Profile | High (entity trust) | Low. Needs the new handle. | 2 |
| 5 | **About / Facts page plus founder Person schema** (name, bio, LinkedIn) and blog author as a Person | High for AI citation and E-E-A-T | Low. Needs the founder decision. | 2 |
| 6 | **LinkedIn company page and founder profile** linked in `sameAs` (separates MK7 from the US "MK7 Media") | High | Low. Needs your login. | 6 |
| 7 | **Real `lastmod`** in the sitemap, plus an IndexNow ping on every deploy | Medium | Low | 2 |
| 8 | **Richer case studies** (screenshots, scope, timeline, stack, what we'd do next) | High: the proof AI tools quote | Medium | 4 |
| 9 | **/llms-full.txt**, plus llms.txt updated with prices and the founder | Medium-high for AI | Low | 2 |
| 10 | **og:image for the 35 pages** missing one (services, tools, blog) | Medium (WhatsApp and LinkedIn shares) | Low | 2 |
| 11 | **Trim 20 titles and 7 descriptions** (blog template suffix) | Medium (click-through rate) | Low | 2 |
| 12 | **Fix home page hreflang** and the duplicate `en` on /ar and /fr | Medium | Low | 2 |
| 13 | **Link the Arabic and French orphans** from their English pages and the footer | Medium | Low | 2 |
| 14 | **Arabic `/ar/services/*` and Arabic pricing** | Medium-high for Arabic prompts | Medium | 2/4 |
| 15 | **Budget and Instagram fields on the lead form**, and a "free audit" offer page | Medium (lead quality) | Low-medium | 5 |

Off-site work (Clutch and GoodFirms reviews, "best agencies in Lebanon" list pitches, Bing Places) is likely the biggest lever for "best agency in Beirut" prompts, but it isn't on-site work, so it's in Phase 6.

---

## Appendix A: page inventory

⚠ = title over 60 characters, description over 155 characters, or fewer than 2 inbound internal links. "Target keyword" is taken from each page's title.

| URL | Target keyword (from title) | Title len | Desc len | Words | Internal links out | Inbound links | Schema |
|---|---|---|---|---|---|---|---|
| / | MK7 Media | 47 | 155 | 717 | 36 | 100 | FAQPage, MarketingAgency |
| /about | About MK7 Media | 47 | 118 | 458 | 36 | 100 | AboutPage, BreadcrumbList, MarketingAgency |
| /ar | شركة تسويق رقمي في لبنان | 52 | 153 | 603 | 45 | 7 | FAQPage, MarketingAgency, WebPage |
| /ar/ecommerce-website-lebanon | تصميم متجر إلكتروني في لبنان | 49 | 146 | 871 | 41 | 5 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /ar/email-sms-marketing-lebanon | التسويق بالبريد الإلكتروني وSMS في لبنان | 52 | 131 | 891 | 40 | 1 ⚠ | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /ar/geo-services-lebanon | خدمات GEO في لبنان | 49 | 139 | 788 | 39 | 1 ⚠ | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /ar/google-ads-agency-lebanon | وكالة Google Ads في لبنان | 60 | 131 | 800 | 40 | 1 ⚠ | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /ar/marketing-agency/iraq | وكالة تسويق في بغداد وأربيل | 39 | 166 ⚠ | 801 | 36 | 0 ⚠ | BreadcrumbList, FAQPage, Service |
| /ar/marketing-agency/jordan | وكالة تسويق في عمّان والأردن | 40 | 142 | 796 | 36 | 0 ⚠ | BreadcrumbList, FAQPage, Service |
| /ar/marketing-agency/kuwait | وكالة تسويق في مدينة الكويت والكويت | 47 | 152 | 695 | 36 | 0 ⚠ | BreadcrumbList, FAQPage, Service |
| /ar/marketing-agency/qatar | وكالة تسويق في الدوحة وقطر | 38 | 145 | 702 | 36 | 0 ⚠ | BreadcrumbList, FAQPage, Service |
| /ar/marketing-agency/saudi-arabia | وكالة تسويق في الرياض والسعودية | 43 | 150 | 766 | 36 | 0 ⚠ | BreadcrumbList, FAQPage, Service |
| /ar/marketing-agency/uae | وكالة تسويق في دبي والإمارات | 40 | 142 | 729 | 36 | 0 ⚠ | BreadcrumbList, FAQPage, Service |
| /ar/meta-ads-agency-lebanon | شركة إعلانات فيسبوك وانستغرام في لبنان | 50 | 142 | 950 | 42 | 8 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /ar/seo-agency-lebanon | خدمات SEO في لبنان | 50 | 145 | 926 | 40 | 4 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /ar/shopify-developer-lebanon | مطوّر Shopify في لبنان | 62 ⚠ | 126 | 707 | 40 | 1 ⚠ | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /ar/social-media-marketing-lebanon | شركة سوشيال ميديا في لبنان | 52 | 137 | 804 | 41 | 2 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /ar/website-design-lebanon | تصميم مواقع في لبنان | 50 | 147 | 887 | 41 | 4 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /blog | Blog | 63 ⚠ | 151 | 1062 | 59 | 100 | Blog, BlogPosting, BreadcrumbList, MarketingAgency |
| /blog/break-even-roas | Break-even ROAS | 62 ⚠ | 147 | 1457 | 42 | 8 | BlogPosting, BreadcrumbList, Organization |
| /blog/choosing-marketing-agency-beirut | How to Choose a Marketing Agency in Beirut | 62 ⚠ | 143 | 1319 | 39 | 3 | BlogPosting, BreadcrumbList, Organization |
| /blog/digital-marketing-agency-dubai-vs-lebanon | Marketing agency for Dubai businesses | 63 ⚠ | 136 | 1449 | 41 | 6 | BlogPosting, BreadcrumbList, Organization |
| /blog/google-ads-basics | Google ads basics | 62 ⚠ | 139 | 1366 | 39 | 2 | BlogPosting, BreadcrumbList, Organization |
| /blog/google-business-profile-lebanon | Google Business Profile in Lebanon | 54 | 147 | 1945 | 39 | 5 | BlogPosting, BreadcrumbList, FAQPage, Organization |
| /blog/how-much-does-a-website-cost-in-lebanon | How much does a website cost in Lebanon? What drives it | 55 | 151 | 1438 | 41 | 2 | BlogPosting, BreadcrumbList, Organization |
| /blog/how-much-does-seo-cost-in-lebanon | How much does SEO cost in Lebanon? What drives the price (2026) | 63 ⚠ | 158 ⚠ | 1870 | 39 | 5 | BlogPosting, BreadcrumbList, FAQPage, Organization |
| /blog/how-to-build-an-offer | How to build an offer people actually want to buy | 61 ⚠ | 147 | 1291 | 39 | 5 | BlogPosting, BreadcrumbList, Organization |
| /blog/how-to-choose-a-meta-ads-agency-in-lebanon | How to choose a Meta ads agency in Lebanon | 65 ⚠ | 153 | 1869 | 43 | 6 | BlogPosting, BreadcrumbList, FAQPage, Organization |
| /blog/how-to-get-more-customers-on-whatsapp | How to Get More Customers on WhatsApp | 49 | 142 | 1500 | 39 | 10 | BlogPosting, BreadcrumbList, Organization |
| /blog/how-to-promote-your-business-online | How to promote a new business online with a small budget | 56 | 145 | 1276 | 39 | 9 | BlogPosting, BreadcrumbList, Organization |
| /blog/instagram-ads-lebanon | Instagram Ads in Lebanon | 57 | 141 | 1493 | 41 | 5 | BlogPosting, BreadcrumbList, Organization |
| /blog/meta-ads-for-beginners | What are Meta ads? Campaigns, ad sets, ads and the pixel explained | 66 ⚠ | 142 | 1580 | 39 | 4 | BlogPosting, BreadcrumbList, FAQPage, Organization |
| /blog/meta-ads-lebanon-guide | How to run Meta ads in Lebanon that actually sell (2026 guide) | 62 ⚠ | 148 | 1521 | 40 | 12 | BlogPosting, BreadcrumbList, Organization |
| /blog/meta-ads-vs-google-ads-lebanon | Meta Ads vs Google Ads in Lebanon | 54 | 143 | 1301 | 40 | 8 | BlogPosting, BreadcrumbList, Organization |
| /blog/shopify-store-lebanon | Launching a Shopify store in Lebanon | 61 ⚠ | 145 | 1308 | 39 | 11 | BlogPosting, BreadcrumbList, Organization |
| /blog/social-media-management-packages-lebanon | Social media management packages in Lebanon | 59 | 153 | 1465 | 40 | 6 | BlogPosting, BreadcrumbList, Organization |
| /blog/tiktok-ads-lebanon | TikTok Ads in Lebanon | 56 | 135 | 1276 | 41 | 10 | BlogPosting, BreadcrumbList, Organization |
| /blog/track-whatsapp-sales-meta-ads | Track WhatsApp Sales from Meta Ads | 69 ⚠ | 142 | 2037 | 39 | 22 | BlogPosting, BreadcrumbList, FAQPage, Organization |
| /blog/website-that-converts | What makes a website turn visitors into customers | 61 ⚠ | 149 | 1319 | 39 | 8 | BlogPosting, BreadcrumbList, Organization |
| /blog/whatsapp-business-api-lebanon | WhatsApp Business API in Lebanon | 56 | 149 | 1462 | 39 | 10 | BlogPosting, BreadcrumbList, Organization |
| /blog/whatsapp-marketing-lebanon | WhatsApp Marketing in Lebanon | 59 | 153 | 1955 | 40 | 10 | BlogPosting, BreadcrumbList, FAQPage, Organization |
| /blog/when-to-automate-your-business | Signs your business needs automation (and where to start) | 57 | 143 | 1274 | 39 | 1 ⚠ | BlogPosting, BreadcrumbList, Organization |
| /contact | Book a Free Strategy Call | 37 | 136 | 390 | 36 | 100 | BreadcrumbList, ContactPage, FAQPage, MarketingAgency |
| /ecommerce-website-lebanon | Ecommerce Website Development in Lebanon | 62 ⚠ | 158 ⚠ | 1252 | 40 | 100 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /el/marketing-agency/cyprus | Εταιρεία μάρκετινγκ στη Λεμεσό και στην Κύπρο | 57 | 139 | 867 | 36 | 0 ⚠ | BreadcrumbList, FAQPage, Service |
| /email-sms-marketing-lebanon | Email and SMS Marketing in Lebanon | 59 | 143 | 1010 | 38 | 100 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /fr | Agence marketing digital au Liban | 45 | 151 | 791 | 45 | 7 | FAQPage, MarketingAgency, WebPage |
| /fr/ecommerce-website-lebanon | Site e-commerce au Liban | 53 | 152 | 1187 | 41 | 5 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /fr/email-sms-marketing-lebanon | Marketing email et SMS au Liban | 43 | 153 | 1155 | 40 | 1 ⚠ | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /fr/geo-services-lebanon | Services GEO au Liban | 57 | 143 | 1080 | 39 | 1 ⚠ | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /fr/google-ads-agency-lebanon | Agence Google Ads au Liban | 54 | 141 | 1023 | 40 | 1 ⚠ | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /fr/meta-ads-agency-lebanon | Agence Meta Ads au Liban | 58 | 152 | 1310 | 42 | 8 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /fr/seo-agency-lebanon | Agence SEO au Liban | 55 | 144 | 1250 | 40 | 4 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /fr/shopify-developer-lebanon | Développeur Shopify au Liban | 56 | 154 | 962 | 40 | 1 ⚠ | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /fr/social-media-marketing-lebanon | Marketing réseaux sociaux au Liban | 46 | 145 | 1175 | 41 | 2 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /fr/website-design-lebanon | Création de site web au Liban, à Beyrouth | 53 | 152 | 1217 | 41 | 4 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /geo-services-lebanon | GEO Services in Lebanon | 59 | 158 ⚠ | 879 | 37 | 100 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /google-ads-agency-lebanon | Google Ads Agency in Lebanon | 56 | 138 | 1016 | 37 | 100 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /marketing-agency-lebanon | Marketing Agency in Lebanon | 56 | 139 | 1263 | 46 | 100 | FAQPage, MarketingAgency |
| /marketing-agency-lebanon/beirut | Digital Marketing Agency in Beirut | 46 | 146 | 986 | 43 | 8 | BreadcrumbList, FAQPage, Service |
| /marketing-agency-lebanon/byblos | Digital Marketing Agency in Byblos | 46 | 152 | 931 | 43 | 8 | BreadcrumbList, FAQPage, Service |
| /marketing-agency-lebanon/jounieh | Digital Marketing Agency in Jounieh | 47 | 153 | 938 | 43 | 8 | BreadcrumbList, FAQPage, Service |
| /marketing-agency-lebanon/kesrouan | Digital Marketing Agency in Kesrouan | 48 | 151 | 937 | 43 | 8 | BreadcrumbList, FAQPage, Service |
| /marketing-agency-lebanon/metn | Digital Marketing Agency in Metn | 44 | 143 | 953 | 43 | 8 | BreadcrumbList, FAQPage, Service |
| /marketing-agency-lebanon/saida | Digital Marketing Agency in Saida | 45 | 150 | 937 | 43 | 8 | BreadcrumbList, FAQPage, Service |
| /marketing-agency-lebanon/tripoli | Digital Marketing Agency in Tripoli | 47 | 140 | 933 | 43 | 8 | BreadcrumbList, FAQPage, Service |
| /marketing-agency-lebanon/zahle | Digital Marketing Agency in Zahle | 45 | 150 | 936 | 43 | 8 | BreadcrumbList, FAQPage, Service |
| /marketing-agency/australia | Marketing Agency in Sydney and Australia | 52 | 144 | 811 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /marketing-agency/canada | Marketing Agency in Toronto and Canada | 50 | 147 | 786 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /marketing-agency/cyprus | Marketing Agency in Limassol and Cyprus | 51 | 152 | 769 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /marketing-agency/iraq | Marketing Agency in Baghdad and Erbil | 49 | 151 | 892 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /marketing-agency/jordan | Marketing Agency in Amman and Jordan | 48 | 153 | 883 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /marketing-agency/kuwait | Marketing Agency in Kuwait City and Kuwait | 54 | 147 | 807 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /marketing-agency/qatar | Marketing Agency in Doha and Qatar | 46 | 148 | 807 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /marketing-agency/saudi-arabia | Marketing Agency in Riyadh and Saudi Arabia | 55 | 143 | 877 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /marketing-agency/uae | Marketing Agency in Dubai and the UAE | 49 | 149 | 851 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /marketing-agency/uk | Marketing Agency for UK Ecommerce Brands | 52 | 149 | 810 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /marketing-agency/usa | Marketing Agency for US Ecommerce Brands | 52 | 147 | 857 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /meta-ads-agency-lebanon | Meta Ads Agency in Lebanon | 59 | 155 | 1181 | 40 | 100 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /seo-agency-lebanon | SEO Company in Lebanon | 57 | 131 | 1095 | 39 | 100 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /services | Services | 58 | 152 | 481 | 36 | 100 | BreadcrumbList, ItemList, MarketingAgency, Service |
| /services/ai-automation | AI Automation for Businesses | 60 | 120 | 1646 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /services/content-social | Content Creation and Social Media Management | 56 | 121 | 1558 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /services/crm | CRM Setup and Custom Software for B2B Businesses | 60 | 125 | 548 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /services/ecommerce | Shopify Store Development and Ecommerce Ads | 55 | 115 | 651 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /services/paid-ads | Paid Ads Management | 53 | 160 ⚠ | 2003 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /services/seo | SEO Services | 53 | 136 | 1588 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /services/websites | Website Development | 55 | 132 | 1750 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /services/whatsapp-automation | WhatsApp Chatbots, Automation and Sales Tracking for Meta Ads | 61 ⚠ | 133 | 641 | 36 | 100 | BreadcrumbList, FAQPage, Service |
| /shopify-developer-lebanon | Shopify Developer in Lebanon | 60 | 136 | 851 | 38 | 100 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /social-media-marketing-lebanon | Social Media Agency in Lebanon | 64 ⚠ | 159 ⚠ | 1282 | 40 | 100 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /tools | Free Marketing Calculators | 57 | 128 | 657 | 43 | 100 | BreadcrumbList, CollectionPage, FAQPage, WebApplication |
| /tools/meta-ads-budget-calculator | Meta Ads Budget Calculator (Free) | 59 | 139 | 1016 | 40 | 3 | BreadcrumbList, FAQPage, Offer, Organization, WebApplication |
| /tools/roas-calculator | ROAS Calculator and Break-even ROAS Calculator (Free) | 53 | 137 | 1003 | 39 | 6 | BreadcrumbList, FAQPage, Offer, Organization, WebApplication |
| /tools/website-cost-calculator | Website Cost Calculator | 64 ⚠ | 145 | 1043 | 38 | 2 | BreadcrumbList, FAQPage, Offer, Organization, WebApplication |
| /website-design-lebanon | Website Design in Lebanon | 56 | 160 ⚠ | 1059 | 37 | 100 | BreadcrumbList, FAQPage, MarketingAgency, Service |
| /work | Results and Case Studies | 36 | 129 | 563 | 40 | 100 | BreadcrumbList, CollectionPage, MarketingAgency |
| /work/links-beirut | Links Beirut | 63 ⚠ | 144 | 396 | 39 | 5 | BreadcrumbList, CreativeWork, MarketingAgency, WebSite |
| /work/mk-atelier | MK Atelier | 58 | 118 | 392 | 39 | 4 | BreadcrumbList, CreativeWork, MarketingAgency, WebSite |
| /work/nostalgia-fridge | Nostalgia Fridge | 59 | 136 | 339 | 39 | 5 | BreadcrumbList, CreativeWork, MarketingAgency, WebSite |
| /work/silvaura | Silvaura | 63 ⚠ | 114 | 357 | 39 | 4 | BreadcrumbList, CreativeWork, MarketingAgency, WebSite |
