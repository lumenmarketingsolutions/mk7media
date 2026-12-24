import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes } from "@/lib/prices";

/* Bahrain service pages (2026-12-24). Same template as Dubai, Qatar and Kuwait (components/site/dubai-service.tsx).
   Rules: MK7 has no office in Bahrain (say so), no client names or numbers, published USD prices from lib/prices.ts only.
   Facts used: Bahraini dinar (BHD), VAT 10%, Personal Data Protection Law (no number given on purpose),
   Friday-Saturday weekend, Bahrain is UTC+3 all year (same as Beirut in summer, one hour ahead in winter),
   BenefitPay alongside cards and Apple Pay, Shopify Payments is not offered in Bahrain, weekend visitors from Saudi Arabia
   over the King Fahd Causeway, National Day in December, Ramadan and Eid, English very widely used, compact market. */

export const BAHRAIN_PAGES = [
  { href: "/marketing-agency/bahrain", name: "Marketing agency in Bahrain" },
  { href: "/meta-ads-agency-bahrain", name: "Meta ads agency for Bahrain brands" },
  { href: "/website-design-bahrain", name: "Website design in Bahrain" },
  { href: "/seo-agency-bahrain", name: "SEO agency in Bahrain" },
  { href: "/social-media-marketing-bahrain", name: "Social media marketing in Bahrain" },
  { href: "/google-ads-agency-bahrain", name: "Google Ads agency in Bahrain" },
  { href: "/ecommerce-website-bahrain", name: "Ecommerce and Shopify stores in Bahrain" },
  { href: "/whatsapp-marketing-bahrain", name: "WhatsApp marketing in Bahrain" },
];

export const BAHRAIN_BUSINESSES = [
  "Restaurants, cafes and dessert brands",
  "Hotels, resorts and event venues",
  "Clinics, dentists and aesthetic centres",
  "Fintech, banking and professional services",
  "Salons, spas and fitness studios",
  "Fashion, abaya and perfume labels",
  "Real estate offices and developers",
  "Malls, retail shops and online stores",
  "Schools, institutes and private tutors",
  "Consultants, law firms and B2B services",
];

export const BAHRAIN_AREA: ServiceArea = {
  city: "Manama",
  country: "Bahrain",
  hub: { href: "/marketing-agency/bahrain", name: "Marketing agency for Bahrain" },
  pages: BAHRAIN_PAGES,
  businesses: BAHRAIN_BUSINESSES,
  inPlace: "in Bahrain",
};

const REMOTE =
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We have no office in Bahrain and we say so plainly. We work remotely with businesses in Manama, Muharraq, Riffa, Seef, Juffair, Isa Town and Amwaj, inside accounts you own, on video calls and on WhatsApp. Bahrain keeps the same time as Beirut in summer and is one hour ahead in winter, and our team works in Arabic and English.";

const OWN = {
  q: "Is it a problem that MK7 is based in Lebanon and not in Bahrain?",
  a: "Not for this kind of work. Ads, websites, SEO and social media are all done online, so the team does not need to be in Manama. Accounts stay in your name, we meet on video calls and reply on WhatsApp, and the time difference is zero or one hour. Your weekend is Friday and Saturday, and we plan launches and calls around it.",
};

const COMMON_LINKS = [
  { href: "/marketing-agency/bahrain", n: "Marketing agency for Bahrain", l: "Everything MK7 does for businesses in Bahrain." },
  { href: "/meta-ads-agency-bahrain", n: "Meta ads agency for Bahrain brands", l: "Instagram and Facebook ads judged on orders and enquiries." },
  { href: "/blog/marketing-to-saudi-visitors-bahrain", n: "Reaching Saudi weekend visitors in Bahrain", l: "Targeting the Eastern Province before visitors cross the causeway." },
];

export const BAHRAIN: Record<string, DubaiPage> = {
  "meta-ads-agency-bahrain": {
    path: "/meta-ads-agency-bahrain",
    title: "Meta Ads Agency for Bahrain: Instagram & Facebook Ads",
    description:
      "Instagram and Facebook ads for Bahrain businesses, in English and Arabic, built for a small market and tracked to real orders including WhatsApp sales, by MK7 Media.",
    eyebrow: "Meta ads · Bahrain",
    lede: "Instagram and Facebook ads for businesses in Bahrain, written in English and Arabic, refreshed often for a compact audience and measured by the orders and bookings they bring.",
    svcName: "Meta ads management for Bahrain brands",
    svcType: "Facebook and Instagram advertising",
    h: {
      h1: ["Meta ads agency", { t: "for Bahrain brands.", accent: true }],
      intro: ["A small market", "needs fresh ads."],
      get: ["What Meta ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your ads.", accent: true }],
      pricing: ["How much do Meta ads", "cost in Bahrain?"],
      faq: ["Meta ads in Bahrain,", { t: "answered.", accent: true }],
      closer: ["Let's make your ads", { t: "bring customers.", accent: true }],
    },
    intro: [
      "Bahrain is compact. You can cross the island in under an hour, and the people you want to reach are often the same ones every competitor is targeting. That changes how Meta ads should be run. The same audience sees the same ad again and again, results fade quickly, and the answer is not a bigger budget but newer creative, tighter targeting and a clear idea of who has already bought.",
      "We run Meta campaigns built for that. Creative is made for Reels and stories in English and Arabic, and refreshed more often than you would need in a larger country. Audiences are sized for Bahrain, with weekend campaigns that also reach visitors who drive over the King Fahd Causeway from Saudi Arabia. Campaigns follow Ramadan and Eid, National Day in December and the busiest weekends. And our own approved Meta app reports confirmed WhatsApp sales back to Meta, so the ads learn who really buys.",
      REMOTE,
    ],
    get: [
      { n: "Creative that is refreshed often", l: "Vertical video and image ads in English and Arabic, rotated before the Bahrain audience gets tired of them." },
      { n: "Click-to-WhatsApp ads", l: "Ads that open a WhatsApp chat with a ready message, for reservations, quotes and made to order products." },
      { n: "Weekend and visitor campaigns", l: "Offers timed for Thursday to Saturday, with audiences that include visitors from Saudi Arabia for restaurants, malls, hotels and events." },
      { n: "Chat sales reported to Meta", l: "Our Meta approved app sends confirmed WhatsApp orders back to Meta and credits the right ad." },
      { n: "Pixel and Conversions API", l: "Website sales and bookings tracked properly, so browser and iOS limits do not hide your results." },
      { n: "Weekly reporting", l: "Spend, frequency, cost per result and the next creative to test, in plain words." },
    ],
    bizIntro:
      "Meta ads suit businesses that sell by sight, taste or experience: restaurants and cafes, hotels and venues, salons and clinics, fashion and perfume labels, real estate and online stores.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. Your ad budget is separate and paid directly to Meta. We suggest a starting budget after sizing your audience in Bahrain.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Meta" }),
    waText: "Hi MK7, I'm in Bahrain and I'd like help with Meta ads (Instagram and Facebook).",
    faq: [
      { q: "How much should I spend on Instagram ads in Bahrain?", a: "Less than you might think, but with more creative variety. In a small market a modest daily budget can already reach most of your audience several times a week. We size the audience first, set the budget to avoid overexposure and raise it only while the cost per result holds." },
      { q: "Why do my ads stop working after a few weeks?", a: "Usually ad fatigue. When the same people see one ad too often, results drop. We watch frequency every week and replace creative before the drop, which matters more in Bahrain than in larger countries." },
      { q: "Can ads reach visitors from Saudi Arabia?", a: "Yes. Many visitors drive over the King Fahd Causeway, especially at weekends. We can build audiences and offers for them, which works well for restaurants, malls, hotels and events. We agree the targeting with you first." },
      { q: "My customers reserve or order in WhatsApp. Can that be tracked?", a: "Yes. Chats are connected to our Meta approved app, and confirmed orders are reported back to Meta and credited to the campaign that started them." },
      OWN,
      { q: "Should ads in Bahrain be in English or Arabic?", a: "English is very widely used in Bahrain alongside Arabic, so many brands run both. We test each and keep what brings more results, and ask you to review Bahraini wording before launch." },
    ],
    links: [
      { href: "/blog/marketing-to-saudi-visitors-bahrain", n: "Reaching Saudi weekend visitors in Bahrain", l: "Targeting the Eastern Province before visitors cross the causeway." },
      { href: "/whatsapp-marketing-bahrain", n: "WhatsApp marketing in Bahrain", l: "Handle and track the chats your ads bring." },
      { href: "/social-media-marketing-bahrain", n: "Social media marketing in Bahrain", l: "Content that feeds your ads." },
      { href: "/blog/click-to-whatsapp-ads", n: "Click to WhatsApp ads", l: "How ads that open a chat work and when to use them." },
      { href: "/marketing-agency/bahrain", n: "Marketing agency for Bahrain", l: "Everything MK7 does for businesses in Bahrain." },
    ],
  },
  "website-design-bahrain": {
    path: "/website-design-bahrain",
    title: "Website Design in Bahrain: English & Arabic Websites",
    description:
      "Website design for Bahrain businesses: fast English and Arabic sites with WhatsApp, booking and enquiry forms, Google Maps and tracking, built remotely by MK7 Media.",
    eyebrow: "Website design · Bahrain",
    lede: "Websites for businesses in Bahrain that open fast on a phone, read cleanly in English and Arabic, and lead visitors to a booking, an enquiry or a WhatsApp chat.",
    svcName: "Website design in Bahrain",
    svcType: "Website design and development",
    h: {
      h1: ["Website design", { t: "for Bahrain businesses.", accent: true }],
      intro: ["Your clients check you out", "before they call."],
      get: ["What your Bahrain", { t: "website includes.", accent: true }],
      steps: ["How we build", { t: "your site.", accent: true }],
      pricing: ["How much does a website", "cost in Bahrain?"],
      faq: ["Website design in Bahrain,", { t: "answered.", accent: true }],
      closer: ["Let's build a site", { t: "that earns trust.", accent: true }],
    },
    intro: [
      "In Bahrain, reputation travels fast and the market is small enough that a company is checked online before a meeting is booked. A lawyer, a consultancy, a fintech start up or a clinic is judged on its website within seconds. If the site is slow, dated or hard to read on a phone, the visitor assumes the service is the same. A good site answers the obvious questions, shows credentials and prices where it can, and makes the next step one tap away.",
      "We build websites for professional services, fintech and finance firms, restaurants, clinics, salons, real estate offices and retail brands. Each is designed around the action that counts, whether that is a booking, a consultation request or a WhatsApp message. English is very widely used in Bahrain alongside Arabic, so we plan with you which pages lead in which language, and make both read naturally.",
      REMOTE,
    ],
    get: [
      { n: "English and Arabic done properly", l: "Both languages planned together, with right to left layout built correctly for Arabic rather than a plugin that translates word by word." },
      { n: "Trust built in", l: "Team pages, credentials, licences, case style explanations and clear contact details, important for professional services and finance." },
      { n: "WhatsApp, bookings and enquiries", l: "WhatsApp buttons with a ready message, booking and enquiry forms, click to call and directions on Google Maps." },
      { n: "Fast on every phone", l: "Light pages for visitors arriving from Instagram, Snapchat and TikTok, with the main action on the first screen." },
      { n: "Tracking that shows the source", l: "Google Analytics, the Meta pixel and conversion events, so you know which posts, ads and pages bring enquiries." },
      { n: "Registered in your name", l: "Domain, hosting and content belong to you, with every login handed over and a short guide for simple edits." },
    ],
    bizIntro:
      "We design websites for every kind of business in Bahrain, from a single clinic or restaurant to a firm with several offices across Manama, Seef and Muharraq.",
    pricing:
      "Our website packages are the same in every country we work in, priced in US dollars, and depend on the size of your catalog. Bahrain has 10% VAT, which you will need to account for if your business is registered. Choose the package that fits, or send us a message and we will recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Bahrain and I'd like a website. Can you tell me which package fits?",
    faq: [
      { q: "How long does it take to build a website in Bahrain?", a: "A business site with a few pages usually takes two to four weeks once your text and photos are ready. Bilingual sites with bookings or many service pages take longer. You receive a written timeline before we begin." },
      { q: "Do you write the English and Arabic or just translate?", a: "We write both. Our team works in Arabic and English, and we ask you to review Bahraini wording and tone before launch so the site sounds like your brand." },
      { q: "Can the website take payments?", a: "It can link to a payment page or online store that accepts BenefitPay, cards and Apple Pay, depending on the provider you use. For a full online shop, see our ecommerce page. We check which providers your business can use first." },
      { q: "Will visitors be able to message me on WhatsApp from the site?", a: "Yes. Every page can carry a WhatsApp button with a ready message, and we track which pages bring the most chats." },
      OWN,
      { q: "Who owns the website after launch?", a: "You do. The domain, hosting and content are in your name with all logins handed over. If you prefer, we keep handling updates and hosting." },
    ],
    links: [
      { href: "/ecommerce-website-bahrain", n: "Ecommerce and Shopify stores in Bahrain", l: "Stores with BenefitPay, cards and Apple Pay." },
      { href: "/seo-agency-bahrain", n: "SEO agency in Bahrain", l: "Get found on Google, Maps and AI search." },
      ...COMMON_LINKS,
      { href: "/services/websites", n: "Website services", l: "How MK7 plans, designs and builds websites." },
    ],
  },

  "seo-agency-bahrain": {
    path: "/seo-agency-bahrain",
    title: "SEO Agency in Bahrain: Google, Maps & AI Search",
    description:
      "SEO for Bahrain businesses: Google Business Profile and Maps, English and Arabic pages, technical fixes and visibility in AI answers, by MK7 Media.",
    eyebrow: "SEO · Bahrain",
    lede: "SEO for businesses in Bahrain: appear on Google, in Google Maps and in AI answers when people search for what you offer, in English and in Arabic.",
    svcName: "SEO in Bahrain",
    svcType: "Search engine optimisation",
    h: {
      h1: ["SEO agency", { t: "for Bahrain.", accent: true }],
      intro: ["In a small market,", "page one is everything."],
      get: ["What SEO in Bahrain", { t: "includes.", accent: true }],
      steps: ["How we work", { t: "on your SEO.", accent: true }],
      pricing: ["How much does SEO", "cost in Bahrain?"],
      faq: ["SEO in Bahrain,", { t: "answered.", accent: true }],
      closer: ["Let's get you found", { t: "across Bahrain.", accent: true }],
    },
    intro: [
      "When someone in Juffair wants a dentist, a company in Seef needs an accountant or a visitor from Saudi Arabia looks for a restaurant near the causeway, they search. Most use Google and Google Maps, and more and more ask ChatGPT or Google's AI answers. Bahrain is small, so a handful of results get nearly all the attention, and a business that is not among them is invisible to most buyers.",
      "We focus on what moves those results. A complete, active Google Business Profile for every branch. Service and area pages written for real Bahrain searches in English and Arabic. Technical fixes so Google can crawl your site properly. Clear, consistent facts that AI assistants can quote. For professional services and finance we also work on trust signals, such as licences, team pages and reviews. And reporting on calls, chats and bookings from search, not a list of keywords.",
      REMOTE,
    ],
    get: [
      { n: "Google Business Profile and Maps", l: "Categories, services, photos, posts and replies to reviews for each branch, so you appear in Maps around Manama, Seef, Juffair, Riffa and Muharraq." },
      { n: "English and Arabic pages", l: "Pages for the searches your competitors ignore, written naturally, in the language your customers actually search in." },
      { n: "Technical SEO", l: "Speed, mobile layout, indexing, redirects, sitemaps and schema checked and fixed, with Search Console in your name." },
      { n: "AI search visibility", l: "Facts, FAQs and structured data that help ChatGPT, Gemini, Copilot and Google's AI answers describe your business correctly." },
      { n: "Trust signals for services and finance", l: "Team, credentials, licences and reviews presented clearly, which matters when clients research before they call." },
      { n: "Monthly report", l: "Rankings, Maps views, calls, WhatsApp clicks and form leads from search, in plain words." },
    ],
    bizIntro:
      "SEO pays off most for businesses people look for by service or area: clinics, restaurants, fintech and professional firms, real estate offices, salons, institutes and online stores across Bahrain.",
    pricing:
      "Our SEO pricing is published and the same in every country: a one-time setup and then a monthly fee, in US dollars. SEO builds over months, so we set expectations before you start.",
    plans: seoPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Bahrain and I'd like help with SEO.",
    faq: [
      { q: "How long before SEO shows results in Bahrain?", a: "Google Business Profile and technical fixes can show changes within a few weeks. Service pages usually need three to six months to rank for competitive searches. A smaller market can mean fewer competing pages, but no one can promise a position." },
      { q: "Should my site be in English, Arabic or both?", a: "English is very widely used in Bahrain, so for many services it comes first, with Arabic alongside. We check search demand in each language before we write." },
      { q: "How do I appear in Google Maps in Bahrain?", a: "A verified Business Profile in the right category, an accurate address or service area, real photos, regular posts, genuine reviews with replies and a website that matches the profile. We set these up and keep them active." },
      { q: "Can SEO work for fintech and professional services?", a: "Yes. These clients research carefully, so clear service pages, credentials and answers to the questions they ask matter more than clever tricks. We write for the decision, not only the click." },
      OWN,
      { q: "Do you guarantee first place on Google?", a: "No. Nobody controls Google's rankings, and guarantees are a warning sign. We commit to the work, transparent reporting and honest advice." },
    ],
    links: [
      { href: "/website-design-bahrain", n: "Website design in Bahrain", l: "A fast bilingual site gives SEO a strong base." },
      { href: "/google-ads-agency-bahrain", n: "Google Ads agency in Bahrain", l: "Paid search while organic rankings grow." },
      ...COMMON_LINKS,
      { href: "/services/seo", n: "SEO services", l: "How MK7 approaches Google, Maps and AI search." },
    ],
  },

  "social-media-marketing-bahrain": {
    path: "/social-media-marketing-bahrain",
    title: "Social Media Marketing in Bahrain: Instagram, Snap, TikTok",
    description:
      "Social media management for Bahrain brands: Instagram, Snapchat and TikTok content in English and Arabic, messages answered and campaigns timed to Bahrain's calendar.",
    eyebrow: "Social media · Bahrain",
    lede: "Content and community management for brands in Bahrain on Instagram, Snapchat and TikTok, in English and Arabic, with campaigns timed to Ramadan, National Day and the busy weekends.",
    svcName: "Social media marketing in Bahrain",
    svcType: "Social media management",
    h: {
      h1: ["Social media marketing", { t: "for Bahrain brands.", accent: true }],
      intro: ["Everyone knows everyone.", "Make your page worth sharing."],
      get: ["What social media", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your accounts.", accent: true }],
      pricing: ["How much does social media", "management cost in Bahrain?"],
      faq: ["Social media in Bahrain,", { t: "answered.", accent: true }],
      closer: ["Let's make your page", { t: "the one they share.", accent: true }],
    },
    intro: [
      "Bahrain is a place where word of mouth moves fast, and it now moves mostly through Instagram, Snapchat, TikTok and WhatsApp. A new cafe in Juffair or a salon in Riffa can be everywhere in a week, or stay unnoticed because the page looks tired. With a compact audience, followers see everything you post, so quality and variety matter more than posting every day.",
      "We plan and produce content that fits Bahrain, in English, Arabic or both. The calendar follows the country: Ramadan and Eid, National Day in December and the weekends when visitors arrive from Saudi Arabia over the causeway. We reply to comments and messages, and we pass real buying conversations to your team so none are lost.",
      REMOTE,
    ],
    get: [
      { n: "A monthly content plan", l: "Posts, Reels, Snaps and stories planned a month ahead around your offers and Bahrain's calendar, approved by you first." },
      { n: "English and Arabic captions", l: "Written by people fluent in both and reviewed with you for Bahraini tone." },
      { n: "Platform by platform", l: "Instagram, Snapchat and TikTok each get the format they reward instead of one post copied everywhere." },
      { n: "Variety for a small audience", l: "Formats and ideas rotated so the same followers do not see the same thing, a real issue in a compact market." },
      { n: "Messages and comments handled", l: "Fast replies to common questions, with buying conversations passed to your team on WhatsApp." },
      { n: "Monthly report", l: "Reach, followers, messages and the posts that brought enquiries, with what changes next month." },
    ],
    bizIntro:
      "Social media matters most for brands chosen by look and reputation: restaurants and cafes, hotels and event venues, salons and clinics, fashion and perfume labels, and real estate.",
    pricing:
      "Our social media management price is published and the same in every country, in US dollars per month. Video content packages are priced separately, and ad budgets for paid reach are paid directly to the platforms.",
    plans: socialPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Bahrain and I'd like help with social media management.",
    faq: [
      { q: "Which social platforms matter most in Bahrain?", a: "Instagram is central for most consumer businesses, with Snapchat, TikTok and WhatsApp all widely used. B2B and finance firms often add LinkedIn. We recommend the two or three that match your customers." },
      { q: "Can you answer our Instagram messages?", a: "Yes. We reply to common questions in your brand's tone and pass serious enquiries to your team, usually on WhatsApp, so nothing is missed." },
      { q: "Do you shoot content in Bahrain?", a: "Our team is in Beirut, so we usually work with footage you or a local photographer shoot, using a shot list we prepare. We edit, write and schedule everything. For bigger productions we can brief a crew in Bahrain." },
      { q: "Should we post in English or Arabic?", a: "English is very widely used alongside Arabic, so many brands post in both. We look at your followers and buyers and test which brings more messages." },
      OWN,
      { q: "How fast will social media bring results?", a: "A consistent, better looking feed and quicker replies usually show within the first two months. Follower and sales growth takes longer and normally needs some paid reach." },
    ],
    links: [
      { href: "/meta-ads-agency-bahrain", n: "Meta ads agency for Bahrain brands", l: "Turn your best content into ads that bring customers." },
      { href: "/whatsapp-marketing-bahrain", n: "WhatsApp marketing in Bahrain", l: "Reply to and track the enquiries your content brings." },
      { href: "/marketing-agency/bahrain", n: "Marketing agency for Bahrain", l: "Everything MK7 does for businesses in Bahrain." },
      { href: "/services/content-social", n: "Content and social services", l: "How MK7 plans and produces social content." },
    ],
  },

  "google-ads-agency-bahrain": {
    path: "/google-ads-agency-bahrain",
    title: "Google Ads Agency in Bahrain: PPC Management",
    description:
      "Google Ads management for Bahrain businesses: Search, Maps, YouTube and Performance Max campaigns in English and Arabic, tracked to calls, chats and sales.",
    eyebrow: "Google Ads · Bahrain",
    lede: "Google Ads for businesses in Bahrain that want calls, WhatsApp chats and enquiries from people already searching, with every dinar of spend tracked to a result.",
    svcName: "Google Ads management in Bahrain",
    svcType: "Pay per click advertising",
    h: {
      h1: ["Google Ads agency", { t: "for Bahrain.", accent: true }],
      intro: ["Be first when Bahrain", "searches for you."],
      get: ["What Google Ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your campaigns.", accent: true }],
      pricing: ["How much do Google Ads", "cost in Bahrain?"],
      faq: ["Google Ads in Bahrain,", { t: "answered.", accent: true }],
      closer: ["Let's turn searches", { t: "into customers.", accent: true }],
    },
    intro: [
      "Google Ads put your business at the top when someone in Bahrain searches for exactly what you offer: a company formation adviser, a dental clinic in Seef, a venue for an event, an English language course. These searches come from people ready to act, so the goal is to win the profitable ones and stop paying for clicks that never turn into customers.",
      "Bahrain is small, so keyword lists and areas have to be tight; there is no room to waste budget on broad terms. We build campaigns with focused keywords in English and Arabic, location targeting for the places you serve, call and WhatsApp assets, and landing pages that match each ad. For banking, fintech and professional services we write ads that build trust, not only clicks. Every campaign is tracked to calls, chats and forms, and reviewed weekly.",
      REMOTE,
    ],
    get: [
      { n: "Search campaigns", l: "Ads on high intent searches, with negative keywords that block job seekers, students and irrelevant clicks." },
      { n: "Maps and local", l: "Location and call assets that bring nearby customers to your branch or phone." },
      { n: "B2B and professional services", l: "Campaigns for finance, legal, consulting and fintech, with lead forms and landing pages built to qualify enquiries." },
      { n: "Performance Max and Shopping", l: "Product feeds and Performance Max campaigns for online stores, optimised for orders." },
      { n: "Conversion tracking", l: "Calls, WhatsApp clicks, forms and purchases tracked in Google Ads and Analytics so bidding learns from real customers." },
      { n: "Weekly optimisation", l: "Search terms, bids and budgets reviewed weekly, with a monthly report on cost per lead and cost per sale." },
    ],
    bizIntro:
      "Google Ads suits services people search for when they need them: clinics, professional and financial firms, event venues, institutes, real estate and online stores.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. Your ad budget is separate and paid directly to Google. We set the starting budget from real search volume in Bahrain.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Google" }),
    waText: "Hi MK7, I'm in Bahrain and I'd like help with Google Ads.",
    faq: [
      { q: "How much should I spend on Google Ads in Bahrain?", a: "It depends on how many people search for your service and what a customer is worth to you. Search volume in a small market can be limited, so we check real numbers first, suggest a starting budget and raise it only while the cost per customer holds." },
      { q: "Should my Google Ads be in English or Arabic?", a: "Often both, in separate ad groups. English is very widely used in Bahrain, particularly for business and professional searches, while Arabic reaches many local customers. Splitting them shows which brings better customers." },
      { q: "Can Google Ads bring WhatsApp leads?", a: "Yes. Ads can send people to a landing page with a WhatsApp button, and we track those clicks as conversions so Google learns which searches bring chats." },
      { q: "Can I reach searchers in Saudi Arabia too?", a: "Yes, if it makes sense for your business. Visitors who cross the causeway often search before they come. We can target them separately so their cost and results are clear. We agree this with you first." },
      OWN,
      { q: "Who owns the Google Ads account?", a: "You do. We create it in your name or work in your existing one, and you keep full access and history if you ever leave." },
    ],
    links: [
      { href: "/meta-ads-agency-bahrain", n: "Meta ads agency for Bahrain brands", l: "Instagram and Facebook ads alongside search." },
      { href: "/seo-agency-bahrain", n: "SEO agency in Bahrain", l: "Rankings that keep working without daily spend." },
      { href: "/marketing-agency/bahrain", n: "Marketing agency for Bahrain", l: "Everything MK7 does for businesses in Bahrain." },
      { href: "/services/google-ads", n: "Google Ads services", l: "How MK7 plans and manages Google campaigns." },
    ],
  },

  "ecommerce-website-bahrain": {
    path: "/ecommerce-website-bahrain",
    title: "Ecommerce Website & Shopify Store Development in Bahrain",
    description:
      "Online stores for Bahrain brands: Shopify and ecommerce sites in English and Arabic with BenefitPay, cards, Apple Pay and WhatsApp orders, by MK7 Media.",
    eyebrow: "Ecommerce · Bahrain",
    lede: "Online stores for brands in Bahrain, on Shopify or a custom build, in English and Arabic, with BenefitPay, cards and Apple Pay at checkout and WhatsApp for the questions shoppers ask first.",
    svcName: "Ecommerce website development in Bahrain",
    svcType: "Ecommerce website and Shopify development",
    h: {
      h1: ["Ecommerce stores", { t: "for Bahrain brands.", accent: true }],
      intro: ["From Instagram orders", "to a store that scales."],
      get: ["What your online", { t: "store includes.", accent: true }],
      steps: ["How we build", { t: "your store.", accent: true }],
      pricing: ["How much does an online", "store cost in Bahrain?"],
      faq: ["Online stores in Bahrain,", { t: "answered.", accent: true }],
      closer: ["Let's put your products", { t: "online properly.", accent: true }],
    },
    intro: [
      "Shoppers in Bahrain are used to paying by phone. BenefitPay is widely used, cards and Apple Pay are expected, and delivery across the island is short, so people notice quickly when a store is slow or checkout is awkward. Many small brands still take orders by message and chase payments by hand. An online store removes that work, as long as it matches how Bahrain pays and what it expects from delivery.",
      "We build stores that do that. Most brands are best on Shopify, which is reliable and easy for your team; some need a custom build. Plan payments early. Shopify Payments is not offered in Bahrain, so stores connect a third-party payment gateway, and we check which providers, and which local payment methods such as BenefitPay, your business can use before building checkout. Bahrain has 10% VAT, which the store can show clearly if you are registered.",
      REMOTE,
    ],
    get: [
      { n: "Shopify or custom build", l: "Shopify for most brands; a custom build when your products or workflow need it. Either way, the store is yours." },
      { n: "BenefitPay, cards and Apple Pay", l: "Checkout through a payment gateway that supports the methods your customers use, where your provider offers them." },
      { n: "English and Arabic store", l: "Product pages, checkout and order emails in both languages with proper right to left layout." },
      { n: "Delivery and WhatsApp", l: "Delivery zones, fees and times, same day options where you can offer them, and a WhatsApp button on product pages." },
      { n: "Tracking for ads", l: "Meta pixel and Conversions API, Snapchat and TikTok pixels, Google Analytics and Ads conversions, so ads learn from real orders." },
      { n: "Training and handover", l: "Your team learns to add products, handle orders and run offers, with every login in your name." },
    ],
    bizIntro:
      "We build stores for fashion and abaya labels, perfume, sweets and gifts, beauty, home goods and food brands with delivery, plus shops moving off Instagram orders.",
    pricing:
      "Our store packages are the same in every country, priced in US dollars, and depend on the size of your catalog. Shopify's monthly plan and payment gateway fees are paid by you directly. Choose the package that fits or ask us to recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Bahrain and I'd like an online store. Can you tell me which package fits?",
    faq: [
      { q: "Can a Shopify store accept BenefitPay in Bahrain?", a: "That depends on the payment gateway. Shopify Payments itself is not offered in Bahrain, so stores use a third-party gateway, and support for BenefitPay varies by provider. We check this before you commit and connect a gateway before launch." },
      { q: "Should I offer cash on delivery in Bahrain?", a: "Some stores do, especially for first orders. It can raise sales but adds failed deliveries. If you offer it, confirming each cash order on WhatsApp before dispatch reduces that a lot, and we can set it up." },
      { q: "Can I sell to customers in Saudi Arabia from a Bahrain store?", a: "Technically yes, and the causeway makes it tempting, but shipping, duties and returns need planning. We usually launch for Bahrain first, then add Saudi delivery once partners and prices are clear." },
      { q: "How long does it take to build an online store?", a: "A Shopify store with a moderate catalog usually takes three to five weeks once products, photos and payment approval are ready. Gateway approval can take longer than the build, so start it first." },
      OWN,
      { q: "Can you run ads for the store after launch?", a: "Yes. We run Meta, Snapchat, TikTok and Google ads for stores in Bahrain, tracked to real orders, including orders confirmed in WhatsApp." },
    ],
    links: [
      { href: "/website-design-bahrain", n: "Website design in Bahrain", l: "Business websites without a store." },
      { href: "/whatsapp-marketing-bahrain", n: "WhatsApp marketing in Bahrain", l: "Confirm orders and answer shoppers on WhatsApp." },
      ...COMMON_LINKS,
      { href: "/services/shopify-development", n: "Shopify development", l: "How MK7 builds and launches Shopify stores." },
    ],
  },

  "whatsapp-marketing-bahrain": {
    path: "/whatsapp-marketing-bahrain",
    title: "WhatsApp Marketing in Bahrain: Business API & Chatbots",
    description:
      "WhatsApp marketing for Bahrain businesses: WhatsApp Business Platform, click-to-WhatsApp ads, English and Arabic chatbots and tracking of chat sales, by MK7 Media.",
    eyebrow: "WhatsApp marketing · Bahrain",
    lede: "In Bahrain, reservations, quotes and orders often close in a chat. We set up the official WhatsApp Business Platform, ads that open a conversation, English and Arabic chatbots and tracking that shows which ad brought each sale.",
    svcName: "WhatsApp marketing in Bahrain",
    svcType: "WhatsApp marketing and automation",
    h: {
      h1: ["WhatsApp marketing", { t: "for Bahrain businesses.", accent: true }],
      intro: ["The deal is agreed", "in the chat."],
      get: ["What WhatsApp", { t: "marketing includes.", accent: true }],
      steps: ["How we set up", { t: "your WhatsApp.", accent: true }],
      pricing: ["How much does WhatsApp", "marketing cost in Bahrain?"],
      faq: ["WhatsApp marketing in Bahrain,", { t: "answered.", accent: true }],
      closer: ["Let's make every chat", { t: "count.", accent: true }],
    },
    intro: [
      "In Bahrain, WhatsApp is where a table is reserved on a Thursday night, a quote is asked for before a meeting and a gift order is confirmed an hour before delivery. People expect a fast answer, and in a small market a slow one is remembered. When chats sit on one person's phone, or replies wait until tomorrow, the customer has already messaged a competitor. And because the sale happens in the chat, ad platforms never see it.",
      "We fix both sides. We set up the official WhatsApp Business Platform with a verified profile, a shared inbox for your team, quick replies and an English and Arabic chatbot that answers common questions and hands buyers to a person. Click-to-WhatsApp ads on Instagram and Facebook bring new chats, and our Meta approved app reports chats that turn into sales back to Meta, so your ads learn who actually buys. Marketing messages go only to customers who opted in, as WhatsApp's rules and Bahrain's Personal Data Protection Law expect.",
      REMOTE,
    ],
    get: [
      { n: "WhatsApp Business Platform", l: "Official API setup, business verification and display name approval, in your own Meta account." },
      { n: "Shared team inbox", l: "Several staff answer from one number, with chats assigned and labelled, never stuck on one phone." },
      { n: "English and Arabic chatbot", l: "Instant answers on menus, prices, opening hours, locations and delivery, then a handover to your team." },
      { n: "Click-to-WhatsApp ads", l: "Instagram and Facebook ads that open a chat with a ready message, aimed at likely buyers in Bahrain." },
      { n: "Chat sales tracked", l: "Our Meta approved app sends confirmed chat sales back to Meta, so you see cost per sale, not just cost per message." },
      { n: "Opt-in broadcasts", l: "Offers and reminders sent with approved templates only to customers who agreed to receive them." },
    ],
    bizIntro:
      "WhatsApp marketing fits any business that sells or books in chat: restaurants and cafes, clinics and salons, hotels and venues, professional services, online stores and real estate offices.",
    pricing:
      "Setup and management are quoted after a short call, because the work depends on your team size, chat volume and whether you need a chatbot. Meta charges WhatsApp conversation fees separately, paid directly to Meta. Click-to-WhatsApp ads use our published monthly ads management fee.",
    faq: [
      { q: "What is the difference between the WhatsApp Business app and the Business Platform?", a: "The free app works on one phone and suits a very small team. The Business Platform (the API) lets several people answer from one number, connects chatbots and CRMs and sends approved template messages. Growing businesses usually need the Platform." },
      { q: "Can the chatbot work in English and Arabic?", a: "Yes. It replies in the language the customer writes in and passes anything it cannot answer to your team. That suits Bahrain, where English is very widely used alongside Arabic." },
      { q: "Can I broadcast offers to all my customers?", a: "Only to customers who agreed to receive them. WhatsApp requires opt-in for marketing messages, and Bahrain's Personal Data Protection Law expects consent for this kind of use. We set up opt-in collection properly." },
      { q: "How can I tell which ad brought a WhatsApp order?", a: "Usually you cannot, because the sale happens inside the chat. Our Meta approved app links each chat to the ad that started it and reports confirmed sales back to Meta, so you can see which ads pay for themselves." },
      OWN,
      { q: "Will WhatsApp block my number?", a: "Numbers get restricted for spam, such as messaging people who never opted in or collecting many blocks. Using approved templates and messaging only opted-in customers keeps your number safe." },
    ],
    links: [
      { href: "/meta-ads-agency-bahrain", n: "Meta ads agency for Bahrain brands", l: "Click-to-WhatsApp ads that bring buying chats." },
      { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales from Meta ads", l: "Which ad did each WhatsApp buyer come from?" },
      { href: "/marketing-agency/bahrain", n: "Marketing agency for Bahrain", l: "Everything MK7 does for businesses in Bahrain." },
      { href: "/services/whatsapp-automation", n: "WhatsApp automation", l: "How MK7 builds WhatsApp chatbots and flows." },
    ],
  },
};
