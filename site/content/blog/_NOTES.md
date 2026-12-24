# Blog fact check notes

Claims the owner should double check before publishing. All example numbers in the posts are labeled as examples and are not client results.

## meta-ads-lebanon-guide
- "Ad costs are usually lower than in the Gulf or the US." Matches general experience, but confirm against your own account data before publishing.
- Advantage+ naming: Meta renamed and merged Advantage+ shopping campaigns into Advantage+ sales campaigns in 2025. The post refers to "Advantage+ options" generally. Check current Ads Manager wording.
- "Adding a hashed phone number usually helps Event Match Quality a lot in Lebanon." Reasonable, but it is our experience, not a published Meta stat.
- Cash on delivery being very common locally: widely true, keep as is unless you disagree.

## track-whatsapp-sales-meta-ads
- The click ID (ctwa_clid) arrives in the referral object of the first inbound message on the WhatsApp Business Platform (Cloud API). Confirm this is still how it works and that your provider/GHL setup exposes it.
- Conversions API for business messaging: events tied to the WhatsApp Business Account's dataset. Confirm current setup steps in Meta docs (field names like action_source "business_messaging" and messaging_channel "whatsapp" are intentionally not in the post).
- Statement that the free WhatsApp Business app does not expose ad referral data to your systems. Check whether Meta has added any purchase or event reporting inside the Business app recently.
- "A number used on the platform generally cannot also be used in the regular phone app in the same way." Meta has rolled out coexistence (using the Business app and the platform on one number) in some markets. Verify current availability for Lebanon/Gulf numbers and soften or update the line if needed.
- "Upload sales by phone number ... through the Conversions API." Meta retired the old Offline Conversions API in 2025 in favor of the Conversions API. Confirm wording matches the current method.

## choosing-marketing-agency-beirut
- "A three month minimum is common and reasonable." Opinion; make sure it matches MK7's own contract terms.
- Example proposals are hypothetical. Make sure MK7's real pricing does not contradict the framing.

## shopify-store-lebanon
- Card payment options for Lebanese businesses on Shopify: the post deliberately does not name any gateway. Verify which providers work for Lebanese registered businesses if you want to add specifics. Shopify Payments is generally not available in Lebanon, but the post does not state this.
- Shopify supports cash on delivery as a manual payment method: true as of 2025, confirm.
- "Facebook and Instagram sales channel app sets up pixel and Conversions API." True for Shopify's Meta app as of 2025; confirm the app name.
- Shopify reports a purchase when a COD order is placed (even if later refused). Accurate for standard pixel and Meta app behavior; confirm.
- Address/postcode handling for Lebanon at checkout: test on a live store.

## meta-ads-for-beginners
- Six campaign objectives (Awareness, Traffic, Engagement, Leads, App promotion, Sales): current as of 2025.
- "Around 50 optimization events in a week to exit learning": Meta's long standing guidance; confirm it has not changed.
- Deduplication requires matching event name and event ID between pixel and server: correct as of 2025.
- "Advantage+ placements" name: confirm current label.

## google-ads-basics
- Match type definitions (exact, phrase, broad) reflect Google's current meaning based matching.
- Performance Max channel list (Search, YouTube, Display, Gmail, Maps, Discover). Google has been rebranding Discover as Demand Gen inventory; consider checking the current list.
- "In smaller markets like Lebanon, search volumes for some terms can be low, and many searches are in a mix of English, Arabic and French, or Arabic written in Latin letters." Widely true, but worth a quick Keyword Planner check.
- Example CPC of about $2 for AC repair in Dubai is invented; confirm it is not wildly off before publishing, or keep the "illustrative" framing.

## how-to-build-an-offer
- "Before and after results (where that is allowed for your industry)." Meta restricts before and after imagery in some categories (health, weight loss, cosmetic). Keep the caveat.
- "Many people pick the middle option" is a common pricing observation, not a cited study. Keep the soft wording.

## how-to-promote-your-business-online
- WhatsApp Business app features (catalog, greeting message, quick replies): true as of 2025.
- Google Business Profile accepting a WhatsApp link: GBP supports chat/messaging links in some forms; confirm what the profile allows in Lebanon.
- Example of $2 per WhatsApp conversation and 20 percent order rate is invented and labeled; sanity check it against your own accounts so it does not overpromise.

## when-to-automate-your-business
- WhatsApp rule: business initiated messages outside the customer service window (24 hours) need approved templates. Correct as of 2025; the post phrases it generally.
- Tool names (Zapier, Make, n8n) are mentioned as examples only.
- Dental clinic numbers are invented and labeled.

## website-that-converts
- PageSpeed Insights and WebP recommendations: stable.
- Heatmap tools mentioned generically (Microsoft Clarity is a free option if you want to name one).
- "Logos of clients or partners (with permission)": keep the caveat.

## General
- All posts are dated 2026-11-13 as requested.
- Internal links used only the allowed /services/* paths and /contact. The Meta Lebanon guide mentions the WhatsApp tracking post by name without linking, since /blog paths were not on the allowed list. Add a link once blog URLs are final if you want it.

## how-much-does-seo-cost-in-lebanon
- No prices or market price ranges are given, on purpose. If you want to add MK7 pricing or "typical" ranges, add them yourself so they match your real quotes.
- "Google itself warns against anyone who guarantees rankings." Based on Google Search Central's "Do you need an SEO?" guidance ("no one can guarantee a #1 ranking on Google"). Confirm the page still says this.
- Bulk/cheap link packages "are what Google's spam policies are designed to catch": Google's spam policies list link schemes and buying links. Accurate as of 2025.
- Timelines (weeks for technical/GBP, a few months for content, six months+ for competitive terms) are general guidance, not promises. Make sure they match what you tell clients on calls (they match the /services/seo FAQ wording).
- "Google's AI Overviews appear at the top of many search results" (hedged "at the time of writing"). Confirm AI Overviews are shown in Lebanon and for the languages your clients search in.
- "Some searches now end without a click": widely reported, no stat given.
- Example locations (Mar Mikhael restaurant, Jounieh dentist) are illustrations, not clients.

## how-to-choose-a-meta-ads-agency-in-lebanon
- "Meta counts the purchase when the order is placed" for cash on delivery: true for standard pixel/Shopify Meta app behavior; same note as the Shopify post.
- "Meta Business portfolio (what used to be called Business Manager)": Meta renamed Business Manager to Business portfolio in 2023/24. Confirm current label.
- "Meta has been removing many detailed targeting options and pushing broader, automated audiences" (hedged "at the time of writing"). Meta removed several detailed targeting options in 2022 and again in 2025, and Advantage+ audience is the default. Confirm wording still fits.
- Deduplication via matching event name + event ID: correct as of 2025.
- Recommendation that clients pay Meta directly with their own card: make sure this matches how MK7 actually bills ad spend.
- "A short minimum term is reasonable": opinion, no length stated. Check it fits MK7 contract terms.
- Describes /tools/meta-ads-budget-calculator as turning target results per month into a monthly and daily budget (matches the tool page). The break-even cost per sale is left to the reader.
- FAQ answer "You should see real data in the first week" mirrors the /services/paid-ads FAQ.

## google-business-profile-lebanon
- Verification methods listed (phone/text, email, recorded video, live video call, postcard) are hedged "at the time of writing" and "Google decides which options to offer". Google changes these often; confirm before relying on the list.
- Video verification tips (one continuous clip: surroundings, signage, interior, proof of management) reflect Google's current on-screen guidance as of 2025. Hedged with "requirements change".
- "Postcards can be slow or unreliable in Lebanon" is an observation, not a sourced fact. Remove if it does not match your experience.
- Service area business rule (hide the address if customers do not visit you) is from Google's guidelines for representing your business. Accurate as of 2025.
- Keyword stuffed business names breaking guidelines and risking suspension: per Google's guidelines. Accurate as of 2025.
- Review policy (no incentives, no fake reviews, no review gating/selective solicitation): per Google's prohibited and restricted content policy for reviews. Accurate as of 2025.
- Request access process for a profile someone else owns: described generally, no waiting times given on purpose.
- Did not state category limits (Google allows one primary plus several additional) or whether posts expire, since both have changed over time.
- "Sharing a short review link from the dashboard": GBP provides a "Ask for reviews" link. Confirm the label.
- AI section avoids claiming how AI Overviews/Maps AI pick businesses ("not fully public").
- Example searches (dentist Jounieh, florist in Achrafieh, sushi Beirut) are illustrations, not clients.

## whatsapp-marketing-lebanon
- "WhatsApp is where buying happens in Lebanon" is hedged as a general pattern, no stat given.
- Business app features (profile, catalog, quick replies, greeting/away messages, labels, broadcast lists): true as of 2025.
- Business app broadcasts only reach contacts who saved your number: long standing WhatsApp behavior; confirm still true. Broadcast list size limit (256) deliberately not stated.
- Platform pricing "by category (marketing, utility, authentication) and customer's country": Meta moved to per message pricing on 1 July 2025. Hedged "at the time of writing".
- 24 hour customer service window and approved templates outside it: correct as of 2025.
- Free messaging window for conversations started from click to WhatsApp ads: Meta has offered a 72 hour free entry point window; the post does not give the number and says "check the current terms".
- Using the app and the Platform on the same number ("coexistence"): Meta rolled this out in 2025; the post only says Meta "has been adding ways" and to ask the provider.
- Opt in requirement: per WhatsApp Business Messaging Policy. Meta also caps marketing messages per user across businesses (frequency capping) and has messaging limits by number quality: stated generally.
- Quality rating, restrictions and bans from blocks/reports: accurate as of 2025.
- MK7 platform description ("runs through Meta's official WhatsApp platform as an app Meta has approved", reports sales back to pixel, team can keep chatting) mirrors /services/whatsapp-automation copy.
- Links to /blog/meta-ads-lebanon-guide in addition to the requested links.

## hiring-a-marketing-agency-dubai
- No prices or ranges on purpose. The remote vs Dubai cost structure point is stated without numbers.
- States MK7 has no UAE office or trade licence and lists when MK7 is not the right fit (on the ground shoots, licence or tender requirements, PR/outdoor/TV).
- "Some sectors in the UAE, such as real estate, health and finance, have advertising rules": general, no specific regulator or rule named.
- Server side tracking names (Meta Conversions API, TikTok Events API, Snapchat Conversions API): current as of 2025.

## shopify-store-uae-guide
- Shopify Payments availability in the UAE deliberately not stated; the post says to check Shopify's current list. Confirm if you want to be specific.
- Tabby and Tamara Shopify integrations: both offered Shopify apps as of 2025; approval, fees and terms left to the providers.
- VAT: only "ask an accountant" guidance, no thresholds or rates stated, on purpose.
- Courier apps: no courier names given on purpose.
- Shopify app names ("Facebook and Instagram", "TikTok", "Snapchat", "Google and YouTube"): confirm current app names in the Shopify App Store.

## seo-agencies-lebanon (2026-12-24)
Reviews and ratings checked on Clutch Dec 2026. Founding years skipped where sources conflict.
- Adchievers: https://adchievers.me (Based in Beirut and Dubai, no street address; SEO + GEO; no reviews found; DesignRush https://www.designrush.com/agency/profile/adchievers)
- Blu Edge: https://www.bluedge.me ; https://clutch.co/profile/blu-edge-marketing-agency (4.7, 19 reviews)
- Hovi Digital Lab: https://thehovi.com ; https://clutch.co/profile/hovi-digital-lab (4.9, 9; AI search visibility is from Clutch description, not site)
- L'Atelier Growth: https://lateliergrowth.com ; https://www.designrush.com/agency/profile/l-atelier-growth (Byblos; founded 2025 per DesignRush; no reviews shown)
- Microbits: https://microbits.co ; https://clutch.co/profile/microbits (4.9, 21)
- Nascode: https://www.nascode.com ; https://clutch.co/profile/nascode (5.0, 3). Site only lists SEO as an area of expertise.
- RD Digital Agency: https://rabihdib.com ; https://www.designrush.com/agency/profile/rd-digital-agency-by-rabih-dib (no reviews found)
- Dropped: Maps of Arabia (own site shows Dubai only, Amman HQ on Clutch), Wiz Consults (no Lebanon address on own site), Prestige Digital Services (SEO and Sin El Fil not confirmed).
- Lists: https://clutch.co/lb/seo-firms ; https://www.designrush.com/agency/search-engine-optimization/lb
- Confirm /seo-agency-lebanon, /geo-services-lebanon, /blog/how-much-does-seo-cost-in-lebanon and /blog/how-to-get-recommended-by-chatgpt exist.

## web-design-companies-lebanon (2026-12-24)
- Active Web: https://activeweb.me/ (Lebanon + Dubai, 25+ years claim, services); https://www.designrush.com/agency/profile/active-web-web-design-lebanon (Beirut address, services). No rating shown, "Not found". Founding year not stated in post (DesignRush says 2004, site gives none).
- Blu Edge: https://www.bluedge.me/ (HQ Hazmieh, Riyadh/Doha/Florida, web dev); https://clutch.co/profile/blu-edge-marketing-agency (4.7, 19 reviews).
- Microbits: https://clutch.co/profile/microbits (Hazmieh HQ, offices Dubai/Saudi/UK, 4.9, 21 reviews, services). Own site microbits.agency returned 403/login to the fetcher, so claims rest on Clutch only.
- MK7 Media: facts supplied by MaryKate only.
- Nascode: https://www.nascode.com/ (Sin El Fil + Adlieh, 2015, Shopify Partner, web/e-commerce); https://clutch.co/profile/nascode (5.0, 3 reviews).
- Prestige Digital Services: https://prestigedigitalservices.com/ (Horch Tabet address, 2019, WordPress, languages); https://clutch.co/profile/prestige-digital-services (not yet reviewed).
- Thirteencube: https://thirteencube.com/ ("Web Design and Development in Lebanon, Dubai, UAE, KSA..."); https://clutch.co/profile/thirteencube (HQ Sin El Fil, not yet reviewed). Site shows no street address.
- Your Chameleon: https://www.yourchameleon.com/ (Beirut, UX/UI, software, AI); https://clutch.co/profile/your-chameleon (Beirut, 5.0, 10 reviews, web dev/design). Clutch founding year is inconsistent (2025/2026), so omitted.
- Dropped: MakeIdea and The Tomorrow Agency (own site not found; domains guessed were parked/for sale), Endspace Mena (own site not confirmed; Clutch only), Unkoated (branding only, no Lebanon office/web service on site), Cloud Systems (site not found), Dotlogics (offices NY/Dubai/Lahore, not Lebanon), Web Synergy (domain parked), Polar Stork (no Lebanon location on site), Programi Tech (Oman/Lebanon, no address), Bold Studio (403).
- Title says 8 (MK7 + 7), not 9.

## meta-ads-agencies-lebanon (2026-12-24)
Facts from each agency's own site, checked Dec 2026. Clutch and DesignRush pages could not be opened (blocked), so all review cells are "Not found". Earlier notes show Nascode 5.0 (3) and Microbits 4.9 (21) on Clutch; add back if re-verified.
- Adchievers: https://adchievers.me ; https://adchievers.me/contact (teams in Beirut and Dubai, no street address; Meta ads, only paid ads, 270+ brands, clients own ad accounts)
- Adperical: https://adperical.com/services ; https://adperical.com/about (offices Beirut and Irvine; Meta Ads Management with CAPI; media at cost)
- Brighten Ads: https://www.brightenads.com ; https://brightenads.com/services (founded 2015, Beirut office Sin El Fil; Meta, TikTok, Snapchat, Google ads)
- Creators Specialist: https://creatorsspecialist.com (since 2018, Jbeil; Meta Business Partner and Google Partner claim from own site)
- Nascode: https://www.nascode.com ; https://www.nascode.com/contact (Beirut HQ Sin El Fil, since 2015; performance marketing on Google, Meta, TikTok, Snapchat, YouTube)
- RD Digital Agency: https://www.rabihdib.com (Beirut, since 2011, 50+ brands; paid ads Google, Meta, TikTok)
- Social Hive: https://socialhive.agency ; https://socialhive.agency/services (Naameh, since 2023, 350+ brands; Meta ads service)
- Dropped: Hovi (hovi.digital suspended; not rechecked at thehovi.com), Microbits (own site shows paid ads and TikTok but Meta/Facebook ads not named; Hazmieh office confirmed), Setsail Marketing (no own site or Lebanon address found).
- Confirm /blog/how-to-choose-a-meta-ads-agency-in-lebanon, /meta-ads-agency-lebanon and /blog/track-whatsapp-sales-meta-ads exist.

## social-media-marketing-agencies-lebanon (2026-12-24)
Facts from each agency's own site, checked Dec 2026. Ratings from Clutch list https://clutch.co/lb/agencies/social-media-marketing (Dec 2026). Title says 8 (MK7 + 7).
- Brighten Ads: https://www.brightenads.com/services (Dubai, Riyadh, Beirut, Erbil; "Over 10 Years"; content, ads, FMCG/F&B/beauty/retail). No Beirut street address on page; earlier notes say Sin El Fil, omitted. Languages omitted (page says Arabic and English, earlier notes say also French). Rating Not found.
- Creators Specialist: https://creatorsspecialist.com (Jbeil, since 2018, social media mgmt, Arabic/French/English mention). Rating Not found.
- intouch: https://www.intouchmena.com (HQ Mtayleb, offices Qatar/UAE/KSA, "20 years", social mgmt, content creation); Clutch https://clutch.co/profile/intouch-0 (4.8, 2 reviews, Mtayleb). Assumed same company by matching address.
- Microbits: https://microbits.co (Hazmieh HQ, social media mgmt; own site client counts conflict so none used; offices from FAQ conflict 4 vs 5, listed Beirut/Dubai/Saudi/UK); Clutch https://clutch.co/profile/microbits (4.9, 21).
- MK7 Media: facts supplied by MaryKate only.
- Nascode: https://www.nascode.com (Sin El Fil + Adlieh, 2015, partner claims, social media mgmt listed as skill); Clutch https://clutch.co/profile/nascode (5.0, 3).
- RD Digital Agency: https://www.rabihdib.com (founded Beirut 2011, Beirut+Dubai team, 50+ brands, short-form content). Rating Not found.
- Social Hive: https://socialhive.agency/services (Naameh, 2023 per earlier notes, plan/shoot/edit/publish). Rating Not found.
- Dropped: Blu Edge (own site does not list social media management), Hovi (no social media management on own site), Ethos Interactive (Mkalles office only on Clutch; own site not verified), Sociallyin/Iron Roots/others ("Serves Lebanon", no office).
- Confirm /social-media-marketing-lebanon, /blog/instagram-ads-lebanon, /blog/social-media-management-packages-lebanon exist (last two files exist; page route not checked).

## shopify-developers-lebanon (2026-12-24)
Checked Dec 2026. Title says 8 (7 others + MK7).
- ACONVERTS: https://www.shopify.com/partners/directory/partner/alex-chidiac (Beirut, partner since 2023, "5.0 rated by our clients", no review count shown; a search summary said 35 reviews, NOT confirmed so not used)
- AphCom: https://www.shopify.com/partners/directory/partner/aphcom (Beirut, partner since 2024, no rating shown)
- Emagine: https://clutch.co/profile/emagine-2 (Lebanon, Shopify Partner, founded 2016, 2-9 staff, not yet reviewed)
- Endspace Mena: https://clutch.co/profile/endspace-mena ; list https://clutch.co/lb/developers/shopify (Zouk Mosbeh, 50% Shopify / 50% Magento, not yet reviewed)
- Hellotree: https://clutch.co/profile/hellotree (Jounieh + Doha, 5.0 from 10 reviews, Shopify 30% of ecommerce focus)
- Nascode: https://nascode.com (Sin El Fil + Adlieh, "Shopify Partner" in site markup only, no badge); Clutch 5.0 (3) from earlier research, not rechecked
- Rarï: https://www.shopify.com/partners/directory/partner/yn-agency (Beirut, partner since 2023, team 1-10, no rating shown)
- Dropped: LUMINA (Clutch entity is UAE, no Lebanon office stated), Anzimaty (Shopify directory page now 404), Weezli/TEDMOB/Bitwize/Webspot (Shopify not clear or not confirmed), Origin (Clutch profile is Watford, England), Amana Commerce (site 403), RD Digital (not rechecked)

## web-design-companies-dubai (2026-12-24)
- Branex: https://www.branex.ae (JLT office, services); Clutch listing https://clutch.co/ae/web-designers (4.8, 22)
- Designocracy: https://clutch.co/profile/designocracy (Dover HQ + Dubai office, services, 10-49 team; 5.0, 30). Own site redirects to another domain, not verified there.
- Digital Gravity: https://www.digitalgravity.ae (Sheikh Zayed Rd office, founded 2014, services); Clutch listing (4.9, 14)
- Dot IT: https://dotit.ae (Dubai Silicon Oasis, services); Clutch listing (4.7, 24)
- Emirates Graphic: https://emiratesgraphic.com (JLT office, services); Clutch listing (4.9, 32)
- Norrspark: https://norrspark.io/ (Sobha Ivory 1, services); Clutch listing (4.9, 7)
- Tequila Branding & Web Design: https://tequila.ae (Business Bay, founded 2021, services); Clutch listing (5.0, 9)
- Clutch ratings all from https://clutch.co/ae/web-designers
- Dropped: Blue Beetle (site says remote, no office), Matrix Bricks (no Dubai address found), ExpandX (site shows no web services)

## shopify-developers-uae (2026-12-24)
- Clicko Digital: https://www.shopify.com/partners/directory/partner/clickodigital (Dubai, since 2014, Select Partner; no rating shown)
- Creative971: https://www.shopify.com/partners/directory/partner/creative971 (Dubai, since 2016, Plus/Premier; no rating shown)
- i.o agency: https://www.shopify.com/partners/directory/partner/the-i-o-agency-plus (Dubai, since 2025; no rating shown)
- LUMINA: https://www.shopify.com/partners/directory/partner/lumina_commerce ; Clutch rating 5.0 (28) from https://clutch.co/ae/developers/shopify/dubai
- M A Q Computer Services: https://www.shopify.com/partners/directory/partner/m-a-q-computer-services-llc (Business Bay; no rating on Shopify page)
- Right Media: https://www.shopify.com/partners/directory/partner/right-media-advertising (primary location Sharjah, text says Dubai; a search snippet said 5.0 from 16 reviews but not seen on page, so "Not found")
- Team Rhino Marketing: https://www.shopify.com/partners/directory/partner/team-rhino-marketing-consultants-fze (Dubai, since 2022; no rating shown)
- MK7 Media: facts supplied by MaryKate; no UAE office stated in article.
- Skipped: Designocracy (no Shopify partner entry), ExpandX (Dubai office unconfirmed), Web Souq and Techify (directory pages 404), epixels (page shows Frenco.ae).

## meta-ads-agencies-dubai (2026-12-24)
- Adchievers: https://adchievers.me (Beirut and Dubai teams, 270+ brands, Meta partner, Meta/Google/TikTok/LinkedIn/X/Snapchat). Own site fetched via curl; reviews Not found.
- Brighten Ads: https://brightenads.com (Dubai, Beirut links), https://www.sortlist.com/agency/brighten-ads and https://www.designrush.com/agency/profile/brighten-ads (founded 2015, offices Dubai/Riyadh/Beirut/Erbil, Meta/TikTok/Snapchat/Google). Own site did not name founding year or Meta ads; those come from directory profiles and the Lebanon post. No reviews found.
- Encore Media: https://encoremedia.hr (Dubai office IFZA Business Park, 100+ clients), https://clutch.co/profile/encore-media (5.0, 23 reviews, founded 2012).
- Legend1st Marketing: https://www.legend1st.com (Silver Tower Business Bay, since 2015, 1,000+ clients, AED 2,400/mo packages), Clutch list https://clutch.co/ae/agencies/social-media-marketing/facebook (5.0, 15 reviews). Own Google 5.0 (450+) claim not used in table.
- Matrix Bricks: https://www.matrixbricks.com (Facebook Ads, Instagram Ads, 14+ years; site shows only Colorado address), https://clutch.co/profile/matrix-bricks (Dubai office, HQ Mumbai, 4.8, 38 reviews).
- Si3 Digital Marketing Agency: https://clutch.co/profile/si3-digital-marketing-agency (HQ Dubai Opal Tower, Sharjah, founded 2009, 5.0, 22 reviews; Facebook/Instagram advertising). Own site https://www.si3.ae/ not fetched.
- Web Tonic: https://www.webtonic.io, https://www.webtonic.io/office/dubai (IFZA Business Park, Meta ads, Arabic/English), https://clutch.co/profile/web-tonic (5.0, 78 reviews, founded 2018).
- MK7: facts supplied by MaryKate.
- Considered, not used: ExpandX (Dubai office only on Clutch), Optivio Media (0 reviews).
