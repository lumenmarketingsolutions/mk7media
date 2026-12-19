# MK7 Media: Manual Tasks (MaryKate and the domain/Railway owner)

Last updated: 2026-12-19

These are the things Claude cannot do for you. Reasons: they need your login, your client's permission, your phone, a payment decision, or access to the Railway and domain accounts that belong to someone else. Tasks are in priority order. Do them top to bottom.

Everything in this file is white-hat. No fake reviews, no paid links, no keyword-stuffed anchors.

## Copy and paste block (use exactly)

```
Name: MK7 Media
Location: Beirut, Lebanon (service-area business, no public street address)
Phone: +961 79 018 107
Email: mary@mk7media.com
Website: https://mk7media.com
Instagram: @mk7_media
Category: Marketing agency (secondary: Advertising agency, Internet marketing service)
Founded: 2023
Languages: English, Arabic, French
```

50-word description:

```
MK7 Media is a digital marketing agency in Beirut, Lebanon. Meta and Google ads, Shopify stores, websites, WhatsApp automation, CRM and SEO for brands in Lebanon, the Gulf and beyond. We build around how the region buys: WhatsApp chats, Instagram DMs and cash on delivery. Free strategy call: mk7media.com.
```

If a form forces a street address, choose the service-area option if there is one. If there is not, skip that directory. Never invent a street.

## Priority list at a glance

| # | Task | Who | Time |
|---|---|---|---|
| 1 | ~~Fix www DNS~~ DONE 2026-12-18 (www now 301s to mk7media.com) | Claude | — |
| 2 | Decide on the second Google profile ("Ghazarian residance") | MaryKate | 10 min |
| 3 | Fix Sortlist location | MaryKate | 5 min |
| 4 | Ask 3 to 5 happy clients for Google reviews | MaryKate | 30 min, then 5 min per reply |
| 5 | Create the LinkedIn company page | MaryKate | 30 min |
| 6 | ~~Decide on the Linksbeirut case study~~ DONE 2026-12-19 (/work/links-beirut is live) | MaryKate | — |
| 7 | Bing Places (pending) and Apple Business Connect | MaryKate | 15 min each |
| 8 | Directory listings | MaryKate | 15 to 30 min each |
| 9 | Provide real client results for case studies | MaryKate | 20 min per client |
| 10 | "Built by MK7 Media" footer links | MaryKate and each client | 5 min per client |
| 11 | Facebook, TikTok, YouTube details | MaryKate | 45 min total |
| 12 | Backlink plan (ongoing) | MaryKate | 1 hour per week |
| 13 | Google Business Profile checklist (ongoing) | MaryKate | 20 min per month |

## 1. Fix www DNS: DONE 2026-12-18

Done. www.mk7media.com now has a CNAME in Cloudflare plus a 301 redirect rule to https://mk7media.com (path and query kept). Nothing left to do. The notes below are kept for reference only.

**Why:** www.mk7media.com currently resolves to 153.52.255.94, which is not Railway. Anyone who types or follows a link to www.mk7media.com can land on the wrong server or see an error. Links from other sites to the www version are wasted, and Google can see two versions of the site. This is the highest-value fix because it is quick and affects everything.

**Who:** whoever owns the Railway account (project "Marykate", environment production) and whoever manages the DNS for mk7media.com. Claude has no login to either, so this cannot be done by Claude.

**Steps:**

1. Log in to Railway, open project "Marykate", environment production, and open the service that serves mk7media.com.
2. Go to Settings, then Networking, then Custom Domain, and add `www.mk7media.com`.
3. Railway shows a CNAME target (a value ending in `.up.railway.app`, or similar). Copy it exactly. If Railway also shows a TXT record for verification, copy that too.
4. Open the DNS settings where mk7media.com is managed (the registrar or DNS host).
5. Find the existing `www` record that points to 153.52.255.94 (an A record). Delete it. A CNAME cannot coexist with another record for the same name.
6. Add a new record: Type CNAME, Name/Host `www`, Value = the Railway target from step 3. Add the TXT record if Railway asked for it.
7. Wait 5 to 60 minutes (sometimes longer). In Railway, the domain should show as verified or active.
8. Test in a browser: https://www.mk7media.com should load the MK7 site with a valid padlock.
9. Tell MaryKate or Claude when it works. Claude will check that www redirects to or canonicalizes to https://mk7media.com (the apex is our main version) and add a redirect in the site code if needed.

**Time:** 20 to 30 minutes of work, then waiting for DNS.

## 2. Decide on the second Google Business Profile ("Ghazarian residance")

**Why:** A second Google profile shows publicly under the name "Ghazarian residance" with the website beirut.com. It is not MK7 Media. Having it in the same Google account and in Bing Places (it was imported there as a second listing) can confuse Google about which business is which, and it shows a wrong name and website to the public. Pick one: fix it or remove it.

**How to decide:**

- If it is a real, separate thing you want to keep (for example a different business), fix it: set the correct name, category and website, and keep it away from MK7 branding. A home or residence listing is not usually allowed as a public business listing, so removal is the safer choice for anything that is only your home.
- If it is not needed, remove it.

**Steps to remove:**

1. Go to business.google.com and sign in with the Google account that manages the profiles.
2. Select "Ghazarian residance" (not "Mk7 Media").
3. Open the three dots menu or Business Profile settings, then choose Remove Business Profile (or Delete). Confirm.
4. Go to bingplaces.com, find the second listing, and remove it from your account. Bing keeps a listing public even after you remove it from your account, so after a few weeks, search Bing for it. If it is still showing, use Bing Places support to request removal.
5. Do not touch the "Mk7 Media" profile (the verified one with the logo).

**Steps to fix instead:** in business.google.com, select the profile, Edit profile, then correct Business name and Website. Do not point it at mk7media.com unless it really is MK7 Media.

**Time:** 10 minutes.

## 3. Fix the Sortlist location

**Why:** Sortlist shows the location as "Bhamdoun Al Mahatta". Our location is Beirut, Lebanon. A mismatch weakens the match between our profile and the other listings and sends the wrong signal to anyone checking us out.

**Steps:**

1. Go to app.sortlist.com/mk7-media and sign in.
2. Open company or agency settings, then location or office.
3. Change the location to Beirut, Lebanon. If a street address is mandatory, use the service-area option if shown. Do not invent a street.
4. Save and publish. Check the public page shows Beirut.
5. While you are in there: Sortlist asks for a starting price for each service. Only add the remaining services (ads, SEO) when you decide the numbers yourself. Claude will not set or publish any MK7 prices.

**Time:** 5 minutes.

## 4. Ask 3 to 5 happy clients for Google reviews

**Why:** Reviews are the biggest local ranking and trust signal we are missing. Clutch, DesignRush and GoodFirms all show zero reviews. Google reviews also feed AI assistants (they read them). Real reviews from real clients are the only kind that count.

**Rules (important):**

- Only ask real clients who are happy and have worked with MK7.
- Ask everyone you pick. Do not send unhappy clients elsewhere and happy clients to Google (that is "review gating" and breaks Google's rules).
- No payment, discounts or gifts for reviews.
- Family, friends and staff do not review us.
- Do not write the review for them. You can suggest what to mention (the service, how we worked together).
- Space the requests over 1 to 2 weeks.
- You send these yourself from your own WhatsApp. Claude does not message clients.

**Review link:** https://g.page/r/CadSTQdSyopxEBM/review

**English WhatsApp template:**

```
Hi [Name], thank you for working with MK7 Media. If you were happy with the work, would you leave a short Google review? It takes about a minute and helps other business owners find us.
https://g.page/r/CadSTQdSyopxEBM/review
Please be honest about your experience, and if there is anything we could improve, tell me directly too. Thank you!
MaryKate
```

**Arabic WhatsApp template:**

```
مرحباً [الاسم]،
شكراً لأنك اخترت MK7 Media. إذا كنت مرتاحاً لشغلنا معك، بنكون ممنونين إذا تركت لنا تقييماً قصيراً على Google. بياخد أقل من دقيقة وبيساعد أصحاب أعمال آخرين يعرفونا.
https://g.page/r/CadSTQdSyopxEBM/review
كن صريحاً بتقييمك، وإذا عندك أي ملاحظة خبّرني مباشرة كمان. شكراً من قلبي 🙏
MaryKate، MK7 Media
```

**One gentle reminder (after 5 days, once only):**

```
Hi [Name], a quick reminder in case it got buried. No pressure at all. Here is the link if you have a minute: https://g.page/r/CadSTQdSyopxEBM/review. Thank you!
```

**QR flow (for calls, meetings, invoices and handover files):**

1. Open any free QR code generator and choose a static QR code (not "dynamic", which can expire or stop working).
2. Paste https://g.page/r/CadSTQdSyopxEBM/review and download the PNG.
3. Scan it with your own phone, signed out of Google if you can, to check it opens the review form.
4. Put it on: the last slide of a client meeting, the handover email or PDF, the invoice footer, your business card, and (if you ever meet clients in person) a small printed card.
5. What the client does: scan, Google opens the review form, sign in, tap the stars, write two or three sentences, Post.
6. For WhatsApp, you can also send the QR image with the template above.

**After reviews arrive:**

- Reply to every review within 2 days. Keep replies short and personal, mention the service, thank them, no keyword stuffing.
- Reply to negative reviews calmly and offer to fix it offline.
- Do not report or flag genuine reviews just because they are critical.

**Time:** 30 minutes to send, a few minutes for each reply.

## 5. Create the LinkedIn company page

**Why:** Searching our brand name on LinkedIn currently shows a different "MK7 Media" (a US company). Our own page gives Google and AI assistants a clear Beirut entity to match. It is also a profile that AI tools like to cite.

**Steps:**

1. On LinkedIn, go to Work, then Create a Company Page, and choose Company.
2. Page name: MK7 Media. Public URL: try linkedin.com/company/mk7-media. If taken, use mk7media-lebanon or mk7-media-beirut.
3. Website: https://mk7media.com. Industry: Marketing Services. Company size: pick the one that is true. Type: Privately held.
4. Tagline: "Digital marketing agency in Beirut, Lebanon" (this helps separate us from the US company).
5. About: paste the 50-word description. Add: Founded 2023, specialties (Meta ads, Google ads, SEO, Shopify, WhatsApp automation), languages English, Arabic, French.
6. Location: Beirut, Lebanon (no street address).
7. Upload the logo and a cover image from your MK7 branded images.
8. Add your own profile as an admin with MK7 Media as your current role, so both link together.
9. Post once a week (reuse the blog articles).
10. Tell Claude when it is live so it can add the LinkedIn URL to the site's Organization schema `sameAs` list.

**Time:** 30 minutes.

## 6. Linksbeirut case study: DONE 2026-12-19 (live at /work/links-beirut)

**Why:** The Linksbeirut case study is on hold because the store lists luxury brand names. Publishing those names on our site could create trademark or authenticity problems, or imply we have a relationship with those brands. It needs a decision.

**Options:**

1. **Publish generic (recommended):** describe it as "a Beirut fashion and accessories store" without naming the brands, and use screenshots with brand names cropped or blurred.
2. **Publish with names:** only if the client confirms in writing they are authorized sellers and are happy for us to show the names.
3. **Keep it on hold** until you have real results from them (see task 9).

**Steps:** reply to Claude with 1, 2 or 3. For option 2, get the client's permission in writing first.

**Time:** 5 minutes.

## 7. Bing Places (pending) and Apple Business Connect

**Bing Places why:** Bing powers parts of ChatGPT search, Copilot and DuckDuckGo. Our two Bing Places listings (imported from Google on 2026-12-12) showed "Pending publish", which normally takes 7 to 12 days.

**Bing Places steps:**

1. Go to bingplaces.com and sign in (the account used for the Google import).
2. Check the status of the MK7 Media listing. If it asks for verification, complete it by phone or email.
3. Check the listing shows exactly the NAP block above and the website https://mk7media.com.
4. If it is still "Pending publish" after about 14 days, use the Bing Places support form.
5. For the second listing (the "Ghazarian residance" one), follow task 2.

**Apple Business Connect why:** it feeds Apple Maps and Siri. It is not started.

**Apple steps:**

1. Go to businessconnect.apple.com and sign in with your Apple Account.
2. Add your business: name MK7 Media, phone, website, category Marketing agency (closest available).
3. Choose the option for a business without a storefront or that serves customers at their location, if offered. Do not enter a street address.
4. Verify by the method Apple offers (usually a phone call to +961 79 018 107).
5. Add the logo and the short description.

**Time:** about 15 minutes each.

## 8. Directory listings (exact NAP)

**Why:** Consistent listings prove we exist, and AI assistants and Google use them to confirm our details. Free listings only. Skip any that need a card, a phone code that you cannot receive, or that require a fake street address.

**How to use:** copy the NAP block above on every one. Add the logo, the 50-word description, categories (marketing agency, advertising, internet marketing), languages, founded 2023, and links to the site and Instagram.

| Directory | Status | Where | Notes |
|---|---|---|---|
| Clutch | DONE (public, 0 reviews) | clutch.co/profile/mk7-media | Reviews are the ranking lever here. Ask the clients you are asking for Google reviews |
| The Manifest | DONE (page exists, sister site of Clutch) | themanifest.com/company/mk7-media | Check the details match the NAP |
| GoodFirms | DONE (public, 0 reviews) | goodfirms.co/company/mk7-media | Check the details match |
| DesignRush | DONE (public, 0 reviews) | designrush.com/agency/profile/mk7-media | Clients listed: Wear Drop, Reina, Feels Good Club (you approved these). Check the details match |
| Sortlist | DONE (live, but location wrong) | app.sortlist.com/mk7-media | Fix location, see task 3 |
| TechBehemoths | SUBMITTED 2026-12-18, review pending | techbehemoths.com | Review under 24 hours. Once approved, check the details match |
| Bing Places | PENDING publish | bingplaces.com | See task 7 |
| Apple Business Connect | NOT STARTED | businessconnect.apple.com | See task 7 |
| LinkedIn | NOT STARTED | linkedin.com | See task 5 |
| Yellow Pages Lebanon | TO DO | yellowpages.com.lb | Use the free listing. Category: marketing or advertising agencies |
| Kompass | TO DO | kompass.com | Free basic listing. Business directory with country filters |
| Cylex | TO DO | Search for the Cylex site for Lebanon | Free listing. If Lebanon is not available, skip |
| Hotfrog | TO DO | hotfrog.com (pick the Lebanon or nearest regional site) | Free listing |
| Brownbook | TO DO | brownbook.net | Free listing, add the city Beirut |
| Crunchbase | TO DO | crunchbase.com | Create an organization page: name, website, founded 2023, location Beirut, Lebanon, description. Add the LinkedIn URL when ready |
| F6S | TO DO | f6s.com | Company profile, same details |

Tips:

- Do 2 per week, not 10 in a day. It is easier to keep accurate.
- Keep a "Directories" tab in the KPI sheet with the URL of each live listing and the date you checked it.
- Do not pay for listings or "featured" upgrades unless you decide it is worth it.
- Re-check all of them every three months (name, phone and website must match exactly).

**Time:** 15 to 30 minutes each.

## 9. Provide real client results for case studies

**Why:** Case studies are the strongest proof of what we do, for people and for AI. The site's /work pages (MK Atelier, Silvaura, Nostalgia Fridge) exist, but we cannot publish numbers we have not been given. Claude will not invent results. The four portfolio sites are mkatelier.club, silvaura.org, linksbeirut.com and nostalgiafridge.com.

**What to collect for each client (even a short version works):**

1. Client name and business type, and written permission to publish (a WhatsApp message saying yes is enough, save the screenshot).
2. What they asked for and the starting situation.
3. What MK7 did (services, in plain words).
4. The time period.
5. Real numbers from the client's own dashboards, with the screenshot: for example Shopify orders, Meta Ads Manager results, GA4 sessions, enquiries. Only the numbers you can show. Ask the client before sharing sales or revenue.
6. A one or two line quote from the client (optional, only with their OK).
7. Photos or screenshots of the work.

**Steps:** send these seven questions to each client on WhatsApp, paste the answers into one document per client, and tell Claude. Claude then writes and publishes the case study page without adding anything you did not provide.

**Time:** 20 minutes per client.

## 10. "Built by MK7 Media" footer links on client sites

**Why:** A link from a client's website to ours is a natural, relevant backlink, and it shows real work.

**Rules:**

- Ask the client first. Only add it to sites MK7 built.
- Use a plain brand anchor like "Built by MK7 Media" or "Website by MK7 Media", linking to https://mk7media.com. Do not use keyword anchors like "SEO company Lebanon".
- One link in the footer (or credits), not many pages of repeated links.

**Message to the client (adapt):**

```
Hi [Name], would you be okay with a small "Built by MK7 Media" link in your website footer? It helps people find us, and it is easy to remove any time.
```

**Steps:**

1. Send the message.
2. When they agree, add it in the footer (Shopify: Online Store, Themes, Edit code or Customize, Footer; other sites: footer file).
3. Check the link opens https://mk7media.com.
4. Log the client and the date in the KPI sheet.

**Time:** 5 minutes per client.

## 11. Facebook, TikTok and YouTube details

**Why:** Consistent social profiles prove the brand is real, give AI assistants more places to confirm who we are, and give people a path to the website. Create the profile if it does not exist, or update it if it does. Use the same name and details everywhere.

**Facebook page**

- Page name: MK7 Media. Category: Marketing agency.
- About: 50-word description.
- Phone +961 79 018 107, email mary@mk7media.com, website https://mk7media.com.
- Location: Beirut, Lebanon (service area, no street address shown).
- Button: WhatsApp message (wa.me/96179018107) or Contact us.
- Username (handle): try @mk7media. Link Instagram @mk7_media.
- Pinned post: a short intro with the website link.

**TikTok bio (80 character limit):**

```
Marketing agency in Beirut. Meta ads, Shopify, WhatsApp, SEO.
```

Add the website link (link in bio may need a business account).

**YouTube channel description:**

```
MK7 Media is a digital marketing agency in Beirut, Lebanon. Meta and Google ads, Shopify stores, websites, WhatsApp automation, CRM and SEO for brands in Lebanon, the Gulf and beyond. We build around how the region buys: WhatsApp chats, Instagram DMs and cash on delivery.
Free strategy call: https://mk7media.com
Instagram: @mk7_media
Business email: mary@mk7media.com
Languages: English, Arabic, French
```

Set the channel country to Lebanon, add the business email, and add links to the website and Instagram.

**Time:** about 45 minutes total.

## 12. Backlink plan (ongoing, 1 hour per week)

**Why:** On-page work is largely done. Quality links and mentions from relevant sites are now the main lever. Aim for a small number of relevant links, not volume. A realistic goal is 8 to 12 relevant links or mentions in the first 90 days (directories counted separately). Never buy links or join link swaps.

| Tactic | Who to approach | How | Cadence |
|---|---|---|---|
| Lebanese business media and blogs | Lebanese business and tech media (for example Executive Magazine, L'Orient Today business pages, Beirut-focused blogs and startup newsletters). Check each one's contributor or submission rules first | Offer a useful expert comment or a short article, never a paid placement | 2 pitches per week |
| Podcasts and interviews | Lebanese and Arab entrepreneur, ecommerce and marketing podcasts, and diaspora business podcasts | Pitch a specific topic (for example selling with WhatsApp and cash on delivery). Ask for a link to mk7media.com in the show notes | 1 pitch per week |
| Partnerships | Shopify app makers, delivery and payment providers used in Lebanon, photographers, accountants, co-working spaces, business associations | Offer a useful resource swap (they list us on a partners or resources page, we list them) only where it is real and relevant | 1 per month |
| Guest posts | Marketing, ecommerce and small business blogs with real readers | One genuinely useful article per month, no keyword-stuffed anchors, one link to a relevant page | 1 per month |
| Resource pages | Sites that list marketing calculators or tools | Suggest /tools/roas-calculator, /tools/meta-ads-budget-calculator, /tools/website-cost-calculator | 2 per month |
| Expert quote platforms | Free tiers of journalist-and-expert matching services (for example Featured.com or Qwoted) | Answer relevant questions with real experience | Weekly check |
| University and community | Lebanese business schools, entrepreneur programs, incubators | Offer a free talk or workshop, ask for a mention | 1 per quarter |
| Client links | Our clients | "Built by MK7 Media" links (task 10) | As clients agree |

**PR angles that are specific to us:**

1. **The WhatsApp sales tracking app / guide.** "How to see which ad each WhatsApp buyer came from." This is the angle with the most evidence (the guide already ranks for long questions). Pitch it to business, ecommerce and tech outlets.
2. **How Lebanese buyers buy:** WhatsApp chats, Instagram DMs and cash on delivery. Share how we build around it. Only use numbers you can prove.
3. **Free marketing calculators** built for the region.
4. **Lebanese brands going to the Gulf and the diaspora** (the Gulf and diaspora articles in the content plan).
5. **Getting found by AI assistants** (GEO), as an explainer for local business owners.

**Pitch template (short):**

```
Subject: Idea for [Outlet]: how Lebanese shops track which ad brought each WhatsApp sale

Hi [Name],
I am MaryKate from MK7 Media, a digital marketing agency in Beirut. Many Lebanese businesses sell through WhatsApp and cash on delivery, and cannot tell which ad produced which sale. We wrote a practical guide on how to track it: https://mk7media.com/blog/track-whatsapp-sales-meta-ads
Would a short piece or an expert comment be useful for your readers? Happy to adapt it to your format.
Thanks,
MaryKate
mary@mk7media.com | +961 79 018 107
```

**Track every pitch** (date, outlet, contact, status, link when live) in the KPI sheet.

## 13. Google Business Profile checklist

The live profile is "Mk7 Media" (verified, service area Lebanon, location is hidden). Weekly posts are already scheduled by Claude through 9 Jan 2027, and Claude schedules the next batch around 9 Jan. Always skip "copy to other profile".

**One-time checklist**

- [ ] Business name matches the brand: "MK7 Media" (check capitalization shows exactly like that; a small change like this is allowed, do not add keywords to the name).
- [ ] Primary category: Marketing agency.
- [ ] Secondary categories: Advertising agency, Internet marketing service (these were submitted on 2026-12-02 and showed pending, confirm they are live).
- [ ] Service area: Beirut, Mount Lebanon, Lebanon. No public street address (hide address).
- [ ] Phone +961 79 018 107, website https://mk7media.com.
- [ ] WhatsApp chat link: wa.me/96179018107.
- [ ] Instagram link: https://www.instagram.com/mk7_media/.
- [ ] Description: the existing good description stays. Make sure it says Beirut, Lebanon and lists the main services. Not the 50-word text in full if the existing one is better.
- [ ] Services list: add each as its own service with a one-sentence description (no prices): Meta ads, Google Ads, SEO, Shopify stores, website design, WhatsApp automation, CRM, email and SMS marketing, social media marketing.
- [ ] Opening hours: set the hours you really answer calls and WhatsApp. If you work by appointment, say so in the description instead of inventing hours.
- [ ] Languages: English, Arabic, French (where the profile allows attributes).
- [ ] Opening date: 2023.
- [ ] Photos: logo, cover image, branded service images, screenshots of dashboards or work only with client permission.
- [ ] Add UTM tags to the website link: `https://mk7media.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp` so GA4 can separate profile visits.
- [ ] Reviews: share the review link (task 4).
- [ ] If the Questions and answers feature is available on your profile, post and answer 5 to 8 real common questions (who do you work with, do you work in Arabic, do you work outside Beirut, how do I book a free strategy call). Answers are short and factual.
- [ ] Do not edit the second profile ("Ghazarian residance") by mistake. Handle it in task 2.

**Monthly checklist (20 minutes)**

- [ ] Add 3 to 5 new photos (no stock images).
- [ ] Check the weekly posts went out. Reply to all new reviews.
- [ ] Check "suggested edits" and reject any wrong ones.
- [ ] Check the services list is current.
- [ ] Record Performance numbers in the KPI sheet (see KPIS.md).
- [ ] Make sure posts for the next month are scheduled (Claude does this around 9 Jan, 6 Feb, 6 Mar).
