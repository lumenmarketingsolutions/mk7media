import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes } from "@/lib/prices";

/* UK service pages (2026-12-24), English only, British spelling. Same template as the Gulf and Cyprus pages (components/site/dubai-service.tsx).
   Existing hand-built /meta-ads-agency-uk is kept and linked.
   Rules: MK7 has no office in the UK (say so), no client names or numbers, published USD prices from lib/prices.ts only.
   Facts used (same as the vetted /marketing-agency/uk hub): prices in pounds with 20% VAT included in consumer prices;
   UK GDPR and PECR (cookie consent before tracking, consent for marketing email and SMS); ASA and CAP code rules on ad claims;
   Shopify Payments is available in the UK; Klarna and Clearpay style pay later is common; Google dominates search;
   Beirut is two hours ahead of the UK all year because both change their clocks. */

export const UK_PAGES = [
  { href: "/marketing-agency/uk", name: "Marketing agency in the UK" },
  { href: "/meta-ads-agency-uk", name: "Meta ads agency for UK brands" },
  { href: "/website-design-uk", name: "Website design in the UK" },
  { href: "/seo-agency-uk", name: "SEO agency in the UK" },
  { href: "/google-ads-agency-uk", name: "Google Ads agency in the UK" },
  { href: "/social-media-marketing-uk", name: "Social media marketing in the UK" },
  { href: "/ecommerce-website-uk", name: "Ecommerce and Shopify stores in the UK" },
];

export const UK_BUSINESSES = [
  "Online shops and Shopify brands",
  "Fashion, beauty and wellness labels",
  "Home, garden and furniture brands",
  "Clinics, dentists and aesthetic practices",
  "Solicitors, accountants and consultancies",
  "Trades, builders and home services",
  "Estate and letting agents",
  "Restaurants, cafes and hospitality",
  "Gyms, salons and personal trainers",
  "Training providers and coaches",
];

export const UK_AREA: ServiceArea = {
  city: "London",
  country: "United Kingdom",
  hub: { href: "/marketing-agency/uk", name: "Marketing agency for the UK" },
  pages: UK_PAGES,
  businesses: UK_BUSINESSES,
  inPlace: "in the UK",
  langs: "English",
};

const REMOTE =
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We have no office in the UK and we say so plainly. We work remotely with businesses in London, Manchester, Birmingham, Leeds, Edinburgh and across the country, inside accounts you own, on video calls, by email and on WhatsApp. Beirut is two hours ahead of the UK all year, because both change their clocks, so our afternoons are your mornings and calls fit comfortably in your working day. Everything is written in British English.";

const OWN = {
  q: "Can an agency based in Lebanon work for a business in the UK?",
  a: "Yes. Websites, SEO, ads and social media all run online, so the team does not need to be in London or Manchester. Accounts stay in your name, we meet on video calls and reply by email or WhatsApp, and Beirut is two hours ahead of the UK all year, so calls land in your morning and early afternoon. We do not offer evening or overnight cover.",
};

const COMMON_LINKS = [
  { href: "/marketing-agency/uk", n: "Marketing agency for the UK", l: "Everything MK7 does for businesses in the UK." },
  { href: "/meta-ads-agency-uk", n: "Meta ads agency for UK brands", l: "Facebook and Instagram ads judged on sales, not clicks." },
  { href: "/blog/hiring-a-marketing-agency-uk", n: "How to choose a digital marketing agency in the UK", l: "What to check, including remote and overseas agencies." },
];

export const UK: Record<string, DubaiPage> = {
  "website-design-uk": {
    path: "/website-design-uk",
    title: "Website Design in the UK: Fast, Consent-Ready Sites",
    description:
      "Website design for UK businesses: fast, mobile-first sites with UK GDPR cookie consent, clear calls to action and honest remote pricing, by MK7 Media.",
    eyebrow: "Website design · UK",
    lede: "Websites for UK businesses that load quickly, earn trust in the first few seconds and turn a visit into a call, a booking or an enquiry, built remotely at the same published price whatever your postcode.",
    svcName: "Website design in the UK",
    svcType: "Website design and development",
    h: {
      h1: ["Website design", { t: "for UK businesses.", accent: true }],
      intro: ["A competitive market", "punishes slow, vague sites."],
      get: ["What your UK", { t: "website includes.", accent: true }],
      steps: ["How we build", { t: "your site.", accent: true }],
      pricing: ["How much does a website", "cost in the UK?"],
      faq: ["Website design in the UK,", { t: "answered.", accent: true }],
      closer: ["Let's build a site", { t: "that earns its keep.", accent: true }],
    },
    intro: [
      "In the UK, nearly every service has a dozen competitors one search away, and buyers compare them quickly. They look at how fast your site loads on a phone, whether the offer is clear, whether there are real reviews and whether the next step is obvious. A site that is slow, vague or cluttered loses that comparison before anyone has spoken to you.",
      "We build websites around one question: what should a visitor do next? Call, request a quote, book a slot or buy. Copy is plain and specific, written for British readers rather than recycled from a template. Every site includes a proper cookie banner and privacy page, so analytics and ad pixels fire only after consent, as UK GDPR and PECR expect.",
      REMOTE,
    ],
    get: [
      { n: "Clear, specific copy", l: "Headlines and pages that say what you do, who it is for and why to choose you, in British English and without hype." },
      { n: "Fast on a phone", l: "Lightweight pages that load quickly on mobile, because most visits start on a phone from Google or social media." },
      { n: "Enquiries and bookings", l: "Quote forms, booking links, click to call and WhatsApp buttons, wired so you can see which ones bring leads." },
      { n: "Google and AI search ready", l: "Titles, descriptions, headings, schema markup and a sitemap, connected to Search Console, so Google and AI assistants understand the site." },
      { n: "UK GDPR and PECR consent", l: "A consent banner and privacy page, with Analytics and pixels firing only after the visitor agrees." },
      { n: "Yours to keep", l: "Domain, hosting and every login in your name, with a short training so your team can edit text and photos." },
    ],
    bizIntro:
      "We build sites for online shops, clinics and dental practices, solicitors and accountants, trades and home services, estate and letting agents, hospitality and training providers.",
    pricing:
      "Our website packages are published, priced in US dollars and the same in every country we work in. Because our team is in Beirut and we carry no London office, you are not paying for city rent, and that is the honest reason our prices can be lower than many UK agencies. Choose the package that fits, or send us a message and we will recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in the UK and I'd like a website. Can you tell me which package fits?",
    faq: [
      { q: "How much does a website cost in the UK?", a: "Our packages are published above in US dollars and are the same in every country. The price depends on the number of pages and any booking or store features. Domain and hosting costs are paid by you directly, and your bank will convert the dollar amount to pounds." },
      { q: "Does my website need a cookie banner?", a: "Yes. UK GDPR and PECR mean you should get consent before analytics, ad pixels and similar tools run. We build the banner and privacy page in from the start. We are not lawyers, so have your own adviser check the privacy wording." },
      { q: "Will the site work with my ads?", a: "Yes. We install tracking for Meta and Google so calls, forms and sales are measured where visitors have consented, and landing pages are built to match the ad that sends people to them." },
      { q: "How long does it take to build a website?", a: "A business website usually takes two to four weeks once we have your content and photos. Larger sites take longer, and we give you a timeline before we start." },
      OWN,
      { q: "Can you redesign my existing site instead of starting again?", a: "Yes. We review what already ranks and converts, keep the URLs that matter and set up redirects, so you do not lose the search visibility you have built." },
    ],
    links: [
      { href: "/blog/uk-cookie-consent-for-ads", n: "Cookie consent, UK GDPR and PECR for ads", l: "How to track ads without breaking the rules." },
      { href: "/seo-agency-uk", n: "SEO agency in the UK", l: "Get the new site found on Google." },
      { href: "/ecommerce-website-uk", n: "Ecommerce and Shopify stores in the UK", l: "When you need to sell online, not just get enquiries." },
      ...COMMON_LINKS,
      { href: "/services/websites", n: "Websites", l: "How MK7 designs and builds websites." },
    ],
  },
  "seo-agency-uk": {
    path: "/seo-agency-uk",
    title: "SEO Agency in the UK: Google, Local & AI Search",
    description:
      "SEO for UK businesses: Google Business Profile, local and service pages, technical fixes and visibility in AI answers, with clear reporting, by MK7 Media.",
    eyebrow: "SEO · UK",
    lede: "SEO for UK businesses that want customers from Google without paying for every click, with honest timelines, plain reporting and a monthly fee that reflects a lean remote team.",
    svcName: "SEO in the UK",
    svcType: "Search engine optimisation",
    h: {
      h1: ["SEO agency", { t: "for UK businesses.", accent: true }],
      intro: ["Google decides", "who gets the call."],
      get: ["What SEO", { t: "work includes.", accent: true }],
      steps: ["How we grow", { t: "your search traffic.", accent: true }],
      pricing: ["How much does SEO", "cost in the UK?"],
      faq: ["SEO in the UK,", { t: "answered.", accent: true }],
      closer: ["Let's get you found", { t: "on Google.", accent: true }],
    },
    intro: [
      "Google dominates search in the UK, and the results page is crowded: paid ads, the map pack, comparison sites and national brands. Winning there takes more than keywords. It takes a fast site, pages that match what people actually search for, a well kept Google Business Profile and reviews that back up your claims.",
      "Our SEO work starts with an audit and a realistic target, then covers Google Business Profile and local pages, service pages written for real search terms, technical fixes, and guides that answer the questions buyers ask before they choose. We also make your business easy for AI assistants like ChatGPT and Gemini to describe correctly. We do not promise a ranking, because nobody can, and we say so before you start.",
      REMOTE,
    ],
    get: [
      { n: "Audit and plan", l: "A review of your site, competitors and search demand, with a short list of what to fix first and what to expect." },
      { n: "Google Business Profile and local pages", l: "Categories, services, photos and posts set up properly, plus pages for the towns and cities you serve." },
      { n: "Technical SEO", l: "Speed, mobile layout, indexing, redirects, sitemaps and schema checked and fixed, with Search Console in your name." },
      { n: "Service and guide pages", l: "Content written in British English around the searches that bring buyers, not filler to hit a word count." },
      { n: "AI search visibility", l: "Clear facts, FAQs and structured data that help AI assistants and Google's AI answers describe your business correctly." },
      { n: "Monthly report", l: "Rankings, visits, calls and enquiries from search, in plain words, with what we do next." },
    ],
    bizIntro:
      "SEO pays off most for businesses people search for by service or town: solicitors and accountants, clinics and dentists, trades and home services, estate agents, and online shops with a real catalogue.",
    pricing:
      "Our SEO pricing is published and the same in every country: a one-time setup and then a monthly fee, in US dollars. UK agencies often charge more because of city overheads, and ours are lower because our team is in Beirut. SEO builds over months, so we agree what to expect before you start.",
    plans: seoPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in the UK and I'd like help with SEO.",
    faq: [
      { q: "How long does SEO take in the UK?", a: "Profile and technical fixes can show effects within weeks. Ranking new pages usually takes three to six months, and longer in crowded sectors. We never guarantee a position on Google." },
      { q: "Can a small business compete with big UK brands?", a: "Often yes, by being specific. Local pages, a strong Google Business Profile and pages for narrow services can win searches that national sites ignore. We pick the battles you can win." },
      { q: "Do you help with Google reviews?", a: "We set up a simple way to ask happy customers for reviews and reply to them properly. We never buy or fake reviews, which breaks Google's rules and can get your profile suspended." },
      { q: "Do you write content in British English?", a: "Yes. Spelling, phrasing and examples are written for UK readers, and we check pages for claims that need care under advertising rules." },
      OWN,
      { q: "Is SEO better value than ads?", a: "They do different jobs. Ads bring customers quickly while you pay for them, SEO builds slowly and keeps working. Many businesses run both, and we help you split the budget sensibly." },
    ],
    links: [
      { href: "/website-design-uk", n: "Website design in the UK", l: "A fast site is the base for SEO." },
      { href: "/google-ads-agency-uk", n: "Google Ads agency in the UK", l: "Paid search while SEO builds." },
      ...COMMON_LINKS,
      { href: "/services/seo", n: "SEO services", l: "How MK7 approaches SEO and AI search." },
    ],
  },
  "google-ads-agency-uk": {
    path: "/google-ads-agency-uk",
    title: "Google Ads Agency in the UK: Search, Shopping & YouTube",
    description:
      "Google Ads for UK businesses: search, Shopping and YouTube campaigns tracked to calls, leads and sales with UK consent rules, managed remotely by MK7 Media.",
    eyebrow: "Google Ads · UK",
    lede: "Google Ads for UK businesses, run on return rather than clicks: every pound of budget tied to calls, leads or sales, with tracking that follows UK consent rules.",
    svcName: "Google Ads management in the UK",
    svcType: "Search engine marketing",
    h: {
      h1: ["Google Ads agency", { t: "for UK businesses.", accent: true }],
      intro: ["Clicks are cheap to buy.", "Customers are not."],
      get: ["What Google Ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your campaigns.", accent: true }],
      pricing: ["How much do Google Ads", "cost in the UK?"],
      faq: ["Google Ads in the UK,", { t: "answered.", accent: true }],
      closer: ["Let's make every pound", { t: "work harder.", accent: true }],
    },
    intro: [
      "Google is where UK buyers go when they are ready to act, which is why competition for the best searches is fierce and clicks can be expensive. In that market, a campaign is only as good as the numbers behind it: cost per lead, cost per sale and return on ad spend. Anything softer is a way of spending money without learning anything.",
      "We build campaigns around searches with buying intent, add negative keywords from day one to block waste, and connect conversion tracking so Google learns from real enquiries and orders. Ad copy follows the ASA and CAP code, which means no claims you cannot back up. Tracking uses consent mode, so measurement respects UK GDPR and PECR. We report in your numbers, and we tell you when a keyword is not worth the money.",
      REMOTE,
    ],
    get: [
      { n: "Search campaigns", l: "Keywords chosen for buying intent, tight match types and negative keywords that block wasted clicks." },
      { n: "Shopping and Performance Max", l: "Product feed campaigns for online shops, set up only when your feed and margins support them." },
      { n: "Ads that follow the rules", l: "Copy written to the ASA and CAP code, with claims you can evidence and no fake urgency." },
      { n: "Conversion tracking with consent", l: "Calls, forms and purchases tracked with Google consent mode, in accounts you own." },
      { n: "YouTube and remarketing", l: "Video and follow-up campaigns when they fit your goals, never switched on by default." },
      { n: "Monthly report", l: "Spend, leads or sales, cost per result and the search terms that worked, in plain words." },
    ],
    bizIntro:
      "Google Ads works best for services and products people search for: solicitors and accountants, clinics, trades and home services, estate agents, and online shops.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. The ad budget is separate and paid directly to Google from your own account. We suggest a starting budget after checking your keywords and competition, and our fee is usually lower than a London agency's because we carry no UK office.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Google" }),
    waText: "Hi MK7, I'm in the UK and I'd like help with Google Ads.",
    faq: [
      { q: "How much should I spend on Google Ads in the UK?", a: "You pay our monthly management fee, published above, plus your ad budget paid directly to Google. Click prices depend on the keyword and can be high in legal, finance and home services. We estimate a starting budget after keyword research and set a target cost per result." },
      { q: "How do you keep ads within advertising rules?", a: "Ads in the UK fall under the ASA and CAP code, and Google has its own policies. We write claims you can back up and avoid wording that gets ads rejected. For regulated sectors, check wording with your own adviser." },
      { q: "Is conversion tracking allowed under UK GDPR?", a: "Yes, with consent. We set up a consent banner and Google consent mode, so conversions are measured where visitors agree and modelled where they do not." },
      { q: "How fast will I see results?", a: "Traffic starts within days, but it takes a few weeks of data to tune a campaign. We review at set points and tell you plainly if the numbers are not working." },
      OWN,
      { q: "Do I own the Google Ads account?", a: "Yes. The account, billing and data stay in your name, and we work inside it with access you can remove at any time." },
    ],
    links: [
      { href: "/blog/uk-cookie-consent-for-ads", n: "Cookie consent, UK GDPR and PECR for ads", l: "How to track ads without breaking the rules." },
      { href: "/seo-agency-uk", n: "SEO agency in the UK", l: "Rank without paying for every click." },
      { href: "/website-design-uk", n: "Website design in the UK", l: "Landing pages that turn ad clicks into enquiries." },
      ...COMMON_LINKS,
      { href: "/services/google-ads", n: "Google Ads management", l: "How MK7 runs Google Ads." },
    ],
  },
  "social-media-marketing-uk": {
    path: "/social-media-marketing-uk",
    title: "Social Media Marketing in the UK: Content & Management",
    description:
      "Social media management for UK brands: Instagram, Facebook, TikTok and LinkedIn content, replies and monthly reports tied to enquiries, by MK7 Media.",
    eyebrow: "Social media · UK",
    lede: "Social media management for UK brands: content that sounds British rather than corporate, messages answered, and a monthly report that ties posts to enquiries instead of likes.",
    svcName: "Social media marketing in the UK",
    svcType: "Social media management",
    h: {
      h1: ["Social media marketing", { t: "for UK brands.", accent: true }],
      intro: ["Followers are easy.", "Customers are the point."],
      get: ["What social media", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your accounts.", accent: true }],
      pricing: ["How much does social media", "management cost in the UK?"],
      faq: ["Social media in the UK,", { t: "answered.", accent: true }],
      closer: ["Let's make your feed", { t: "pay its way.", accent: true }],
    },
    intro: [
      "British audiences are quick to spot a brand trying too hard. Plain, specific and a little dry tends to beat shouty promotion, and a feed that has gone quiet for months sends buyers to a competitor. People check your Instagram, TikTok or LinkedIn before they trust you with money.",
      "We plan a monthly calendar around your offers and the UK retail year, from Black Friday and Christmas to the January sales and spring, make the content for each platform, and reply to comments and messages. Each month we show which posts brought enquiries and adjust. If a post makes a claim about results, health or money, we keep to the ASA and CAP code, and influencer or paid content is labelled clearly.",
      REMOTE,
    ],
    get: [
      { n: "Monthly content plan", l: "Posts, Reels, TikToks and stories planned around your offers and the UK calendar." },
      { n: "Copy in a British voice", l: "Captions written in British English, plain and specific, never recycled from a global template." },
      { n: "The right platforms", l: "Instagram, Facebook, TikTok or LinkedIn, chosen for where your buyers actually are, instead of everywhere at once." },
      { n: "Comments and messages handled", l: "Fast replies to common questions, with leads and orders passed to your team." },
      { n: "Paid reach when it counts", l: "Your best posts turned into proper ads aimed at the right audience, not a random boost." },
      { n: "Monthly report", l: "Reach, messages, clicks and the posts that brought enquiries, with what changes next month." },
    ],
    bizIntro:
      "Social media matters most for brands chosen by look and reputation: fashion, beauty and wellness, home and garden, hospitality, gyms and salons, and professional services using LinkedIn.",
    pricing:
      "Our social media management price is published and the same in every country, in US dollars per month. Video content packages are priced separately, and ad budgets for paid reach are paid directly to the platforms. Without a London office to fund, our fee is usually lower than a local agency's.",
    plans: socialPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in the UK and I'd like help with social media management.",
    faq: [
      { q: "Which platforms matter most in the UK?", a: "Instagram and Facebook reach the widest audience, TikTok is strong for discovery with younger buyers, and LinkedIn suits B2B and professional services. We focus on two or three platforms rather than spreading thin." },
      { q: "Who films the content if you are in Beirut?", a: "We plan the shoot and give your team a shot list, or work with a UK photographer or creator you choose. We do the editing, design and captions." },
      { q: "Do you handle influencer and sponsored posts?", a: "We can plan them. Under UK advertising rules, paid or gifted content must be clearly labelled as an ad, and we build that into the brief." },
      { q: "Will you use bought followers?", a: "Never. Bought followers and engagement hurt reach and trust. We grow accounts with content and targeted ads, and report on enquiries, not vanity numbers." },
      OWN,
      { q: "How do you fit the UK sales calendar?", a: "We plan ahead for Black Friday, Christmas, Boxing Day and January sales, Mother's Day and spring, so content and ads are ready before the rush rather than during it." },
    ],
    links: [
      { href: "/meta-ads-agency-uk", n: "Meta ads agency for UK brands", l: "Turn your best posts into ads." },
      { href: "/website-design-uk", n: "Website design in the UK", l: "Send social traffic somewhere that converts." },
      { href: "/marketing-agency/uk", n: "Marketing agency for the UK", l: "Everything MK7 does for businesses in the UK." },
      { href: "/services/content-social", n: "Content and social media", l: "How MK7 runs social media accounts." },
    ],
  },
  "ecommerce-website-uk": {
    path: "/ecommerce-website-uk",
    title: "Ecommerce Website & Shopify Stores in the UK",
    description:
      "Shopify stores for UK brands: card and pay later checkout, prices in pounds with VAT, delivery, returns and consent-ready tracking, by MK7 Media.",
    eyebrow: "Ecommerce · UK",
    lede: "Online stores for UK brands: Shopify with card and pay later checkout, prices in pounds including VAT, clear delivery and returns, and tracking that follows UK consent rules.",
    svcName: "Ecommerce website development in the UK",
    svcType: "Ecommerce website development",
    h: {
      h1: ["Ecommerce and Shopify stores", { t: "for UK brands.", accent: true }],
      intro: ["UK shoppers compare,", "then leave fast."],
      get: ["What your UK", { t: "store includes.", accent: true }],
      steps: ["How we build", { t: "your store.", accent: true }],
      pricing: ["How much does an online store", "cost in the UK?"],
      faq: ["Online stores in the UK,", { t: "answered.", accent: true }],
      closer: ["Let's build a store", { t: "that converts.", accent: true }],
    },
    intro: [
      "UK shoppers check price, reviews, delivery cost and returns before they commit, and they expect a quick checkout. Apple Pay, PayPal and pay later options such as Klarna and Clearpay are common, and a store that lacks them feels dated. The margin for error is small, and a slow page or a hidden delivery charge ends the sale.",
      "We build Shopify stores for UK brands with prices in pounds that include 20% VAT, as consumer rules expect, delivery options and return terms that are easy to find, and a checkout using Shopify Payments, which is available in the UK, with wallets and pay later options your customers recognise. Consent banner, Meta pixel and Conversions API, and Google tracking are set up to respect UK GDPR and PECR, and tested with a real order before ads go live.",
      REMOTE,
    ],
    get: [
      { n: "Shopify store setup", l: "Theme, products, variants, collections, discounts and order emails, set up in your own Shopify account." },
      { n: "Checkout UK buyers trust", l: "Shopify Payments, Apple Pay, Google Pay and PayPal, with pay later options such as Klarna or Clearpay where they suit your products." },
      { n: "Pounds, VAT and delivery", l: "Prices shown in pounds including VAT, delivery rates and times by region, with tax settings checked by your accountant." },
      { n: "Returns and trust pages", l: "Clear returns, delivery and contact pages, which UK buyers read before they pay." },
      { n: "Consent-ready tracking", l: "Consent banner, Meta Conversions API, Google Analytics and Ads conversions, firing only with consent." },
      { n: "Training and handover", l: "Your team learns to add products, handle orders and run offers, with every login in your name." },
    ],
    bizIntro:
      "We build stores for fashion and accessories, beauty and skincare, home and garden, gifts, food and drink, and wellness brands. One example is mkatelier.club, our own brand.",
    pricing:
      "Our store packages are the same in every country, priced in US dollars, and depend on the size of your catalogue. Shopify's monthly plan and payment provider fees are paid by you directly. Choose the package that fits or ask us to recommend one. Our team is in Beirut with no London overhead, which is why our fees are often lower than a UK agency's.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in the UK and I'd like an online store. Can you tell me which package fits?",
    faq: [
      { q: "Can I use Shopify Payments in the UK?", a: "Yes, Shopify Payments is available in the UK, subject to Shopify's approval of your business. We set it up with wallets such as Apple Pay and Google Pay, and add PayPal if you want it." },
      { q: "Do prices need to include VAT?", a: "Consumer prices in the UK are normally shown with 20% VAT included, and some goods have different rates. Confirm your VAT position and registration with your accountant, and we set up the store to match." },
      { q: "Should I offer Klarna or Clearpay?", a: "Pay later options can lift conversion on mid and higher priced items, and they are familiar to UK shoppers. They carry fees, so we help you judge whether they suit your margins." },
      { q: "How long does it take to build an online store?", a: "A Shopify store with a moderate catalogue usually takes three to five weeks once products, photos and payment approval are ready." },
      OWN,
      { q: "Can you run ads for the store after launch?", a: "Yes. We run Meta and Google ads for UK stores, tracked to real orders with consent set up properly." },
    ],
    links: [
      { href: "/website-design-uk", n: "Website design in the UK", l: "Business websites without a store." },
      { href: "/google-ads-agency-uk", n: "Google Ads agency in the UK", l: "Shopping and search ads for your store." },
      ...COMMON_LINKS,
      { href: "/services/shopify-development", n: "Shopify development", l: "How MK7 builds and launches Shopify stores." },
    ],
  },
};
