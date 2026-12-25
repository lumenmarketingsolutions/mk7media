import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes } from "@/lib/prices";

/* Cyprus service pages (2026-12-24), English only. Same template as the Gulf pages (components/site/dubai-service.tsx).
   Existing hand-built /meta-ads-agency-cyprus is kept and linked.
   Rules: MK7 has no office in Cyprus (say so), no client names or numbers, published USD prices from lib/prices.ts only.
   Facts used (same as the vetted /marketing-agency/cyprus hub): Greek, English and Russian-speaking audiences; Google and
   Maps drive local discovery; Facebook and Instagram; WhatsApp enquiries; tourism seasons (summer, Easter, shoulder months);
   property and relocation enquiries from abroad; card payments often via JCC checkout, Revolut; euro, 19% standard VAT
   included in consumer prices; GDPR and cookie consent; Cyprus and Beirut share a time zone. Greek copy: never claim a native reviewer; client or their editor approves Greek before launch. */

export const CYPRUS_PAGES = [
  { href: "/marketing-agency/cyprus", name: "Marketing agency in Cyprus" },
  { href: "/meta-ads-agency-cyprus", name: "Meta ads agency for Cyprus businesses" },
  { href: "/website-design-cyprus", name: "Website design in Cyprus" },
  { href: "/seo-agency-cyprus", name: "SEO agency in Cyprus" },
  { href: "/social-media-marketing-cyprus", name: "Social media marketing in Cyprus" },
  { href: "/google-ads-agency-cyprus", name: "Google Ads agency in Cyprus" },
  { href: "/ecommerce-website-cyprus", name: "Ecommerce and Shopify stores in Cyprus" },
  { href: "/whatsapp-marketing-cyprus", name: "WhatsApp marketing in Cyprus" },
];

export const CYPRUS_BUSINESSES = [
  "Hotels, villas and holiday rentals",
  "Restaurants, bars and beach clubs",
  "Tours, boat trips and experiences",
  "Real estate agents and developers",
  "Relocation, immigration and legal services",
  "Accountants, consultants and corporate services",
  "Clinics, dentists and aesthetic centres",
  "Gyms, salons and wellness studios",
  "Local shops and online stores",
  "Schools, tutors and training centres",
];

export const CYPRUS_AREA: ServiceArea = {
  city: "Limassol",
  country: "Cyprus",
  hub: { href: "/marketing-agency/cyprus", name: "Marketing agency for Cyprus" },
  pages: CYPRUS_PAGES,
  businesses: CYPRUS_BUSINESSES,
  inPlace: "in Cyprus",
  langs: "English, with Greek where you need it",
};

const REMOTE =
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We have no office in Cyprus and we say so plainly. We work remotely with businesses in Limassol, Nicosia, Larnaca, Paphos and Ayia Napa, inside accounts you own, on video calls and on WhatsApp. Cyprus and Beirut share a time zone, so our working hours match exactly. We write in English; Greek pages and ads are checked with you, or a native editor you choose, before anything goes live.";

const OWN = {
  q: "Can an agency based in Lebanon work for a business in Cyprus?",
  a: "Yes. Websites, SEO, ads and social media all run online, so the team does not need to be in Limassol or Nicosia. Accounts stay in your name, we meet on video calls and reply on WhatsApp, and Cyprus and Beirut are on the same clock, so calls fit your normal working day.",
};

const COMMON_LINKS = [
  { href: "/marketing-agency/cyprus", n: "Marketing agency for Cyprus", l: "Everything MK7 does for businesses in Cyprus." },
  { href: "/meta-ads-agency-cyprus", n: "Meta ads agency for Cyprus businesses", l: "Facebook and Instagram ads judged on bookings and enquiries." },
  { href: "/blog/hiring-a-marketing-agency-cyprus", n: "How to choose a digital marketing agency in Cyprus", l: "Languages, Google Maps, seasons, GDPR and red flags." },
];

export const CYPRUS: Record<string, DubaiPage> = {
  "website-design-cyprus": {
    path: "/website-design-cyprus",
    title: "Website Design in Cyprus: Fast, Multilingual Websites",
    description:
      "Website design for Cyprus businesses: fast sites in English and Greek with bookings, WhatsApp, Google Maps, GDPR cookie consent and tracking, by MK7 Media.",
    eyebrow: "Website design · Cyprus",
    lede: "Websites for businesses in Cyprus that load fast, speak to locals, residents and visitors in the right language, and turn a visit into a booking, a call or a WhatsApp enquiry.",
    svcName: "Website design in Cyprus",
    svcType: "Website design and development",
    h: {
      h1: ["Website design", { t: "for Cyprus businesses.", accent: true }],
      intro: ["Locals, residents and tourists", "all check your website first."],
      get: ["What your Cyprus", { t: "website includes.", accent: true }],
      steps: ["How we build", { t: "your site.", accent: true }],
      pricing: ["How much does a website", "cost in Cyprus?"],
      faq: ["Website design in Cyprus,", { t: "answered.", accent: true }],
      closer: ["Let's build a site", { t: "that gets booked.", accent: true }],
    },
    intro: [
      "In Cyprus, Google and Google Maps drive most local discovery. A tourist looking for a restaurant in Paphos, a family relocating to Limassol or a company searching for an accountant in Nicosia will look you up and judge you in seconds. Many Cyprus businesses still have no website, or an old one that is slow on a phone, only in one language and hides the booking or contact button.",
      "We build fast websites for Cyprus businesses, planned around the action that matters: a table booking, a room enquiry, a viewing request, a consultation or a call. Pages are written in English, with Greek pages where your local customers need them and other languages for international buyers. Every site includes proper GDPR cookie consent, so your tracking and forms are set up the way EU rules expect.",
      REMOTE,
    ],
    get: [
      { n: "English and Greek pages", l: "English first, Greek where your local customers need it, approved by you or a native editor before launch, plus other languages for international buyers." },
      { n: "Fast on a phone", l: "Pages that load quickly on mobile, because visitors arrive from Google, Maps, Instagram and booking links on their phones." },
      { n: "Bookings, calls and WhatsApp", l: "Booking and enquiry forms, click to call, WhatsApp buttons with a ready message, and directions on Google Maps." },
      { n: "Google and AI search ready", l: "Clear headings, titles, descriptions, schema markup and a sitemap, connected to Search Console, so Google, Bing and AI assistants understand the site." },
      { n: "GDPR and cookie consent", l: "A proper consent banner and privacy page, with Analytics and pixels firing only after consent." },
      { n: "Yours to keep", l: "Domain, hosting and every login in your name, with a short training so your team can update text and photos." },
    ],
    bizIntro:
      "We build sites for hotels and holiday rentals, restaurants and beach clubs, tour operators, real estate and relocation firms, accountants and corporate service providers, clinics and local shops.",
    pricing:
      "Our website packages are the same in every country we work in, priced in US dollars, and depend on the size of the site. Choose the package that fits, or send us a message and we will recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Cyprus and I'd like a website. Can you tell me which package fits?",
    faq: [
      { q: "How much does a website cost in Cyprus?", a: "Our packages are published above in US dollars and are the same in every country. The price depends on the number of pages, the languages and any booking or store features. Domain and hosting costs are paid by you directly." },
      { q: "Should my website be in English or Greek?", a: "It depends on your customers. Tourism and international services usually lead with English. Local services often need Greek too. We plan the languages with you, and you, or a native editor you choose, approve the Greek wording before it goes live." },
      { q: "Does my website need a cookie banner?", a: "Yes. Cyprus is in the EU, so GDPR applies. Analytics, the Meta pixel and similar tools should only run after the visitor consents. We build this in from the start." },
      { q: "How long does it take to build a website?", a: "A business website usually takes two to four weeks once we have your content and photos. Larger sites and stores take longer, and we give you a timeline before we start." },
      OWN,
      { q: "Can my website take bookings?", a: "Yes. We can add a booking or enquiry form, connect your existing booking system, or send booking requests straight to WhatsApp, depending on how you work." },
    ],
    links: [
      { href: "/seo-agency-cyprus", n: "SEO agency in Cyprus", l: "Get the new site found on Google and Maps." },
      { href: "/ecommerce-website-cyprus", n: "Ecommerce and Shopify stores in Cyprus", l: "When you need to sell online, not just get enquiries." },
      ...COMMON_LINKS,
      { href: "/services/websites", n: "Websites", l: "How MK7 designs and builds websites." },
    ],
  },
  "seo-agency-cyprus": {
    path: "/seo-agency-cyprus",
    title: "SEO Agency in Cyprus: Google, Maps & AI Search",
    description:
      "SEO for Cyprus businesses: Google Business Profile and Maps, English and Greek pages, technical fixes and visibility in AI answers, remotely by MK7 Media.",
    eyebrow: "SEO · Cyprus",
    lede: "SEO for businesses in Cyprus: show up on Google and Google Maps when locals, residents and visitors search for what you offer, and be described correctly by AI assistants.",
    svcName: "SEO in Cyprus",
    svcType: "Search engine optimisation",
    h: {
      h1: ["SEO agency", { t: "for Cyprus businesses.", accent: true }],
      intro: ["In Cyprus, customers", "find you on Google."],
      get: ["What SEO", { t: "work includes.", accent: true }],
      steps: ["How we grow", { t: "your search traffic.", accent: true }],
      pricing: ["How much does SEO", "cost in Cyprus?"],
      faq: ["SEO in Cyprus,", { t: "answered.", accent: true }],
      closer: ["Let's get you found", { t: "on Google.", accent: true }],
    },
    intro: [
      "Google and Google Maps drive most local discovery in Cyprus. Visitors search \"restaurant near me\" in English, locals search in Greek, and international buyers search from abroad for property, relocation and company services in Limassol and Larnaca. Each group searches differently, and a site built for only one of them misses the others.",
      "Our SEO work covers Google Business Profile and Maps for each location, English and Greek service and area pages, the technical basics that let Google read your site, and guides for the questions buyers ask before they choose. We also make your business easy for AI assistants like ChatGPT and Gemini to describe correctly, as more people ask them for recommendations.",
      REMOTE,
    ],
    get: [
      { n: "Google Business Profile and Maps", l: "Categories, services, photos, hours and posts set up properly for each location, so you appear in Maps for nearby searches." },
      { n: "English and Greek pages", l: "Service and area pages written for how people actually search, with Greek wording approved before launch and correct language tags." },
      { n: "Technical SEO", l: "Speed, mobile layout, indexing, redirects, sitemaps and schema checked and fixed, with Search Console in your name." },
      { n: "AI search visibility", l: "Facts, FAQs and structured data that help ChatGPT, Gemini, Copilot and Google's AI answers describe your business correctly." },
      { n: "Helpful content", l: "Guides that answer the questions buyers ask before choosing, from relocation steps to what to do in Paphos." },
      { n: "Monthly report", l: "Rankings, Maps views, calls, WhatsApp clicks and leads from search, in plain words." },
    ],
    bizIntro:
      "SEO pays off most for businesses people search for by service or town: hotels and restaurants, tours, real estate and relocation, accountants and lawyers, clinics, and local shops across Cyprus.",
    pricing:
      "Our SEO pricing is published and the same in every country: a one-time setup and then a monthly fee, in US dollars. SEO builds over months, so we agree what to expect before you start.",
    plans: seoPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Cyprus and I'd like help with SEO.",
    faq: [
      { q: "How long does SEO take in Cyprus?", a: "Google Maps and profile fixes can show results within weeks. Ranking new pages usually takes three to six months, depending on competition in your sector and town." },
      { q: "Should I do SEO in English or Greek?", a: "Often both. Visitors and international buyers search in English, many locals search in Greek. We check what people actually search for your service before deciding." },
      { q: "Can SEO bring customers from abroad?", a: "Yes. Property, relocation, company formation and tourism businesses get many enquiries from people researching before they arrive. English guides and service pages can bring those enquiries without paying for every click." },
      { q: "Do you help with Google reviews?", a: "We set up a simple way to ask happy customers for reviews and reply to them properly. We never buy or fake reviews, which breaks Google's rules and can get your profile suspended." },
      OWN,
      { q: "What is AI search visibility?", a: "More people ask ChatGPT, Gemini or Google's AI answers for recommendations. We make sure the facts about your business are clear and consistent across your site and profiles, so these tools can describe you correctly." },
    ],
    links: [
      { href: "/website-design-cyprus", n: "Website design in Cyprus", l: "A fast site is the base for SEO." },
      { href: "/google-ads-agency-cyprus", n: "Google Ads agency in Cyprus", l: "Paid search while SEO builds." },
      ...COMMON_LINKS,
      { href: "/services/seo", n: "SEO services", l: "How MK7 approaches SEO and AI search." },
    ],
  },
  "social-media-marketing-cyprus": {
    path: "/social-media-marketing-cyprus",
    title: "Social Media Marketing in Cyprus: Content & Management",
    description:
      "Social media management for Cyprus businesses: Instagram, Facebook and TikTok content in English and Greek, replies and monthly reports, by MK7 Media.",
    eyebrow: "Social media · Cyprus",
    lede: "Social media management for businesses in Cyprus: content made for Instagram, Facebook and TikTok, in English and Greek, with messages answered and results reported.",
    svcName: "Social media marketing in Cyprus",
    svcType: "Social media management",
    h: {
      h1: ["Social media marketing", { t: "for Cyprus businesses.", accent: true }],
      intro: ["Your feed is the first", "look inside your business."],
      get: ["What social media", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your accounts.", accent: true }],
      pricing: ["How much does social media", "management cost in Cyprus?"],
      faq: ["Social media in Cyprus,", { t: "answered.", accent: true }],
      closer: ["Let's make your feed", { t: "worth following.", accent: true }],
    },
    intro: [
      "Before they book a table, a room, a treatment or a viewing, people in Cyprus check your Instagram and Facebook. Tourists look for photos that match the trip they want, locals look for what is new, and residents look for proof that you are active and reliable. A feed that has not been updated in months, or that posts the same flyer everywhere, sends them to a competitor.",
      "We plan content around your seasons and offers, from the summer rush and Easter to the quieter months, make it for each platform, and write captions in English, with Greek ones checked with you before posting when your audience is local. Comments and messages are answered quickly, and each month we show which posts brought enquiries and change the plan around them.",
      REMOTE,
    ],
    get: [
      { n: "Monthly content plan", l: "Posts, Reels and stories planned around your offers and the Cyprus seasons." },
      { n: "English and Greek captions", l: "Written for each audience, with Greek checked with you before posting." },
      { n: "Instagram, Facebook and TikTok", l: "Each platform gets the format it rewards instead of one post copied everywhere." },
      { n: "Comments and messages handled", l: "Fast replies to common questions, with bookings and enquiries passed to your team." },
      { n: "Paid reach when it counts", l: "Your best posts turned into proper ads aimed at locals, residents or visitors, not a random boost." },
      { n: "Monthly report", l: "Reach, followers, messages and the posts that brought enquiries, with what changes next month." },
    ],
    bizIntro:
      "Social media matters most for businesses chosen by look and reputation: restaurants, bars and beach clubs, hotels and villas, tours and experiences, salons, gyms and clinics, and real estate.",
    pricing:
      "Our social media management price is published and the same in every country, in US dollars per month. Video content packages are priced separately, and ad budgets for paid reach are paid directly to the platforms.",
    plans: socialPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Cyprus and I'd like help with social media management.",
    faq: [
      { q: "Which platforms matter most in Cyprus?", a: "Instagram and Facebook reach most customers, with TikTok growing for younger audiences and discovery. LinkedIn matters for corporate services. We focus on two or three platforms rather than spreading thin." },
      { q: "Who films the content if you are in Beirut?", a: "We plan the shoot and give your team a simple shot list, or work with a local photographer or creator you choose. We do the editing, design and captions." },
      { q: "Do you post in Greek?", a: "Yes, when your audience is local. We write the posts and you, or a native editor you choose, approve the Greek wording before anything goes out." },
      { q: "How do you handle the tourist season?", a: "We plan ahead: content and ads ramp up before the season starts, focus on bookings during it, and shift to locals and residents in the quieter months." },
      OWN,
      { q: "Will you use bought followers?", a: "Never. Bought followers and engagement hurt reach and trust. We grow accounts with content and targeted ads, and report on enquiries, not vanity numbers." },
    ],
    links: [
      { href: "/blog/tourism-marketing-cyprus", n: "Marketing a hotel, villa or restaurant in Cyprus", l: "Google profile, direct bookings, pre-season ads and WhatsApp." },
      { href: "/meta-ads-agency-cyprus", n: "Meta ads agency for Cyprus businesses", l: "Turn your best posts into ads." },
      { href: "/whatsapp-marketing-cyprus", n: "WhatsApp marketing in Cyprus", l: "Answer and track the enquiries your posts bring." },
      { href: "/marketing-agency/cyprus", n: "Marketing agency for Cyprus", l: "Everything MK7 does for businesses in Cyprus." },
      { href: "/services/content-social", n: "Content and social media", l: "How MK7 runs social media accounts." },
    ],
  },
  "google-ads-agency-cyprus": {
    path: "/google-ads-agency-cyprus",
    title: "Google Ads Agency in Cyprus: Search, Maps & YouTube",
    description:
      "Google Ads for Cyprus businesses: search, Maps and YouTube campaigns in English and Greek, tracked to bookings, calls and sales, managed remotely by MK7 Media.",
    eyebrow: "Google Ads · Cyprus",
    lede: "Google Ads for businesses in Cyprus: appear when locals, residents and visitors search for what you offer, and pay for bookings, calls and sales rather than clicks alone.",
    svcName: "Google Ads management in Cyprus",
    svcType: "Search engine marketing",
    h: {
      h1: ["Google Ads agency", { t: "for Cyprus businesses.", accent: true }],
      intro: ["Be the first result", "when they are ready."],
      get: ["What Google Ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your campaigns.", accent: true }],
      pricing: ["How much do Google Ads", "cost in Cyprus?"],
      faq: ["Google Ads in Cyprus,", { t: "answered.", accent: true }],
      closer: ["Let's turn searches", { t: "into bookings.", accent: true }],
    },
    intro: [
      "When someone searches for a dentist in Limassol, a car rental in Larnaca, a lawyer for residency or a villa in Paphos, they usually choose from the first few results. Google Ads puts you there. Done badly, it also spends money on the wrong language, the wrong town and searches that will never book.",
      "We build Google campaigns around searches with buying intent, in English and Greek, targeted to the towns you serve, and to the countries your visitors and buyers come from when that fits. Calls, forms, WhatsApp clicks and bookings are tracked, with consent set up properly under GDPR, so the campaigns learn from real customers.",
      REMOTE,
    ],
    get: [
      { n: "Search campaigns", l: "English and Greek keywords chosen for buying intent, with negative keywords that block wasted clicks." },
      { n: "Local and international targeting", l: "Ads shown in the towns you serve, or to people abroad planning a trip, a move or a property purchase." },
      { n: "Maps and calls", l: "Location assets and call ads linked to your Google Business Profile." },
      { n: "YouTube and Performance Max", l: "Video and shopping campaigns when they fit your goals, never switched on by default." },
      { n: "Conversion tracking with consent", l: "Calls, forms, WhatsApp clicks and bookings tracked with GDPR consent mode, in accounts you own." },
      { n: "Monthly report", l: "Spend, leads or bookings, cost per result and the search terms that worked, in plain words." },
    ],
    bizIntro:
      "Google Ads works best for services people search for: clinics and dentists, lawyers and relocation services, accountants, car rental, hotels and tours, real estate and trades.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. The ad budget is separate and paid directly to Google. We suggest a starting budget after checking your keywords and competition.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Google" }),
    waText: "Hi MK7, I'm in Cyprus and I'd like help with Google Ads.",
    faq: [
      { q: "How much does Google Ads cost in Cyprus?", a: "You pay our monthly management fee, published above, plus your ad budget paid directly to Google. Click prices depend on the keyword and competition, and can be high in sectors like property and legal services. We estimate a starting budget after keyword research." },
      { q: "Should my ads be in English or Greek?", a: "Often both, as separate ad groups. Visitors and international buyers search in English, many locals search in Greek. We check real search data before deciding." },
      { q: "Can you target people abroad?", a: "Yes. For tourism, property and relocation we can show ads to people in the countries your customers come from, in their language, before they arrive." },
      { q: "Is tracking allowed under GDPR?", a: "Yes, with consent. We set up a consent banner and Google consent mode, so conversions are measured where visitors agree and modelled where they do not." },
      OWN,
      { q: "Do I own the Google Ads account?", a: "Yes. The account, billing and data stay in your name, and we work inside it with access you can remove at any time." },
    ],
    links: [
      { href: "/seo-agency-cyprus", n: "SEO agency in Cyprus", l: "Rank without paying for every click." },
      { href: "/website-design-cyprus", n: "Website design in Cyprus", l: "Landing pages that turn ad clicks into bookings." },
      ...COMMON_LINKS,
      { href: "/services/google-ads", n: "Google Ads management", l: "How MK7 runs Google Ads." },
    ],
  },
  "ecommerce-website-cyprus": {
    path: "/ecommerce-website-cyprus",
    title: "Ecommerce Website & Shopify Stores in Cyprus",
    description:
      "Online stores for Cyprus brands: Shopify in English and Greek, card checkout, prices in euros with VAT, delivery across Cyprus and GDPR-ready tracking, by MK7 Media.",
    eyebrow: "Ecommerce · Cyprus",
    lede: "Online stores for brands in Cyprus: Shopify in English and Greek, card checkout customers trust, prices in euros including VAT, and tracking ready for ads.",
    svcName: "Ecommerce website development in Cyprus",
    svcType: "Ecommerce website development",
    h: {
      h1: ["Ecommerce and Shopify stores", { t: "for Cyprus brands.", accent: true }],
      intro: ["A small island,", "a big online market."],
      get: ["What your Cyprus", { t: "store includes.", accent: true }],
      steps: ["How we build", { t: "your store.", accent: true }],
      pricing: ["How much does an online store", "cost in Cyprus?"],
      faq: ["Online stores in Cyprus,", { t: "answered.", accent: true }],
      closer: ["Let's open your store", { t: "online.", accent: true }],
    },
    intro: [
      "Cyprus shoppers buy online all the time, often from large European stores. A local brand can win them with faster delivery, local stock and a store that feels as easy as the big names. That means a fast checkout, clear delivery times across the island, prices in euros that already include VAT, and payment methods people trust.",
      "We build Shopify stores for Cyprus brands, in English with Greek where your customers need it. We connect a card payment provider that works for Cyprus businesses, often through JCC or a provider like Stripe, set delivery zones and fees for Nicosia, Limassol, Larnaca, Paphos and the rest of the island, and add proper GDPR consent so your pixels and analytics run legally. Tracking is tested with a real order before ads go live.",
      REMOTE,
    ],
    get: [
      { n: "Shopify store setup", l: "Theme, products, variants, collections, discounts and order emails, set up in your own Shopify account." },
      { n: "Card checkout", l: "A payment provider that works for Cyprus businesses, with Apple Pay and Google Pay where it supports them." },
      { n: "Prices in euros with VAT", l: "Prices shown including VAT, as EU consumer rules expect, with tax settings checked with your accountant." },
      { n: "Delivery across Cyprus", l: "Delivery zones, fees and times for each district, plus click and collect if you have a shop." },
      { n: "GDPR-ready tracking", l: "Consent banner, Meta pixel and Conversions API, Google Analytics and Ads conversions, firing only with consent." },
      { n: "Training and handover", l: "Your team learns to add products, handle orders and run offers, with every login in your name." },
    ],
    bizIntro:
      "We build stores for fashion and accessories, beauty and skincare, gifts and homeware, food and drink, wine and local products. One example is mkatelier.club, our own brand.",
    pricing:
      "Our store packages are the same in every country, priced in US dollars, and depend on the size of your catalog. Shopify's monthly plan and payment provider fees are paid by you directly. Choose the package that fits or ask us to recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Cyprus and I'd like an online store. Can you tell me which package fits?",
    faq: [
      { q: "Which payment methods should a Cyprus store offer?", a: "Cards first, with Apple Pay and Google Pay where your provider supports them. Many Cyprus businesses use JCC for card payments, and some customers pay with Revolut. We confirm what your provider supports before launch." },
      { q: "Do prices need to include VAT?", a: "Yes. Consumer prices in Cyprus must include VAT, which is 19% at the standard rate. Some products have reduced rates, so we check your tax settings with your accountant." },
      { q: "Can I sell to customers in other EU countries?", a: "Yes. Shopify handles multiple markets and currencies. EU VAT rules for cross-border sales apply, so plan this with your accountant before you open to other countries." },
      { q: "How long does it take to build an online store?", a: "A Shopify store with a moderate catalog usually takes three to five weeks once products, photos and payment approval are ready." },
      OWN,
      { q: "Can you run ads for the store after launch?", a: "Yes. We run Meta and Google ads for Cyprus stores, tracked to real orders with consent set up properly." },
    ],
    links: [
      { href: "/website-design-cyprus", n: "Website design in Cyprus", l: "Business websites without a store." },
      { href: "/google-ads-agency-cyprus", n: "Google Ads agency in Cyprus", l: "Shopping and search ads for your store." },
      ...COMMON_LINKS,
      { href: "/services/shopify-development", n: "Shopify development", l: "How MK7 builds and launches Shopify stores." },
    ],
  },
  "whatsapp-marketing-cyprus": {
    path: "/whatsapp-marketing-cyprus",
    title: "WhatsApp Marketing in Cyprus: Business API & Chatbots",
    description:
      "WhatsApp marketing for Cyprus businesses: WhatsApp Business Platform, booking chatbots in English and Greek, click-to-WhatsApp ads and GDPR-safe opt-in, by MK7 Media.",
    eyebrow: "WhatsApp marketing · Cyprus",
    lede: "Enquiries in Cyprus arrive on WhatsApp. We set up the official WhatsApp Business Platform, chatbots that answer and book, ads that open a chat and tracking that shows which ad brought each customer.",
    svcName: "WhatsApp marketing in Cyprus",
    svcType: "WhatsApp marketing and automation",
    h: {
      h1: ["WhatsApp marketing", { t: "for Cyprus businesses.", accent: true }],
      intro: ["Answer in minutes,", "not tomorrow."],
      get: ["What WhatsApp", { t: "marketing includes.", accent: true }],
      steps: ["How we set up", { t: "your WhatsApp.", accent: true }],
      pricing: ["How much does WhatsApp", "marketing cost in Cyprus?"],
      faq: ["WhatsApp marketing in Cyprus,", { t: "answered.", accent: true }],
      closer: ["Let's make every message", { t: "a booking.", accent: true }],
    },
    intro: [
      "In Cyprus, a lot of business starts with a WhatsApp message: a table for tonight, a room for next week, a viewing, a quote, an appointment. Visitors from abroad message at all hours, and the business that answers first usually gets the booking. When messages sit unread on one phone, or the answer comes the next morning, the customer has already booked elsewhere.",
      "We set up the official WhatsApp Business Platform with a verified profile, a shared inbox for your team, and a chatbot in English, with Greek where you need it, that answers common questions, takes booking requests and hands real conversations to a person. Click-to-WhatsApp ads bring new enquiries, and our Meta approved app reports the ones that turn into sales back to Meta. Marketing messages go only to people who opted in, as WhatsApp's rules and GDPR require.",
      REMOTE,
    ],
    get: [
      { n: "WhatsApp Business Platform", l: "Official API setup, business verification and display name approval, in your own Meta account." },
      { n: "Shared team inbox", l: "Several staff answer from one number, with chats assigned and labelled, never stuck on one phone." },
      { n: "Booking chatbot", l: "Instant answers on prices, availability, location and hours, booking requests collected, then a handover to your team." },
      { n: "Click-to-WhatsApp ads", l: "Instagram and Facebook ads that open a chat with a ready message, aimed at locals or visitors." },
      { n: "Sales tracked", l: "Our Meta approved app sends confirmed sales back to Meta, so you see cost per booking, not just cost per message." },
      { n: "GDPR-safe broadcasts", l: "Offers and reminders sent with approved templates only to people who opted in, with a clear way to opt out." },
    ],
    bizIntro:
      "WhatsApp marketing fits any business that books or sells in chat: restaurants, hotels and villas, tours and boat trips, clinics and salons, real estate and relocation services.",
    pricing:
      "Setup and management are quoted after a short call, because the work depends on your team size, message volume and whether you need a chatbot. Meta charges WhatsApp conversation fees separately, paid directly to Meta. Click-to-WhatsApp ads use our published monthly ads management fee.",
    waText: "Hi MK7, I'm in Cyprus and I'd like help with WhatsApp marketing.",
    faq: [
      { q: "What is the difference between the WhatsApp Business app and the Business Platform?", a: "The free app works on one phone and suits a very small team. The Business Platform (the API) lets several people answer from one number, connects chatbots and booking systems and sends approved template messages." },
      { q: "Can the chatbot answer at night?", a: "Yes. It answers common questions and takes booking requests at any hour, which matters for visitors in other time zones, and passes them to your team in the morning." },
      { q: "Is WhatsApp marketing allowed under GDPR?", a: "Yes, with consent. Customers must opt in to marketing messages and be able to opt out easily. We set up opt-in collection and keep records properly." },
      { q: "Can the chatbot answer in Greek?", a: "Yes. It replies in English or Greek depending on how the customer writes, and you approve the Greek reply templates before it goes live." },
      OWN,
      { q: "Can WhatsApp send booking reminders?", a: "Yes. Booking confirmations and reminders can be sent automatically with approved templates, which cuts no-shows." },
    ],
    links: [
      { href: "/blog/tourism-marketing-cyprus", n: "Marketing a hotel, villa or restaurant in Cyprus", l: "Google profile, direct bookings, pre-season ads and WhatsApp." },
      { href: "/meta-ads-agency-cyprus", n: "Meta ads agency for Cyprus businesses", l: "Click-to-WhatsApp ads that bring enquiries." },
      { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales from Meta ads", l: "Which ad did each WhatsApp customer come from?" },
      { href: "/marketing-agency/cyprus", n: "Marketing agency for Cyprus", l: "Everything MK7 does for businesses in Cyprus." },
      { href: "/services/whatsapp-automation", n: "WhatsApp automation", l: "How MK7 builds WhatsApp chatbots and flows." },
    ],
  },
};
