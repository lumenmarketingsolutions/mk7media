import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes } from "@/lib/prices";

/* Jordan service pages (2026-12-24). Same template as Dubai, Qatar and Kuwait (components/site/dubai-service.tsx).
   Rules: MK7 has no office in Jordan (say so), no client names or numbers, published USD prices from lib/prices.ts only.
   Facts used (same as the vetted /marketing-agency/jordan page): Jordanian dinar (JOD) pegged to the US dollar; general
   sales tax 16% on most goods and services; CliQ instant transfers, cards and cash on delivery; Personal Data Protection
   Law of 2023; Friday-Saturday weekend; Jordan is UTC+3 all year, Beirut UTC+2 in winter and UTC+3 in summer; Shopify
   Payments is not offered in Jordan; Independence Day 25 May; Ramadan/Eid; tourism (Petra, Wadi Rum, Dead Sea, Aqaba).
   Lebanese and Jordanian Arabic are both Levantine dialects. */

export const JORDAN_PAGES = [
  { href: "/marketing-agency/jordan", name: "Marketing agency in Jordan" },
  { href: "/meta-ads-agency-jordan", name: "Meta ads agency for Jordan brands" },
  { href: "/website-design-jordan", name: "Website design in Jordan" },
  { href: "/seo-agency-jordan", name: "SEO agency in Jordan" },
  { href: "/social-media-marketing-jordan", name: "Social media marketing in Jordan" },
  { href: "/google-ads-agency-jordan", name: "Google Ads agency in Jordan" },
  { href: "/ecommerce-website-jordan", name: "Ecommerce and Shopify stores in Jordan" },
  { href: "/whatsapp-marketing-jordan", name: "WhatsApp marketing in Jordan" },
];

export const JORDAN_BUSINESSES = [
  "Restaurants, cafes and bakeries",
  "Clinics, dentists and medical centres",
  "Hotels, tour operators and experiences",
  "Fashion, beauty and online stores",
  "Universities, schools and training centres",
  "Real estate offices and developers",
  "Furniture, home and electronics retailers",
  "Gyms, salons and wellness studios",
  "Car dealers, rental and services",
  "Consultants, law firms and B2B services",
];

export const JORDAN_AREA: ServiceArea = {
  city: "Amman",
  country: "Jordan",
  hub: { href: "/marketing-agency/jordan", name: "Marketing agency for Jordan" },
  pages: JORDAN_PAGES,
  businesses: JORDAN_BUSINESSES,
  inPlace: "in Jordan",
};

const REMOTE =
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We have no office in Jordan and we say so plainly. We work remotely with businesses in Amman, Irbid, Zarqa, Aqaba and Madaba, inside accounts you own, on video calls and on WhatsApp. Jordan keeps the same time as Beirut in summer and is one hour ahead in winter, so our working days overlap almost completely. Our team writes in Arabic and English, and our Levantine Arabic is close to the way your customers speak.";

const OWN = {
  q: "Can an agency based in Lebanon work for a business in Jordan?",
  a: "Yes. Ads, websites, SEO and social media all run online, so the team does not need to be in Amman. Accounts stay in your name, we meet on video calls and reply on WhatsApp, and Jordan is never more than one hour ahead of Beirut. We also plan around your Friday and Saturday weekend.",
};

const COMMON_LINKS = [
  { href: "/marketing-agency/jordan", n: "Marketing agency for Jordan", l: "Everything MK7 does for businesses in Jordan." },
  { href: "/meta-ads-agency-jordan", n: "Meta ads agency for Jordan brands", l: "Facebook and Instagram ads judged on orders and leads." },
  { href: "/blog/hiring-a-marketing-agency-jordan", n: "How to choose a digital marketing agency in Jordan", l: "What to measure, platforms, Arabic and English, budgets and red flags." },
];

export const JORDAN: Record<string, DubaiPage> = {
  "meta-ads-agency-jordan": {
    path: "/meta-ads-agency-jordan",
    title: "Meta Ads Agency for Jordan: Facebook & Instagram Ads",
    description:
      "Facebook and Instagram ads for Jordan brands, in Arabic and English, judged on real orders and leads including WhatsApp sales, managed remotely by MK7 Media.",
    eyebrow: "Meta ads · Jordan",
    lede: "Facebook and Instagram ads for businesses in Jordan, written in Arabic and English and measured by the orders, bookings and leads they bring, including the ones that close on WhatsApp.",
    svcName: "Meta ads management for Jordan brands",
    svcType: "Facebook and Instagram advertising",
    h: {
      h1: ["Meta ads agency", { t: "for Jordan brands.", accent: true }],
      intro: ["Ads judged on orders,", "not on reach."],
      get: ["What Meta ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your ads.", accent: true }],
      pricing: ["How much do Meta ads", "cost in Jordan?"],
      faq: ["Meta ads in Jordan,", { t: "answered.", accent: true }],
      closer: ["Let's make your ads", { t: "bring customers.", accent: true }],
    },
    intro: [
      "Facebook is still one of the biggest platforms in Jordan, and Instagram is where many Amman brands are discovered. Meta ads reach both. The trouble is that many Jordan sales do not happen on a website: a customer sees an ad, sends a message, asks the price and orders on WhatsApp or Messenger with cash on delivery or a CliQ transfer. Meta never sees that order, so it learns to find people who message, not people who buy.",
      "We run Meta campaigns around real results. Creative is made for Reels, stories and the feed in Arabic and English. Audiences are built for Amman and the other governorates, and for travellers abroad if you sell tourism. Campaigns follow Ramadan and Eid, Independence Day, Black Friday and back to school. And our Meta approved app reports chat orders back to Meta, so the ads learn who actually buys.",
      REMOTE,
    ],
    get: [
      { n: "Creative for Reels, stories and feed", l: "Video and image ads in Arabic and English, refreshed often so your audience in Jordan does not tire of them." },
      { n: "Message and lead ads", l: "Ads that open WhatsApp or Messenger with a ready message, or instant forms for clinics, schools and real estate." },
      { n: "Pixel and Conversions API", l: "Website orders and bookings tracked properly, so browser and iOS limits do not hide your results." },
      { n: "Chat sales reported to Meta", l: "Our Meta approved app sends confirmed WhatsApp orders back to Meta and credits the ad that started the chat." },
      { n: "Budgets that make sense", l: "Starting budgets sized to your audience, raised only while cost per order or lead holds." },
      { n: "Weekly reporting", l: "Spend, orders or leads, cost per result and the next creative to test, in plain words." },
    ],
    bizIntro:
      "Meta ads suit businesses that sell visually or through chat: fashion and beauty stores, restaurants and cafes, clinics, gyms and salons, real estate offices, schools and training centres, and hotels and tour operators.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. The Jordanian dinar is pegged to the dollar, so the fee does not move with the exchange rate. Your ad budget is separate and paid directly to Meta.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Meta" }),
    waText: "Hi MK7, I'm in Jordan and I'd like help with Meta ads (Facebook and Instagram).",
    faq: [
      { q: "How much should I spend on Facebook and Instagram ads in Jordan?", a: "Ad costs in Jordan are usually lower than in the Gulf, so a modest daily budget can reach a lot of people. We size your audience, suggest a starting budget and raise it only while cost per order or lead stays where you need it." },
      { q: "My customers order on WhatsApp. Can those sales be tracked?", a: "Yes. Chats are connected to our Meta approved app, and confirmed orders are reported back to Meta and credited to the campaign that started them, so you see cost per order and not only cost per message." },
      { q: "Should my ads be in Arabic or English?", a: "In Amman many people use both. We usually test Arabic and English versions side by side and keep what brings more orders. Arabic copy is written in a natural Levantine tone, not a stiff translation." },
      { q: "Can you target tourists who are planning a trip to Jordan?", a: "Yes. For hotels, tours and experiences we aim ads at people in the countries that send you guests, usually in English and other languages, and send them to booking pages or WhatsApp." },
      OWN,
      { q: "When are the best times to advertise in Jordan?", a: "Ramadan and the weeks before Eid, back to school, Black Friday and the end of year are usually strongest for retail. Tourism has its own seasons in spring and autumn. We plan around your own sales history too." },
    ],
    links: [
      { href: "/whatsapp-marketing-jordan", n: "WhatsApp marketing in Jordan", l: "Handle and track the chats your ads bring." },
      { href: "/social-media-marketing-jordan", n: "Social media marketing in Jordan", l: "Content that feeds your ads." },
      { href: "/blog/click-to-whatsapp-ads", n: "Click to WhatsApp ads", l: "How ads that open a chat work and when to use them." },
      { href: "/marketing-agency/jordan", n: "Marketing agency for Jordan", l: "Everything MK7 does for businesses in Jordan." },
    ],
  },
  "website-design-jordan": {
    path: "/website-design-jordan",
    title: "Website Design in Jordan: Arabic & English Websites",
    description:
      "Website design for Jordan businesses: fast Arabic and English sites with WhatsApp, booking and quote forms, Google Maps and tracking, built remotely by MK7 Media.",
    eyebrow: "Website design · Jordan",
    lede: "Websites for businesses in Jordan that open fast on a phone, read naturally in Arabic and English, and turn visitors into a WhatsApp chat, a booking or an order.",
    svcName: "Website design in Jordan",
    svcType: "Website design and development",
    h: {
      h1: ["Website design", { t: "for Jordan businesses.", accent: true }],
      intro: ["People check your website", "before they call."],
      get: ["What your Jordan", { t: "website includes.", accent: true }],
      steps: ["How we build", { t: "your site.", accent: true }],
      pricing: ["How much does a website", "cost in Jordan?"],
      faq: ["Website design in Jordan,", { t: "answered.", accent: true }],
      closer: ["Let's build a site", { t: "that brings customers.", accent: true }],
    },
    intro: [
      "Many businesses in Jordan still rely on a Facebook page alone. That works until a customer searches on Google, compares you with a competitor that has a clear website, or wants to see prices, location and opening hours without sending a message. A good website answers those questions in seconds, looks trustworthy and puts the next step, a call, a WhatsApp chat or a booking, one tap away.",
      "We build websites for clinics in Abdoun and Shmeisani, restaurants and cafes across Amman, schools and training centres, real estate offices, hotels and tour operators in Aqaba, Wadi Musa and the Dead Sea, and retailers selling across the country. Every site is planned around the action that matters for that business, in the Arabic your local customers use and the English that students, expats and visitors read.",
      REMOTE,
    ],
    get: [
      { n: "Arabic and English from the start", l: "Both languages planned together, with right to left layout done properly for Arabic, not a widget that translates word by word." },
      { n: "Fast on a phone", l: "Pages that load quickly on mobile data, because most visitors in Jordan arrive on a phone from Facebook, Instagram or Google." },
      { n: "WhatsApp, bookings and quotes", l: "WhatsApp buttons with a ready message, booking and quote forms, click to call and directions to you on Google Maps." },
      { n: "Google and AI search ready", l: "Clear headings, titles, descriptions, schema markup and a sitemap, connected to Search Console, so Google, Bing and AI assistants understand the site." },
      { n: "Tracking that shows the source", l: "Google Analytics, the Meta pixel and conversion events, so you know which pages, posts and ads bring enquiries." },
      { n: "Yours to keep", l: "Domain, hosting and every login in your name, with a short training so your team can update text and photos." },
    ],
    bizIntro:
      "We build sites for clinics and medical centres, restaurants and cafes, hotels and tour operators, schools and universities, real estate, retailers and professional firms across Amman, Irbid, Zarqa and Aqaba.",
    pricing:
      "Our website packages are the same in every country we work in, priced in US dollars, and depend on the size of the site. The Jordanian dinar is pegged to the dollar, so the price does not move. Choose the package that fits, or send us a message and we will recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Jordan and I'd like a website. Can you tell me which package fits?",
    faq: [
      { q: "How much does a website cost in Jordan?", a: "Our packages are published above in US dollars and are the same in every country. The price depends on the number of pages or products, the languages and any booking or store features. Domain and hosting costs are paid by you directly." },
      { q: "Do I need a website if I already have a Facebook page?", a: "A Facebook page is good for updates and messages, but it does not rank well on Google, it is hard to compare and you do not own it. A website gives you a page you control, shows up in search and makes your ads and posts convert better." },
      { q: "Can the website be in Arabic and English?", a: "Yes. We plan both languages together with proper right to left layout, and we decide with you which pages need which language. Tourism sites often lead with English; local services often lead with Arabic." },
      { q: "How long does it take to build a website?", a: "A business website usually takes two to four weeks once we have your content and photos. Larger sites and stores take longer, and we give you a timeline before we start." },
      OWN,
      { q: "Will my website show up on Google?", a: "We build every site with clean structure, titles, schema and a sitemap and connect it to Google Search Console, which is the foundation. Ranking for competitive searches in Amman usually also needs ongoing SEO work." },
    ],
    links: [
      { href: "/seo-agency-jordan", n: "SEO agency in Jordan", l: "Get the new site found on Google and Maps." },
      { href: "/ecommerce-website-jordan", n: "Ecommerce and Shopify stores in Jordan", l: "When you need to sell online, not just get enquiries." },
      ...COMMON_LINKS,
      { href: "/services/websites", n: "Websites", l: "How MK7 designs and builds websites." },
    ],
  },
  "seo-agency-jordan": {
    path: "/seo-agency-jordan",
    title: "SEO Agency in Jordan: Google, Maps & AI Search",
    description:
      "SEO for Jordan businesses: Google Business Profile and Maps, Arabic and English pages, technical fixes and visibility in AI answers, remotely by MK7 Media.",
    eyebrow: "SEO · Jordan",
    lede: "SEO for businesses in Jordan: show up on Google, in Google Maps and in AI answers when people in Amman and beyond search for what you offer, in Arabic and in English.",
    svcName: "SEO in Jordan",
    svcType: "Search engine optimisation",
    h: {
      h1: ["SEO agency", { t: "for Jordan businesses.", accent: true }],
      intro: ["Be the answer", "when Jordan searches."],
      get: ["What SEO", { t: "work includes.", accent: true }],
      steps: ["How we grow", { t: "your search traffic.", accent: true }],
      pricing: ["How much does SEO", "cost in Jordan?"],
      faq: ["SEO in Jordan,", { t: "answered.", accent: true }],
      closer: ["Let's get you found", { t: "on Google.", accent: true }],
    },
    intro: [
      "People in Jordan search Google before they choose a clinic, a school, a contractor or a restaurant, and they search in both Arabic and English. Many Jordanian businesses have little or no search presence beyond a Facebook page, so a well built website and an accurate Google Business Profile can win searches that competitors are not even trying for.",
      "Our SEO work covers the basics that bring calls and visits, such as Google Maps, reviews and service pages for each area you serve, and the work that brings people from further away, such as guides in English for medical and tourism visitors. We also make your business easy for AI assistants like ChatGPT and Gemini to describe correctly, as more people ask them for recommendations.",
      REMOTE,
    ],
    get: [
      { n: "Google Business Profile and Maps", l: "Categories, services, photos, hours and posts set up properly for each branch, so you appear in Maps for nearby searches." },
      { n: "Arabic and English pages", l: "Service and area pages written for how people actually search in Jordan, in both languages, without stuffing keywords." },
      { n: "Technical SEO", l: "Speed, mobile layout, indexing, redirects, sitemaps and schema checked and fixed, with Search Console in your name." },
      { n: "AI search visibility", l: "Facts, FAQs and structured data that help ChatGPT, Gemini, Copilot and Google's AI answers describe your business correctly." },
      { n: "Helpful content", l: "Guides that answer the questions customers ask before choosing, linked to the right service pages." },
      { n: "Monthly report", l: "Rankings, Maps views, calls, WhatsApp clicks and form leads from search, in plain words." },
    ],
    bizIntro:
      "SEO pays off most for businesses people look for by service or area: clinics and dentists, hotels and tours, schools and training centres, contractors, real estate, restaurants and online stores across Jordan.",
    pricing:
      "Our SEO pricing is published and the same in every country: a one-time setup and then a monthly fee, in US dollars. SEO builds over months, so we agree what to expect before you start.",
    plans: seoPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Jordan and I'd like help with SEO.",
    faq: [
      { q: "How long does SEO take to work in Jordan?", a: "Google Maps and profile fixes can show results within weeks. Ranking new pages for competitive searches usually takes three to six months. Searches in Jordan are often less competitive than in the Gulf, which helps." },
      { q: "Should my SEO be in Arabic or English?", a: "Usually both. Many people in Amman search in English for services and in Arabic for local needs, and visitors from abroad search in English. We check what people actually search for your service before deciding." },
      { q: "Do you help with Google reviews?", a: "We set up a simple way to ask happy customers for reviews and reply to them properly. We never buy or fake reviews, which breaks Google's rules and can get your profile suspended." },
      { q: "Can SEO bring medical or tourism visitors from abroad?", a: "Yes. Jordan attracts patients and travellers from other countries, and they research online first. English guides and service pages that answer their questions can bring enquiries that ads would cost more to reach." },
      OWN,
      { q: "What is AI search visibility?", a: "More people ask ChatGPT, Gemini or Google's AI answers for recommendations. We make sure the facts about your business are clear and consistent across your site and profiles, so these tools can describe you correctly." },
    ],
    links: [
      { href: "/website-design-jordan", n: "Website design in Jordan", l: "A fast site is the base for SEO." },
      { href: "/google-ads-agency-jordan", n: "Google Ads agency in Jordan", l: "Paid search while SEO builds." },
      ...COMMON_LINKS,
      { href: "/services/seo", n: "SEO services", l: "How MK7 approaches SEO and AI search." },
    ],
  },
  "social-media-marketing-jordan": {
    path: "/social-media-marketing-jordan",
    title: "Social Media Marketing in Jordan: Content & Management",
    description:
      "Social media management for Jordan businesses: Instagram, Facebook and TikTok content in Arabic and English, replies and monthly reports, remotely by MK7 Media.",
    eyebrow: "Social media · Jordan",
    lede: "Social media management for businesses in Jordan: content people stop for on Instagram, Facebook and TikTok, in Arabic and English, with messages answered and results reported.",
    svcName: "Social media marketing in Jordan",
    svcType: "Social media management",
    h: {
      h1: ["Social media marketing", { t: "for Jordan businesses.", accent: true }],
      intro: ["Posting is easy.", "Being remembered is not."],
      get: ["What social media", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your accounts.", accent: true }],
      pricing: ["How much does social media", "management cost in Jordan?"],
      faq: ["Social media in Jordan,", { t: "answered.", accent: true }],
      closer: ["Let's make your feed", { t: "worth following.", accent: true }],
    },
    intro: [
      "In Jordan, Facebook, Instagram and TikTok are where people discover new places to eat, compare clinics and salons and find shops to buy from. Most businesses post, but many post the same designed flyer everywhere, reply to messages late and have no idea which posts brought customers. People scroll past.",
      "We plan content around what your customers in Jordan care about, film and design it for each platform, write captions in natural Arabic and English, and answer comments and messages quickly. Each month we show what brought enquiries and change the plan around it. When a post works, we can turn it into an ad that reaches the right people in Amman and beyond.",
      REMOTE,
    ],
    get: [
      { n: "Monthly content plan", l: "Posts, Reels and stories planned around your offers, seasons and what your audience responds to." },
      { n: "Arabic and English captions", l: "Written in a natural tone for Jordan, with the language chosen per audience and post." },
      { n: "Instagram, Facebook and TikTok", l: "Each platform gets the format it rewards instead of one post copied everywhere." },
      { n: "Comments and messages handled", l: "Fast replies to common questions, with buying conversations passed to your team on WhatsApp." },
      { n: "Paid reach when it counts", l: "Your best posts turned into proper ads aimed at the right people in Jordan, not a random boost." },
      { n: "Monthly report", l: "Reach, followers, messages and the posts that brought enquiries, with what changes next month." },
    ],
    bizIntro:
      "Social media matters most for businesses chosen by look, taste and reputation: restaurants, cafes and bakeries, salons, gyms and clinics, fashion and beauty brands, hotels and tours, and events.",
    pricing:
      "Our social media management price is published and the same in every country, in US dollars per month. Video content packages are priced separately, and ad budgets for paid reach are paid directly to the platforms.",
    plans: socialPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Jordan and I'd like help with social media management.",
    faq: [
      { q: "Which platforms matter most in Jordan?", a: "Facebook and Instagram reach the widest audience for most businesses, and TikTok is strong for younger customers and discovery. LinkedIn matters for B2B and recruitment. We focus on two or three platforms rather than spreading thin." },
      { q: "Who films the content if you are in Beirut?", a: "We plan the shoot and give your team a simple shot list, or we work with a local photographer or creator you choose. Your team can also film on a phone with our guidance. We do the editing, design and captions." },
      { q: "How often will you post?", a: "It depends on the plan, usually several posts and stories a week plus Reels. Consistency matters more than volume, so we agree a rhythm you can keep." },
      { q: "Do you answer messages and comments?", a: "Yes, for common questions such as prices, hours and location. Buying conversations go to your team on WhatsApp, so a person closes the sale." },
      OWN,
      { q: "Will you use bought followers?", a: "Never. Bought followers and engagement hurt reach and trust. We grow accounts with content and targeted ads, and report on enquiries, not vanity numbers." },
    ],
    links: [
      { href: "/meta-ads-agency-jordan", n: "Meta ads agency for Jordan brands", l: "Turn your best posts into ads." },
      { href: "/whatsapp-marketing-jordan", n: "WhatsApp marketing in Jordan", l: "Answer and track the chats your posts bring." },
      { href: "/marketing-agency/jordan", n: "Marketing agency for Jordan", l: "Everything MK7 does for businesses in Jordan." },
      { href: "/services/content-social", n: "Content and social media", l: "How MK7 runs social media accounts." },
    ],
  },
  "google-ads-agency-jordan": {
    path: "/google-ads-agency-jordan",
    title: "Google Ads Agency in Jordan: Search, Maps & YouTube",
    description:
      "Google Ads for Jordan businesses: search, Maps and YouTube campaigns in Arabic and English, tracked to calls, bookings and sales, managed remotely by MK7 Media.",
    eyebrow: "Google Ads · Jordan",
    lede: "Google Ads for businesses in Jordan: appear when people search for what you offer, in Arabic and English, and pay for calls, bookings and sales rather than clicks alone.",
    svcName: "Google Ads management in Jordan",
    svcType: "Search engine marketing",
    h: {
      h1: ["Google Ads agency", { t: "for Jordan businesses.", accent: true }],
      intro: ["Show up at the moment", "they are ready to buy."],
      get: ["What Google Ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your campaigns.", accent: true }],
      pricing: ["How much do Google Ads", "cost in Jordan?"],
      faq: ["Google Ads in Jordan,", { t: "answered.", accent: true }],
      closer: ["Let's turn searches", { t: "into customers.", accent: true }],
    },
    intro: [
      "When someone in Amman searches for a dentist, a training course, an apartment or an AC repair, they usually call or message one of the first results. Google Ads puts you there. Done badly, it also wastes money on broad keywords, clicks from the wrong city and searches that will never buy.",
      "We build Google campaigns around the searches that bring business, in Arabic and English, with the right locations, negative keywords and ads that answer the question in the search. Calls, WhatsApp clicks, forms and purchases are tracked, so we optimise for customers rather than clicks. For tourism and medical businesses, we can also reach people abroad who are planning a trip to Jordan.",
      REMOTE,
    ],
    get: [
      { n: "Search campaigns", l: "Arabic and English keywords chosen for buying intent, with negative keywords that block wasted clicks." },
      { n: "Location targeting", l: "Ads shown where you can serve, by governorate or radius, or to travellers abroad for tourism and medical businesses." },
      { n: "Maps and calls", l: "Location assets and call ads linked to your Google Business Profile, for businesses customers visit or phone." },
      { n: "YouTube and Performance Max", l: "Video and shopping campaigns when they fit your goals, never switched on by default." },
      { n: "Conversion tracking", l: "Calls, forms, WhatsApp clicks and sales tracked in Google Ads and Analytics, in accounts you own." },
      { n: "Monthly report", l: "Spend, leads or sales, cost per result and the search terms that worked, in plain words." },
    ],
    bizIntro:
      "Google Ads works best for services people search for: clinics and dentists, schools and courses, real estate, contractors and maintenance, car services, law firms, hotels and tours, and online stores.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. The ad budget is separate and paid directly to Google. Click costs in Jordan are often lower than in the Gulf, so we suggest a starting budget after checking your keywords.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Google" }),
    waText: "Hi MK7, I'm in Jordan and I'd like help with Google Ads.",
    faq: [
      { q: "How much does Google Ads cost in Jordan?", a: "You pay our monthly management fee, published above, plus your ad budget paid directly to Google. Click prices depend on the keyword and competition, and are often lower in Jordan than in the Gulf. We estimate a starting budget after keyword research." },
      { q: "Should I run Google Ads in Arabic or English?", a: "Usually both, as separate ad groups. Many people in Amman search for services in English, while others search in Arabic or a mix. We check real search data for your service before deciding." },
      { q: "Google Ads or Meta ads: which is better in Jordan?", a: "Google catches people already searching, which suits services and urgent needs. Meta creates demand, which suits products, food, fashion and events. Many businesses use both, and we can tell you where to start." },
      { q: "Can you track phone calls and WhatsApp clicks?", a: "Yes. Calls from ads, calls from your site, WhatsApp clicks and forms are all set up as conversions, so the campaigns learn from real enquiries." },
      OWN,
      { q: "Do I own the Google Ads account?", a: "Yes. The account, billing and data stay in your name, and we work inside it with access you can remove at any time." },
    ],
    links: [
      { href: "/seo-agency-jordan", n: "SEO agency in Jordan", l: "Rank without paying for every click." },
      { href: "/website-design-jordan", n: "Website design in Jordan", l: "Landing pages that turn ad clicks into enquiries." },
      ...COMMON_LINKS,
      { href: "/services/google-ads", n: "Google Ads management", l: "How MK7 runs Google Ads." },
    ],
  },
  "ecommerce-website-jordan": {
    path: "/ecommerce-website-jordan",
    title: "Ecommerce Website & Shopify Stores in Jordan",
    description:
      "Online stores for Jordan brands: Shopify in Arabic and English, cards, CliQ and cash on delivery, delivery across Jordan and ad tracking, built by MK7 Media.",
    eyebrow: "Ecommerce · Jordan",
    lede: "Online stores for brands in Jordan: Shopify in Arabic and English, checkout with the payment options your customers trust, clear delivery and tracking ready for ads.",
    svcName: "Ecommerce website development in Jordan",
    svcType: "Ecommerce website development",
    h: {
      h1: ["Ecommerce and Shopify stores", { t: "for Jordan brands.", accent: true }],
      intro: ["From Messenger orders", "to a real store."],
      get: ["What your Jordan", { t: "store includes.", accent: true }],
      steps: ["How we build", { t: "your store.", accent: true }],
      pricing: ["How much does an online store", "cost in Jordan?"],
      faq: ["Online stores in Jordan,", { t: "answered.", accent: true }],
      closer: ["Let's open your store", { t: "to all of Jordan.", accent: true }],
    },
    intro: [
      "Many Jordan brands start by taking orders on Facebook, Instagram and WhatsApp. It works until messages pile up, prices are asked a hundred times a day and stock gets mixed up. An online store handles the routine orders on its own, shows prices, sizes and delivery clearly, and gives your ads a place where sales can be tracked.",
      "We build Shopify stores in Arabic and English for Jordan brands. Shopify Payments is not offered in Jordan, so we connect a payment gateway that supports Jordanian businesses for cards, and set up cash on delivery and CliQ transfers where you want them, with clear rules for each. Prices show in Jordanian dinars, with the 16% general sales tax handled the way your accountant advises. Delivery areas and fees cover Amman and the other governorates.",
      REMOTE,
    ],
    get: [
      { n: "Shopify store setup", l: "Theme, products, variants, collections, discounts and order emails, set up in your own Shopify account." },
      { n: "Payments for Jordan", l: "A card gateway that supports Jordanian businesses, plus cash on delivery and CliQ transfer options with clear instructions." },
      { n: "Arabic and English store", l: "Product pages, checkout and order emails in both languages with proper right to left layout." },
      { n: "Delivery and WhatsApp", l: "Delivery areas, fees and times across the governorates, plus a WhatsApp button and order confirmation." },
      { n: "Tracking for ads", l: "Meta pixel and Conversions API, TikTok pixel, Google Analytics and Ads conversions, so ads learn from real orders." },
      { n: "Training and handover", l: "Your team learns to add products, handle orders and run offers, with every login in your name." },
    ],
    bizIntro:
      "We build stores for fashion and abaya labels, beauty and skincare, perfume, sweets and bakeries with delivery, home and furniture, electronics accessories and gifts. One example is mkatelier.club, our own brand.",
    pricing:
      "Our store packages are the same in every country, priced in US dollars, and depend on the size of your catalog. Shopify's monthly plan and payment gateway fees are paid by you directly. Choose the package that fits or ask us to recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Jordan and I'd like an online store. Can you tell me which package fits?",
    faq: [
      { q: "Does Shopify work in Jordan?", a: "Yes. You can run a Shopify store from Jordan. Shopify Payments itself is not offered there, so card payments go through a third-party gateway that supports Jordanian businesses. We confirm which ones your business can use before launch." },
      { q: "Should I offer cash on delivery?", a: "Most Jordan stores do, because many shoppers still prefer it, especially for a first order. It raises sales but adds failed deliveries, so we set up a WhatsApp confirmation before dispatch." },
      { q: "Can customers pay by CliQ?", a: "Yes. We can add CliQ transfer as a payment option with clear instructions and a step to confirm the payment before the order ships." },
      { q: "How long does it take to build an online store?", a: "A Shopify store with a moderate catalog usually takes three to five weeks once products, photos and payment approval are ready. Gateway approval can take longer than the build, so start it first." },
      OWN,
      { q: "Can you run ads for the store after launch?", a: "Yes. We run Meta, TikTok and Google ads for Jordan stores, tracked to real orders, including orders confirmed on WhatsApp." },
    ],
    links: [
      { href: "/blog/sell-online-in-jordan", n: "How to start selling online in Jordan", l: "Store, CliQ, cash on delivery, sales tax and delivery." },
      { href: "/website-design-jordan", n: "Website design in Jordan", l: "Business websites without a store." },
      { href: "/whatsapp-marketing-jordan", n: "WhatsApp marketing in Jordan", l: "Confirm orders and answer shoppers on WhatsApp." },
      ...COMMON_LINKS,
      { href: "/services/shopify-development", n: "Shopify development", l: "How MK7 builds and launches Shopify stores." },
    ],
  },
  "whatsapp-marketing-jordan": {
    path: "/whatsapp-marketing-jordan",
    title: "WhatsApp Marketing in Jordan: Business API & Chatbots",
    description:
      "WhatsApp marketing for Jordan businesses: WhatsApp Business Platform, click-to-WhatsApp ads, Arabic and English chatbots and tracking of chat sales, by MK7 Media.",
    eyebrow: "WhatsApp marketing · Jordan",
    lede: "In Jordan, many customers ask before they buy. We set up the official WhatsApp Business Platform, ads that open a chat, Arabic and English chatbots and tracking that shows which ad brought each sale.",
    svcName: "WhatsApp marketing in Jordan",
    svcType: "WhatsApp marketing and automation",
    h: {
      h1: ["WhatsApp marketing", { t: "for Jordan businesses.", accent: true }],
      intro: ["Most sales start", "with a question."],
      get: ["What WhatsApp", { t: "marketing includes.", accent: true }],
      steps: ["How we set up", { t: "your WhatsApp.", accent: true }],
      pricing: ["How much does WhatsApp", "marketing cost in Jordan?"],
      faq: ["WhatsApp marketing in Jordan,", { t: "answered.", accent: true }],
      closer: ["Let's make every chat", { t: "count.", accent: true }],
    },
    intro: [
      "WhatsApp is how people in Jordan talk to businesses. A customer sees a post or an ad, asks about the price, the size, the appointment time or delivery, and decides in the chat. When replies are slow or chats sit on one employee's phone, customers move on. And because the sale happens in a chat, ad platforms never see it.",
      "We set up the official WhatsApp Business Platform with a verified profile, a shared inbox for your team, quick replies and an Arabic and English chatbot that answers common questions and hands buyers to a person. Click-to-WhatsApp ads on Facebook and Instagram bring new chats, and our Meta approved app reports chats that become sales back to Meta. Marketing messages go only to customers who opted in, as WhatsApp's rules and Jordan's Personal Data Protection Law expect.",
      REMOTE,
    ],
    get: [
      { n: "WhatsApp Business Platform", l: "Official API setup, business verification and display name approval, in your own Meta account." },
      { n: "Shared team inbox", l: "Several staff answer from one number, with chats assigned and labelled, never stuck on one phone." },
      { n: "Arabic and English chatbot", l: "Instant answers on prices, branches, appointments, delivery and opening hours, then a handover to your team." },
      { n: "Click-to-WhatsApp ads", l: "Facebook and Instagram ads that open a chat with a ready message, aimed at likely buyers in Jordan." },
      { n: "Chat sales tracked", l: "Our Meta approved app sends confirmed chat sales back to Meta, so you see cost per order, not just cost per message." },
      { n: "Opt-in broadcasts", l: "Offers and reminders sent with approved templates only to customers who agreed to receive them." },
    ],
    bizIntro:
      "WhatsApp marketing fits any business that sells or books in chat: clinics and dentists, restaurants and bakeries, online stores, schools and training centres, real estate offices, hotels and tour operators.",
    pricing:
      "Setup and management are quoted after a short call, because the work depends on your team size, chat volume and whether you need a chatbot. Meta charges WhatsApp conversation fees separately, paid directly to Meta. Click-to-WhatsApp ads use our published monthly ads management fee.",
    waText: "Hi MK7, I'm in Jordan and I'd like help with WhatsApp marketing.",
    faq: [
      { q: "What is the difference between the WhatsApp Business app and the Business Platform?", a: "The free app works on one phone and suits a very small team. The Business Platform (the API) lets several people answer from one number, connects chatbots and CRMs and sends approved template messages. Most growing businesses in Jordan need the Platform." },
      { q: "Can the chatbot answer in Arabic?", a: "Yes. It replies in Arabic or English depending on how the customer writes, and passes anything it cannot answer to your team." },
      { q: "Can I send offers to all my customers?", a: "Only to customers who agreed to receive them. WhatsApp requires opt-in for marketing messages and restricts numbers that spam, and Jordan's Personal Data Protection Law expects consent. We set up opt-in collection properly." },
      { q: "How can I tell which ad brought a WhatsApp order?", a: "Usually you cannot, because the sale happens inside the chat. Our Meta approved app links each chat to the ad that started it and reports confirmed sales back to Meta, so you can see which ads pay for themselves." },
      OWN,
      { q: "Can WhatsApp send appointment reminders?", a: "Yes. Clinics, salons and training centres can send booking confirmations and reminders with approved templates, which cuts no-shows." },
    ],
    links: [
      { href: "/meta-ads-agency-jordan", n: "Meta ads agency for Jordan brands", l: "Click-to-WhatsApp ads that bring buying chats." },
      { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales from Meta ads", l: "Which ad did each WhatsApp buyer come from?" },
      { href: "/marketing-agency/jordan", n: "Marketing agency for Jordan", l: "Everything MK7 does for businesses in Jordan." },
      { href: "/services/whatsapp-automation", n: "WhatsApp automation", l: "How MK7 builds WhatsApp chatbots and flows." },
    ],
  },
};
