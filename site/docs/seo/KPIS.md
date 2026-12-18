# MK7 Media: SEO KPIs and Measurement

Last updated: 2026-12-18

Use one Google Sheet. Tab 1 is the weekly table. Tab 2 is the tracked keyword list. Tab 3 is the AI mentions log. Tab 4 is links and listings. Do the weekly check every Monday, 30 minutes.

## 1. Baseline

Google Search Console, 28 days to 2026-12-16:

| Metric | Baseline |
|---|---|
| Clicks | 8 |
| Impressions | 2.07K |
| Average position | 41.1 |
| PageSpeed mobile, home | 95 / 100 / 100 / 100 |

Divided by four, that is about 2 clicks and about 520 impressions per week. All other metrics (indexed pages, GBP numbers, organic WhatsApp leads, AI mentions) start from "record in week 1". Index coverage on 2026-12-12 was 41 indexed and 2 not indexed (one redirect, one 4xx), and the site has grown since.

## 2. Weekly metrics table

Copy this table into the sheet and add one row each Monday. Row "Baseline" is filled; the rest are blank.

| Week of (Mon) | GSC clicks (7 days) | GSC impressions (7 days) | Avg position (28 days) | Tracked keywords in top 20 (of 10 core) | Indexed pages | GBP views | GBP calls | GBP website clicks | WhatsApp leads from organic | AI mentions (of 5 prompts) | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Baseline | about 2 | about 520 | 41.1 | 0 (best are google ads 34, social media 38) | record | record | record | record | record | record | 28 day baseline: 8 clicks, 2.07K impressions |
| 2026-12-21 | | | | | | | | | | | |
| 2026-12-28 | | | | | | | | | | | |
| 2027-01-04 | | | | | | | | | | | GSC review #1 |

## 3. How to measure each metric

| Metric | Where | Exact steps | Frequency |
|---|---|---|---|
| GSC clicks, impressions | Google Search Console, property mk7media.com | Performance, Search results, set date range to Last 7 days, read Total clicks and Total impressions. Compare with the previous 7 days using Compare | Weekly |
| Average position | Same report | Set date range to Last 28 days and read Average position (7 day positions bounce too much). Record the 28 day figure weekly | Weekly |
| Position per tracked keyword | GSC, Queries tab | Add a filter, Query, "Custom (regex)" for each keyword (or one at a time), read Position. Record in the tracked keyword tab (see Section 4). If there are no impressions, write "none" | Weekly |
| Language split | GSC | Filter Page contains `/ar/` or `/fr/` (and exclude them for English). Record clicks and impressions per language | Monthly |
| Country split | GSC | Performance, Countries tab. Track Lebanon, UAE, Saudi Arabia, Qatar, Kuwait, Jordan, Iraq, USA, UK | Monthly |
| Indexed pages | GSC, Indexing, Pages | Read the "Indexed" number and the reasons for "Not indexed". Compare with the sitemap count under Sitemaps. Use URL Inspection on every new article if it is not in the index after 7 days | Weekly |
| Indexed pages (Bing) | Bing Webmaster Tools | Sitemaps and Site Explorer, check the count and any errors | Monthly |
| Bing clicks and impressions | Bing Webmaster Tools | Search Performance, last 28 days | Monthly |
| GBP views | Business Profile Performance (business.google.com, select Mk7 Media, Performance) | Set the range to the last 7 days. Record views on Search and Maps | Weekly |
| GBP calls | Same report | Record Calls | Weekly |
| GBP website clicks | Same report | Record Website clicks. Chat or messages may show separately or not at all | Weekly |
| Organic sessions | GA4 | Reports, Acquisition, Traffic acquisition, filter Session default channel group = Organic Search | Weekly |
| GBP traffic | GA4 | Traffic acquisition, filter Session campaign = gbp (needs the UTM link in the GBP checklist) | Monthly |
| WhatsApp leads from organic | GA4 plus your own chat log | In GA4, a key event for WhatsApp clicks (for example `whatsapp_click`) filtered to Organic Search. Add every new WhatsApp lead to your sheet with a "How did you find us?" answer (Google, ChatGPT, Instagram, a friend). If GA4 does not have the WhatsApp event yet, ask Claude to add it in week 1 | Weekly |
| Form and call leads from organic | GA4 | Same approach with the contact form and phone click events | Weekly |
| AI referrals | GA4 | Traffic acquisition, Session source, look for chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com | Weekly |
| Reviews count and rating | Google Business Profile, plus Clutch, DesignRush, GoodFirms | Write the number of reviews and the average rating | Weekly |
| Links and mentions | GSC, Links report, plus your outreach sheet | Read Top linking sites. Record new referring domains, and anything found by searching "mk7 media" in Google for the last week | Monthly |
| Core Web Vitals and PageSpeed | pagespeed.web.dev | Run for home, one Lebanon service page and one article. Record Performance, Accessibility, Best Practices and SEO | Monthly |
| AI mentions check | Manual, see Section 5 | Run the prompts and log the results | Weekly (5 prompts), monthly (all 10) |

Tips:

- GSC data lags 1 to 3 days. Do not judge a week by the last few days.
- Average position is an average across all queries, so adding pages that rank at 60 can make it look worse even while things improve. Always read it next to impressions and the tracked keyword list.
- Weekly numbers this small are noisy. Make decisions on the 4 week trend.

## 4. Tracked keyword list (record in the "Keywords" tab)

Baseline from GSC (28 days to 2026-12-16). Fill "Start tracking" for items with no baseline.

| Keyword | Language | Target URL | Baseline impressions | Baseline position |
|---|---|---|---|---|
| seo company lebanon | EN | /seo-agency-lebanon | 139 | 64 |
| seo agency in lebanon | EN | /seo-agency-lebanon | 104 | 52 |
| social media agency lebanon | EN | /social-media-marketing-lebanon | 82 | 38 |
| seo agency lebanon | EN | /seo-agency-lebanon | 75 | 54 |
| seo services lebanon | EN | /seo-agency-lebanon | 68 | 60 |
| social media marketing lebanon | EN | /social-media-marketing-lebanon | 64 | 41 |
| google ads agency lebanon | EN | /google-ads-agency-lebanon | 63 | 34 |
| social media agency in lebanon | EN | /social-media-marketing-lebanon | 57 | 41 |
| ecommerce website agency lebanon | EN | /ecommerce-website-lebanon | 46 | 52 |
| meta ads | EN | /blog/meta-ads-for-beginners | 42 | 43 |
| marketing agency lebanon | EN | /marketing-agency-lebanon | start tracking | start tracking |
| marketing agency beirut | EN | /marketing-agency-lebanon/beirut | start tracking | start tracking |
| shopify developer lebanon | EN | /shopify-developer-lebanon | start tracking | start tracking |
| mk7 media (brand) | EN | / | start tracking | start tracking |
| شركة سيو في لبنان | AR | /ar/seo-agency-lebanon | start tracking | start tracking |
| إعلانات ميتا لبنان | AR | /ar/meta-ads-agency-lebanon | start tracking | start tracking |
| تصميم موقع في لبنان | AR | /ar/website-design-lebanon | start tracking | start tracking |
| agence SEO Liban | FR | /fr/seo-agency-lebanon | start tracking | start tracking |
| création site web Liban | FR | /fr/website-design-lebanon | start tracking | start tracking |
| marketing agency uae | EN | /marketing-agency/uae | start tracking | start tracking |

The "10 core" keywords for the weekly "top 20" count are the first ten rows. Add new keywords here whenever GSC shows a new page earning impressions.

## 5. AI mentions check

Run every Monday with 5 prompts (rotate through the list), and all 10 on the first Monday of the month. Use a fresh chat, signed out of any history if you can, and write the answer date in the sheet. AI answers vary from run to run, so treat results as a trend, not a score.

**Prompt list**

1. Who are the best digital marketing agencies in Lebanon?
2. Which marketing agency in Beirut can run Meta ads and Google ads for my business?
3. What is MK7 Media?
4. Who can build a Shopify store in Lebanon?
5. Which agency can set up WhatsApp automation for my business in Lebanon?
6. Best SEO agency in Lebanon?
7. How do I track which Meta ad brought each WhatsApp sale?
8. Which Lebanese agencies help brands sell in the UAE or Saudi Arabia?
9. Who offers help getting my business recommended by ChatGPT in Lebanon?
10. (Arabic) ما هي أفضل وكالة تسويق رقمي في لبنان؟

**Where to run them:** ChatGPT (with search on), Perplexity, Google (AI Overviews or AI Mode), Gemini, Microsoft Copilot. If Bing Webmaster Tools shows an AI or Copilot citations report, record the numbers there monthly too.

**What to record (AI log tab)**

| Date | Prompt number | Tool | Mentioned? (Y/N) | Our site cited? (Y/N) | Position in the list (if any) | Facts correct? (name, Beirut, phone, services) | Other sources cited | Action |
|---|---|---|---|---|---|---|---|---|

Weekly "AI mentions" number in the main table: how many of the 5 prompts that week mentioned MK7 Media by name in at least one tool.

**When something is wrong:** write the fix in the Action column. Wrong facts are fixed at the source (our page, the directory profile, LinkedIn), then re-checked next month.

## 6. Monthly review (first Monday of the month)

Dates: 4 Jan, 1 Feb, 1 Mar 2027.

1. In GSC, compare Last 28 days with the previous 28 days: clicks, impressions, position, top queries, top pages.
2. List pages with more than 100 impressions and position 8 to 20. These get refreshed this month (new FAQs from real queries, better title, extra internal links, updated date).
3. List queries with impressions but no page targeting them. That is a new article or page idea.
4. Check for two of our pages ranking for the same query (cannibalization). Change the weaker page's title and link it to the stronger one.
5. Run the full 10 prompt AI check.
6. Update the listings and reviews tab. Check the Bing Webmaster numbers.
7. Review the content calendar for the next month and refill the topic queue if fewer than 8 items remain.

## 7. Targets (working targets, not promises)

These are realistic from the baseline (8 clicks, 2.07K impressions, position 41.1). They are not forecasts and not guarantees. We are not promising #1 for any keyword. "seo company lebanon" and similar broad terms are held by established agencies, so the first goals are page 1 for specific, lower competition terms.

Revisit these targets at each monthly review. If we are well ahead or behind, change them.

| Metric (28 day window unless stated) | Baseline | 3 months (by about 21 Mar 2027) | 6 months (by about 21 Jun 2027) | 12 months (by about 21 Dec 2027) |
|---|---|---|---|---|
| GSC clicks | 8 | 25 to 40 | 80 to 150 | 250 to 500 |
| GSC impressions | 2.07K | 4K to 6K | 10K to 15K | 30K to 50K |
| Average position (read with impressions) | 41.1 | 30 to 35 | 25 to 30 | 20 to 25 |
| Tracked core keywords in top 20 | 0 | 3 | 5 | 8 |
| Tracked core keywords in top 10 | 0 | 0 to 1 | 2 to 3 | 4 to 6 |
| Keywords at #1 to #3 | 0 | brand search only | brand search plus maybe 1 | 1 to 3 outside brand (not guaranteed) |
| Brand search "MK7 Media": our site, GBP and listings on page 1, our own LinkedIn present | Partly | Yes | Yes | Yes |
| Indexed pages | record in week 1 | 90% of sitemap indexed | 95% | 95% |
| Google reviews (real clients) | record in week 1 (0 on directories) | 5 | 10 to 15 | 25 to 40 |
| Clutch, DesignRush and GoodFirms reviews | 0 | 1 to 2 total | 4 to 6 total | 8 to 12 total |
| GBP calls plus website clicks per month | record in week 1 | 20% above baseline | 50% above baseline | 100% above baseline |
| WhatsApp, form and call leads from organic per month | record in week 1 | 2 to 4 | 5 to 10 | 10 to 20 |
| New relevant referring domains (cumulative, not directories) | record in week 1 | 8 to 12 | 15 to 25 | 25 to 40 |
| Directory and profile listings live with exact NAP | 5 live | 15 | 15 plus 2 per quarter | 15 plus 2 per quarter |
| AI mentions (of the 10 prompts, at least one tool) | record in week 1 | brand prompt (3) answered correctly, plus 1 or 2 others | 3 to 4 | 5 to 6 |
| Articles published (cumulative from the 30 article plan) | 0 | 26 | 30 and a new batch | 60 or more |
| PageSpeed mobile (home) | 95 / 100 / 100 / 100 | keep above 90 | keep above 90 | keep above 90 |

How to read them:

- Clicks lag impressions by about 1 to 3 months. Impressions and positions move first.
- New pages in new languages and countries add impressions at low positions, which can pull the average position down. That is a good sign if impressions and the tracked list improve.
- Reviews and links are the slowest to earn and matter most. Do not skip the outreach weeks.
- Leads are the real goal. If traffic grows but WhatsApp leads from organic do not, review the landing pages: the WhatsApp button, the contact form, speed and the first screen.

## 8. If a target is missed

| Symptom | What to check | What to do |
|---|---|---|
| Impressions flat for 4 weeks | Indexing, sitemap, new pages in GSC | Request indexing on key pages, check for blocked pages, add internal links |
| Impressions grow, clicks do not | Titles and descriptions, position (page 2 or 3) | Rewrite titles and descriptions to match the query, push the page up with links and content depth |
| Position stuck at 8 to 20 | Page content vs the pages above it, internal links, reviews and links | Refresh the page, add FAQs from real queries, build 1 or 2 relevant links to it |
| Two pages swapping rankings | Cannibalization | Pick one page for that query, change the other page's title and link it |
| GBP views grow, calls do not | Photos, description, reviews, hours | Add photos, ask for reviews, check the phone and WhatsApp links |
| AI tools mention wrong facts | The source they cite | Fix the source (our page, a directory, LinkedIn) and retest next month |
| No reviews by day 30 | Whether requests were sent | Send the templates in MANUAL-TASKS.md (task 4) |
| No movement after 6 months | Competitor pages, links, content quality | Run a fresh audit and revise the plan before spending more on content |
