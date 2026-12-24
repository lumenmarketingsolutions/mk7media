---
title: "Cookie consent, UK GDPR and PECR: how to track ads without breaking the rules"
seoTitle: "UK Cookie Consent, GDPR and PECR for Ad Tracking"
description: "A plain guide for UK advertisers: consent for cookies, Google consent mode, Meta pixel and Conversions API, and marketing emails and texts. Not legal advice."
date: "2026-12-25"
category: "Marketing"
readMinutes: 6
---

If you run online ads in the UK, you rely on tracking. Pixels, tags and cookies tell you which ads bring enquiries and orders, and they let ad platforms find similar customers. But tracking sits inside UK privacy rules, and those rules affect how you set up your website, your ads and your emails.

This guide explains the basics in plain English. It is general information, not legal advice. Check the ICO guidance or speak to a lawyer for your situation.

A note on who is writing this: MK7 Media is a digital marketing agency based in Beirut, Lebanon. We work remotely with UK businesses and we do not have an office in the UK. We are one option among many, and we are marketers, not lawyers.

## Quick answer

- **PECR** requires consent before you store or read non-essential cookies and similar technologies on someone's device. Ad and analytics tracking usually counts as non-essential.
- **UK GDPR** governs how you handle personal data once you have it, including a lawful basis, transparency and people's rights.
- **The ICO** (Information Commissioner's Office) is the UK regulator and publishes guidance on both.
- **Consent has to be real.** A clear choice, no pre-ticked boxes, and rejecting should be as easy as accepting.
- **Your ad tools should respect the choice.** That includes Google tags and the Meta pixel.
- **Marketing emails and texts need consent**, with a limited soft opt-in for existing customers.

## Two sets of rules, not one

People often mix up PECR and UK GDPR, so it helps to separate them.

**PECR (Privacy and Electronic Communications Regulations)** covers cookies and similar technologies, plus electronic marketing such as emails, texts and calls. It is the reason you see cookie banners.

**UK GDPR** (with the Data Protection Act 2018) covers personal data in general. Once your tracking, forms or CRM collect information about an identifiable person, UK GDPR applies. You need a lawful basis for using it, you must be open about what you do, and people have rights such as access and deletion.

Often both apply to the same activity. For example, a tracking pixel needs consent under PECR, and the data it collects is then handled under UK GDPR.

## What counts as non-essential

Essential cookies are the ones strictly necessary to deliver what the user asked for, such as keeping items in a basket or remembering a login. These generally do not need consent.

Advertising cookies, remarketing tags, social media pixels and most analytics tracking are usually non-essential. That means they should not fire until the visitor has agreed. The ICO guidance on cookies explains where the line sits and how it treats analytics, so read it before you decide.

## What good consent looks like

A compliant banner usually has these features:

- Clear information about what each category of cookie does
- A real choice, with accept and reject options that are equally easy to find
- No pre-ticked boxes, and no assuming consent because someone kept scrolling
- A way to change the choice later
- Tags that actually stay switched off until consent is given

The last point is where many sites fail. A banner that says "reject" while the tags still fire is a common problem. Ask your developer or agency to test it, for example by checking in browser tools which requests fire before and after a choice.

## Google consent mode

Google consent mode is a way for your site to tell Google tags what the visitor has agreed to. The tags then adjust their behaviour. Where users consent, Google measures as normal. Where they do not, Google uses limited signals and modelling to estimate some of the conversions that would otherwise be missing.

Consent mode does not remove the need for a proper banner. It passes the visitor's choice along; it does not replace getting it. It is usually set up through a consent management platform and Google Tag Manager, and it needs testing after launch.

## Meta pixel and Conversions API

The Meta pixel runs in the browser and, like other advertising cookies, should respect the visitor's consent choice. The Conversions API sends events from your server to Meta. It can make measurement more reliable, but it does not switch consent off. If a person has not agreed to marketing tracking, you should not send their data to Meta through the server route either.

In practice, that means connecting your consent banner to both routes, sending only the data you actually need, and not sending sensitive information. Meta also has its own business tools terms that you accept when you use the pixel, so read them.

## Marketing emails and texts

For email and text marketing to individuals, PECR generally requires consent. That means people have agreed, clearly and knowingly, to receive marketing from you. Keep a record of when and how they agreed.

There is a limited exception often called the soft opt-in. In general terms, it can apply when you have collected someone's contact details during a sale or negotiation for a sale, you are marketing similar products or services of your own, and you gave them a clear chance to opt out at the time and in every message. It is narrower than people assume, and it is not a way to email anyone who ever visited your website. Check the ICO guidance on electronic marketing before relying on it.

Every marketing message should identify you and include an easy way to unsubscribe. Honour opt-outs promptly. Rules for business-to-business email differ in some details, so check the guidance for your case.

## A practical setup checklist

1. **Audit what runs on your site.** List every tag, pixel, plugin and embed.
2. **Put them in categories** and decide which are essential.
3. **Install a consent banner** that blocks non-essential tags until consent.
4. **Connect consent to Google and Meta**, including consent mode and the Conversions API.
5. **Update your privacy and cookie policies** so they match what you really do.
6. **Test after every change.** Websites and plugins change, and tracking can creep back in.
7. **Plan for lower numbers.** When people reject tracking, your reported conversions drop. Use platform modelling, form questions such as "how did you hear about us", and sales data to fill the gap.

## What this means for your results

Consent affects measurement. If a share of visitors decline, you will see fewer conversions in your ad platforms than actually happened. Good setups reduce that gap with modelling and first-party data, but they cannot remove it. Judge campaigns against real enquiries and sales in your own records, not only platform dashboards.

## Not legal advice

This article is a general overview and rules change. It is not legal advice. For decisions about your own site, check the ICO guidance or ask a lawyer who knows UK data protection.

## How MK7 fits

We set up tracking, consent-aware tags and ad campaigns for UK businesses, working remotely from Beirut. Our prices are published and the same in every country. See [our UK marketing agency page](/marketing-agency/uk), [Meta ads](/meta-ads-agency-uk), [Google Ads](/google-ads-agency-uk) and [website design](/website-design-uk). If you are choosing a partner, our guide on [how to choose a digital marketing agency in the UK](/blog/hiring-a-marketing-agency-uk) covers what to ask, including how they handle data.
