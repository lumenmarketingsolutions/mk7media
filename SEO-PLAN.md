# MK7 Media SEO plan (Phase 1 audit, 2026-12-24)

Branch: `seo-audit-2026-12`. Nothing changed on the live site in this phase.

## 1. How the site works

- Next.js 15 static export (`site/`), built by GitHub Actions into `site_build/`, served by Railway (`app.py`).
- Landing pages: one folder per URL in `site/src/app/<slug>/page.tsx`, metadata set in each page (`export const metadata`).
- Service copy: `site/src/lib/services.ts`; Lebanon/Dubai/country pages read from `site/src/lib/*.ts|json`.
- Blog: Markdown in `site/content/blog/*.md` (frontmatter `title`, `seoTitle`, `description`, `date`), rendered by `site/src/lib/blog.ts`.
- Sitemap `site/src/app/sitemap.ts` (188 URLs), robots `site/src/app/robots.ts` (all AI crawlers allowed), `public/llms.txt` + `/llms-full.txt`.
- Arabic (`/ar/`), French (`/fr/`), Greek (`/el/`), Romanian (`/ro/`) versions exist for the main Lebanon and country pages.

## 2. Problems ranked by impact

| # | Problem | Impact | Fix (Phase) |
|---|---|---|---|
| 1 | **No prices anywhere.** Every service page has a "pricing" section that says "every project is quoted on its own scope, book a call". You now have real prices. Very few Lebanese agencies publish prices (most say "get a quote"; Voxire is the main one that does and it ranks for cost searches). Prices also make the pages quotable for "how much does X cost in Lebanon" in ChatGPT/Google. | High: conversions + AI answers | Add price blocks + `Offer` schema to the 5 service pages (Phase 3) |
| 2 | **Search engines barely know the site.** Bing (used by ChatGPT) had indexed 13 of 188 pages; Brave (used by Claude) only the home page with an old title. All pages were submitted on 2026-12-24. Google numbers not re-checked in this audit (last baseline 2026-11-29: 6 clicks, 708 impressions, avg position 45.9 in 28 days). | High | Wait + recheck; Search Console steps in Phase 7 |
| 3 | **Two pages per service compete for the same search.** `/services/<x>` and the Lebanon landing page cover the same topic: websites vs `/website-design-lebanon`, seo vs `/seo-agency-lebanon`, shopify-development vs `/shopify-developer-lebanon`, meta-ads vs `/meta-ads-agency-lebanon`, google-ads vs `/google-ads-agency-lebanon`, content-social vs `/social-media-marketing-lebanon`. Also home vs `/marketing-agency-lebanon` vs `/marketing-agency-lebanon/beirut`. | Medium-high | Keep all URLs. Make the Lebanon pages the main page for "X in Lebanon/Beirut" (prices, process, work, FAQ); make `/services/*` the general/international version with a clear link "Based in Lebanon? See …". See keyword map. |
| 4 | **Schema says things we can't back up.** Home JSON-LD has `openingHoursSpecification` open 7 days, 00:00-23:59, and exact `GeoCoordinates` (33.8938, 35.5018 = central Beirut). No office address is given, which is correct. | Medium (trust, Google guidelines) | DONE in Phase 2: geo removed; 24/7 hours kept (matches Google Business Profile) |
| 5 | **Case studies have no goal, role or results.** `/work/mk-atelier`, `/work/silvaura`, `/work/nostalgia-fridge`, `/work/links-beirut` exist (~500 words each, describe the build) but say nothing measurable. | Medium | Phase 4, needs your input |
| 6 | **Phase 5 articles already exist.** `/blog/how-much-does-a-website-cost-in-lebanon` (no prices in it), `/blog/shopify-vs-wix-vs-woocommerce-lebanon` (covers WordPress via WooCommerce), `/blog/how-to-sell-online-in-lebanon` (payments section is general, names no providers). New articles on the same searches would compete with these. | Medium | Rewrite/extend the 3 existing posts at the same URLs instead of new ones; only "How to accept online payments in Lebanon" is a new focused post (Phase 5) |
| 7 | **Heavy JavaScript.** Home page loads ~700 KB of JS (uncompressed; animations, shader background, 3D globe), service pages ~520 KB. Images are small. Google PageSpeed couldn't run today (daily quota), so no measured scores. | Medium | Lazy-load globe/shader, check on a real phone (Phase 2) |
| 8 | Small metadata issues: 2 titles over 65 characters (`/blog/social-media-marketing-agencies-lebanon` 68, `/blog/google-business-profile-for-contractors` 74), 4 descriptions over 160 (`/meta-ads-agency-romania`, `/ro/marketing-agency/romania`, `/industries/cleaning-business-marketing`, `/blog/google-business-profile-for-contractors`). | Low | Phase 2 |
| 9 | 9 pages with 0-1 internal links pointing to them: `/el/marketing-agency/cyprus`, `/ro/marketing-agency/romania`, `/ar/meta-ads-agency-qatar`, `/ar/marketing-agency/{iraq,jordan,qatar,kuwait}`, `/blog/social-media-marketing-agencies-lebanon` (new today). | Low | Link from language switchers / related posts (Phase 2) |

Checked and fine: 0 broken internal links, exactly one H1 on every page, canonical on every page (except `/logos`, which is noindex on purpose), no unintended noindex, sitemap in robots.txt, `BreadcrumbList` on 187 pages, `FAQPage` on 165, `Service` on 127, `BlogPosting` on 112, images small (largest file in `public/` well under 300 KB). The only image without alt text is the hidden Meta pixel (correct as is). City pages are not near-copies (~29% average text overlap between Beirut/Jounieh/Byblos/… and between country pages).

## 3. Who ranks and what they cover that we don't

Searches run 2026-12-24 ("website design Beirut Lebanon price", "SEO services Lebanon monthly price", "social media management Lebanon packages price"). No search volume data is available to me, so none is given.

- **Directories own most results**: Clutch Lebanon lists (web designers, SEO firms, social media), DesignRush, Sortlist, Upwork. MK7 already has profiles on Clutch, GoodFirms, Sortlist and DesignRush, all with 0 reviews. Reviews are what move these lists. Sources: https://clutch.co/lb/web-designers , https://clutch.co/lb/seo-firms , https://www.sortlist.com/s/web-design/lebanon-lb
- **Price guides rank for cost searches**: Creative4all ("web design cost in Lebanon", "SEO cost Lebanon pricing guide") and Voxire (SEO cost 2026 guide, digital marketing cost Beirut 2026, an SEO cost calculator). Voxire publishes figures: entry local SEO retainer $600/month, $700-1,500/month for competitive national SEO; social media entry plans ~$200-400/month. Sources: https://creative4all.com/en/blog/web-design-cost-in-lebanon/ , https://voxire.pages.dev/blog/seo-cost-lebanon-2026-pricing-guide/ , https://voxire.pages.dev/blog/digital-marketing-cost-beirut-2026/
- **What they have that we don't**: actual numbers, package tables (what's included per tier), cost calculators tied to a price, and Clutch reviews. MK7's prices ($300 website, $650 + $300/month SEO, $300/month social) sit at the low/accessible end of what these sources describe, which is a strong angle if shown clearly.
- **Online payments in Lebanon**: results are mostly old Shopify forum threads plus bank pages (NetCommerce, Bank of Beirut gateway, Areeba, OMT mentioned). Current availability must be checked on each provider's official site before writing. Sources: https://www.bankofbeirut.com/en/Digital/payment-gateway , https://community.shopify.com/t/what-payment-methods-can-i-use-for-my-store-in-lebanon/292169

## 4. Keyword map (one main keyword per page)

| Page | Main keyword | Notes |
|---|---|---|
| `/` | MK7 Media / digital marketing agency Lebanon | Brand + overview, links to each service page |
| `/marketing-agency-lebanon` | marketing agency in Lebanon | Hub for Lebanon pages |
| `/marketing-agency-lebanon/beirut` | digital marketing agency Beirut | Keep city angle; link to service pages |
| `/website-design-lebanon` | website design Beirut / Lebanon | Phase 3 page "Website design in Beirut" (keep URL) + $300/$500/$1,000 |
| `/shopify-developer-lebanon` | Shopify developer Lebanon | Phase 3 + store packages |
| `/meta-ads-agency-lebanon` | Meta ads agency Lebanon | Phase 3 "Ads management" ($400/month); link to Google page |
| `/google-ads-agency-lebanon` | Google Ads agency Lebanon | Same $400/month; keep separate page (different search) |
| `/seo-agency-lebanon` | SEO company Lebanon | Phase 3 + $650 setup + $300/month |
| `/social-media-marketing-lebanon` | social media management Lebanon | Phase 3 + $300/month, content $700 / $1,200 |
| `/services/websites` | website development services | General/international version |
| `/services/seo` | SEO services (Google, Maps, AI search) | General |
| `/services/shopify-development` | Shopify development services | General |
| `/services/meta-ads`, `/services/google-ads`, `/services/paid-ads` | Meta / Google / paid ads management | General |
| `/services/content-social` | content creation and social media management | General |
| `/blog/how-much-does-a-website-cost-in-lebanon` | how much does a website cost in Lebanon | Update with MK7 prices + market range |
| `/blog/shopify-vs-wix-vs-woocommerce-lebanon` | Shopify vs WordPress Lebanon | Retitle to include WordPress |
| `/blog/how-to-sell-online-in-lebanon` | how to sell online in Lebanon | Link to new payments post |
| NEW `/blog/accept-online-payments-lebanon` | how to accept online payments in Lebanon | Official sources only |
| `/work/*` | "<client> website" | Case studies |

## 5. Pages to create or improve (proposed order)

1. Phase 2 technical: schema fixes (hours/geo), Offer schema groundwork, metadata fixes, internal links, JS lazy-loading.
2. Phase 3: add prices, "who it's for", "what's included", process, relevant work and WhatsApp button to the 5 Lebanon service pages; cross-link `/services/*` to them.
3. Phase 4: case studies, after your answers.
4. Phase 5: update the 3 existing posts + 1 new payments post (drafts, not published).
5. Phase 6: Arabic (the `/ar/` pages already exist for the main Lebanon pages; update them after the English is approved, marked for native review).
6. Phase 7: checks + OFF-SITE-TASKS.md.

## 6. [NEEDS INFO]

1. (Resolved) Opening hours: schema says open 24/7, which matches the Google Business Profile per the code comment; kept.
2. Website packages: what's included in each ($300 / $500 / $1,000) besides product count, e.g. pages, Arabic + English, delivery time, domain/hosting, revisions? Is $300 Shopify only, or any website? Who pays Shopify's monthly fee?
3. "$500 (larger catalog)": up to how many products?
4. Ads $400/month: per platform or Meta + Google together? Minimum ad budget? Ad spend paid separately?
5. Social $300/month: how many posts and stories per month?
6. Content packages: are the 7 / 13 videos per month or one-off? Is shooting on location included?
7. SEO: what's in the $650 setup vs the $300/month?
8. Prices in USD only? Payment terms (e.g. 50% upfront)?
9. Case studies (each of mkatelier.club, silvaura.org, linksbeirut.com, nostalgiafridge.com): client's goal, your exact role, any results you can share, and permission to feature them (MK Atelier is your own brand; please confirm).
10. Should prices also appear on the Dubai/UAE and other country pages, or Lebanon only?

## 7. Progress (2026-12-24, branch seo-audit-2026-12, not pushed)

- Phase 2 DONE: geo removed from schema, 2 titles + 4 descriptions shortened, Arabic/Greek country pages linked, globe library lazy-loaded, social agencies post linked.
- Phase 3 DONE (publishable, confirmed facts only): prices + WhatsApp button + Offer schema + "Who this is for" on the 6 Lebanon service pages (website design, Shopify, Meta ads, Google ads, SEO, social); work cards on website + Shopify pages; FAQ cost answers give real prices. Package details still unknown (section 6), so they are not shown.
- Phase 4 CHECKED: the 4 case studies match the live sites (platforms, cash on delivery, free delivery, early bird, warranty, collections) and claim no results. Goal, role, results and permission still needed from MaryKate.
- Phase 5 DRAFTS (unpublished, `site/content/drafts/`, not built): how-much-does-a-website-cost-in-lebanon (new version with MK7 prices + sourced market range), shopify-vs-wordpress-lebanon (replaces shopify-vs-wix-vs-woocommerce-lebanon; needs a 301 when published), accept-online-payments-lebanon (official sources only; areeba, PayPal, OMT, Whish not confirmed).
- English service pages LIVE 2026-12-24 (commit e02cbe4).
- Phase 6 DONE on branch seo-arabic-2026-12 (not pushed): prices, WhatsApp, who-it's-for, Offer schema on the 6 Arabic pages; new Arabic text listed in AR-REVIEW.md for native review.
- Phase 7 DONE: build OK, 0 broken links, 284 JSON-LD blocks valid (29 offers), sitemap complete, no drafts leaked, phone width 390px OK (no sideways scroll). OFF-SITE-TASKS.md written.
