# Phase 5: conversion (visits → WhatsApp → paying clients)

Date: 20 December 2026

## Already live (shipped in Phase 2)
| Item | Status |
|---|---|
| Floating WhatsApp button on every page (EN/AR/FR) | ✅ Live. The pre-filled message names the page, e.g. *Hi MK7, I'm on your "SEO Company in Lebanon" page…* |
| GA4 on every page (G-8FMRK14CVZ) | ✅ Live, receiving data (first `whatsapp_click` seen in Realtime on 20 Dec) |
| Events | ✅ `whatsapp_click` (page, link location: float / footer / audit-website / audit-ads…), `call_click`, `email_click`, `form_submit`. Meta `Contact` on WhatsApp and phone clicks, Meta `Lead` on form submit |
| Key events + Google Ads import | ⏳ GA4 allows this once events have been processed (up to 24h). Scheduled for 21 Dec: star `whatsapp_click` and `form_submit` (and `call_click`) as key events, then import them into Google Ads 952-676-0305, which is already linked. No campaign or bidding changes. |

## New in this phase (draft, awaiting "publish")
| Item | What changed |
|---|---|
| **Lead form** | Last (optional) step now asks for **Instagram handle** and **monthly marketing budget** (Under $500 · $500–$1,500 · $1,500–$5,000 · Over $5,000 · Not sure yet). These are the lead's budget ranges, not MK7 prices. Both are added to the lead email you already get ("Instagram: @…", "Monthly budget: …"), with no server changes. The first step stays short (name and WhatsApp), so fewer people drop off. |
| **Free audit page** `/free-audit` | Lead magnet with two WhatsApp buttons: "Get a free website audit" and "Get a free ads audit". Each opens WhatsApp with a pre-filled message. It lists what each audit covers and has 4 FAQs (free, what you get, what we need, who does it). Linked in the footer and in the sitemap. Clicks are tracked as `whatsapp_click` with link_location `audit-website` / `audit-ads`. |

## Not done, by decision
- **Hero "from $300":** no prices on the site (your decision, 20 Dec).
- **Social proof (Google reviews, quotes, Instagram screenshots):** left out until you have real ones. You said no client review requests, so this needs reviews that come in naturally, or ones you request yourself.

## UTM links (paste these where they apply)
GA4 shows these under Traffic acquisition → Session source / medium / campaign.

| Where | Link |
|---|---|
| Instagram bio (@mk7_media, when it's back) | `https://mk7media.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio` |
| Instagram bio (other MK7 accounts) | `https://mk7media.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio_<account>` |
| Instagram story link sticker | `https://mk7media.com/free-audit?utm_source=instagram&utm_medium=social&utm_campaign=story` |
| Meta ads to the site | Set in Ads Manager → URL parameters: `utm_source=meta&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}` |
| Google Business Profile website button | `https://mk7media.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Directory profiles (Clutch, Sortlist, DesignRush…) | `https://mk7media.com/?utm_source=<directory>&utm_medium=referral&utm_campaign=directory` |
| Medium articles | `https://mk7media.com/<page>?utm_source=medium&utm_medium=referral&utm_campaign=articles` |

Google Ads uses auto-tagging (gclid), so it needs no UTMs.

## Funnel to watch (Phase 7 reports on it)
Visits by page and source (GA4) → `whatsapp_click` / `form_submit` by page → real conversations (WhatsApp, named by page in the first message) → paying clients (you tell me, or we log them in the CRM).
