import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes } from "@/lib/prices";

/* Saudi Arabia service pages (2026-12-24). Same template as Dubai, Qatar, Kuwait, Jordan, Iraq (components/site/dubai-service.tsx).
   Existing hand-built Saudi pages are kept and linked, not duplicated: /meta-ads-agency-saudi-arabia,
   /shopify-developer-saudi-arabia (covers ecommerce, so no separate ecommerce page here), /snapchat-ads-saudi-arabia.
   Rules: MK7 has no office in Saudi Arabia (say so), no client names or numbers, published USD prices from lib/prices.ts only.
   Facts used (same as the vetted /marketing-agency/saudi-arabia hub): SAR prices including 15% VAT; mada, Apple Pay,
   STC Pay, Tabby and Tamara at checkout; Personal Data Protection Law; Mawthooq licence for paid influencers; Friday-Saturday
   weekend; Ramadan, Eid, Saudi National Day, Founding Day, White Friday, Riyadh Season; Arabic-first search on phones;
   Saudi Arabia is UTC+3 all year, Beirut UTC+2 in winter and UTC+3 in summer. */

export const SAUDI_PAGES = [
  { href: "/marketing-agency/saudi-arabia", name: "Marketing agency in Saudi Arabia" },
  { href: "/meta-ads-agency-saudi-arabia", name: "Meta ads agency for Saudi brands" },
  { href: "/website-design-saudi-arabia", name: "Website design in Saudi Arabia" },
  { href: "/seo-agency-saudi-arabia", name: "SEO agency in Saudi Arabia" },
  { href: "/social-media-marketing-saudi-arabia", name: "Social media marketing in Saudi Arabia" },
  { href: "/google-ads-agency-saudi-arabia", name: "Google Ads agency in Saudi Arabia" },
  { href: "/shopify-developer-saudi-arabia", name: "Shopify stores for Saudi brands" },
  { href: "/whatsapp-marketing-saudi-arabia", name: "WhatsApp marketing in Saudi Arabia" },
];

export const SAUDI_BUSINESSES = [
  "Online stores and Shopify brands",
  "Perfume, oud and abaya labels",
  "Restaurants, cafes and coffee roasters",
  "Clinics, dentists and aesthetic centres",
  "Real estate developers and brokers",
  "Training centres and private schools",
  "Salons, spas and gyms",
  "Events, hospitality and entertainment",
  "Car services, rental and dealers",
  "Contractors, B2B suppliers and consultants",
];

export const SAUDI_AREA: ServiceArea = {
  city: "Riyadh",
  country: "Saudi Arabia",
  hub: { href: "/marketing-agency/saudi-arabia", name: "Marketing agency for Saudi Arabia" },
  pages: SAUDI_PAGES,
  businesses: SAUDI_BUSINESSES,
  inPlace: "in Saudi Arabia",
};

const REMOTE =
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We have no office in Saudi Arabia and we say so plainly. We work remotely with businesses in Riyadh, Jeddah, Dammam, Khobar, Makkah and Madinah, inside accounts you own, on video calls and on WhatsApp. Saudi Arabia keeps the same time as Beirut in summer and is one hour ahead in winter, so our working days overlap almost completely, and our team works in Arabic and English.";

const OWN = {
  q: "Can an agency based in Lebanon work for a business in Saudi Arabia?",
  a: "Yes. Websites, SEO, ads and social media all run online, so the team does not need to be in Riyadh or Jeddah. Accounts stay in your name, we meet on video calls and reply on WhatsApp, and Saudi Arabia is never more than one hour ahead of Beirut. We plan launches around your Friday and Saturday weekend.",
};

const COMMON_LINKS = [
  { href: "/marketing-agency/saudi-arabia", n: "Marketing agency for Saudi Arabia", l: "Everything MK7 does for businesses in Saudi Arabia." },
  { href: "/meta-ads-agency-saudi-arabia", n: "Meta ads agency for Saudi brands", l: "Facebook and Instagram ads judged on real sales." },
];

export const SAUDI: Record<string, DubaiPage> = {
  "website-design-saudi-arabia": {
    path: "/website-design-saudi-arabia",
    title: "Website Design in Saudi Arabia: Arabic-First Websites",
    description:
      "Website design for Saudi businesses: fast Arabic-first sites with English, WhatsApp, booking forms, Google Maps and tracking, built remotely by MK7 Media.",
    eyebrow: "Website design · Saudi Arabia",
    lede: "Arabic-first websites for businesses in Saudi Arabia that load fast on a phone, look as good as your brand and turn visitors into a WhatsApp chat, a booking or an order.",
    svcName: "Website design in Saudi Arabia",
    svcType: "Website design and development",
    h: {
      h1: ["Website design", { t: "for Saudi businesses.", accent: true }],
      intro: ["Saudi customers search in Arabic.", "Your site should answer in Arabic."],
      get: ["What your Saudi", { t: "website includes.", accent: true }],
      steps: ["How we build", { t: "your site.", accent: true }],
      pricing: ["How much does a website", "cost in Saudi Arabia?"],
      faq: ["Website design in Saudi Arabia,", { t: "answered.", accent: true }],
      closer: ["Let's build a site", { t: "worthy of your brand.", accent: true }],
    },
    intro: [
      "Most Saudi customers find a business on a phone, often from Snapchat, TikTok, Instagram or a Google search in Arabic. Many websites still treat Arabic as an afterthought: a translated copy of an English site, with broken right to left layout and the WhatsApp number buried in the footer. Visitors notice, and they leave for a competitor whose site feels made for them.",
      "We build websites Arabic-first, with English where your customers need it. Each site is planned around the action that matters, a booking for a clinic, a quote for a contractor, a visit for a restaurant, an enquiry for a developer, and puts it one tap away. We build for Riyadh, Jeddah, the Eastern Province and nationwide brands, and we set up tracking so you can see which posts and ads bring customers.",
      REMOTE,
    ],
    get: [
      { n: "Arabic-first design", l: "Layouts designed right to left from the start, with English pages planned alongside, not bolted on." },
      { n: "Fast on a phone", l: "Pages that load quickly on mobile, for visitors coming from Snapchat, TikTok, Instagram and Google." },
      { n: "WhatsApp, bookings and quotes", l: "WhatsApp buttons with a ready message, booking and quote forms, click to call and directions on Google Maps." },
      { n: "Google and AI search ready", l: "Clear headings, titles, descriptions, schema markup and a sitemap, connected to Search Console, so Google, Bing and AI assistants understand the site." },
      { n: "Tracking and consent", l: "Google Analytics, the Meta, Snapchat and TikTok pixels and conversion events, set up with consent in line with the Personal Data Protection Law." },
      { n: "Yours to keep", l: "Domain, hosting and every login in your name, with a short training so your team can update text and photos." },
    ],
    bizIntro:
      "We build sites for clinics and aesthetic centres, restaurants and coffee brands, real estate developers, training centres, contractors and B2B suppliers, events and hospitality, and retail brands across the kingdom.",
    pricing:
      "Our website packages are the same in every country we work in, priced in US dollars, and depend on the size of the site. Choose the package that fits, or send us a message and we will recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Saudi Arabia and I'd like a website. Can you tell me which package fits?",
    faq: [
      { q: "How much does a website cost in Saudi Arabia?", a: "Our packages are published above in US dollars and are the same in every country. The price depends on the number of pages or products, the languages and any booking or store features. Domain and hosting costs are paid by you directly." },
      { q: "Should my website be in Arabic or English?", a: "For most Saudi businesses, Arabic first. Most customers search and browse in Arabic. English pages help with expats, B2B buyers and international visitors, and we decide together which pages need both." },
      { q: "Do you build online stores too?", a: "Yes. For stores we usually build on Shopify with mada, Apple Pay, STC Pay and buy now pay later at checkout. See our Shopify page for Saudi brands for details." },
      { q: "How long does it take to build a website?", a: "A business website usually takes two to four weeks once we have your content and photos. Larger sites take longer, and we give you a timeline before we start." },
      OWN,
      { q: "Will my website show up on Google?", a: "We build every site with clean structure, titles, schema and a sitemap and connect it to Google Search Console, which is the foundation. Ranking for competitive Arabic searches in Riyadh or Jeddah usually also needs ongoing SEO work." },
    ],
    links: [
      { href: "/seo-agency-saudi-arabia", n: "SEO agency in Saudi Arabia", l: "Get the new site found on Google and Maps." },
      { href: "/shopify-developer-saudi-arabia", n: "Shopify stores for Saudi brands", l: "When you need to sell online, not just get enquiries." },
      ...COMMON_LINKS,
      { href: "/services/websites", n: "Websites", l: "How MK7 designs and builds websites." },
    ],
  },
  "seo-agency-saudi-arabia": {
    path: "/seo-agency-saudi-arabia",
    title: "SEO Agency in Saudi Arabia: Arabic SEO, Maps & AI Search",
    description:
      "Arabic SEO for Saudi businesses: Google Business Profile and Maps, Arabic and English pages, technical fixes and visibility in AI answers, by MK7 Media.",
    eyebrow: "SEO · Saudi Arabia",
    lede: "SEO for businesses in Saudi Arabia: rank in Arabic on Google, appear in Google Maps in your city, and be described correctly when people ask AI assistants for recommendations.",
    svcName: "SEO in Saudi Arabia",
    svcType: "Search engine optimisation",
    h: {
      h1: ["SEO agency", { t: "for Saudi businesses.", accent: true }],
      intro: ["The search is in Arabic.", "So is the work."],
      get: ["What SEO", { t: "work includes.", accent: true }],
      steps: ["How we grow", { t: "your search traffic.", accent: true }],
      pricing: ["How much does SEO", "cost in Saudi Arabia?"],
      faq: ["SEO in Saudi Arabia,", { t: "answered.", accent: true }],
      closer: ["Let's get you found", { t: "in Arabic.", accent: true }],
    },
    intro: [
      "Saudi customers search in Arabic first, and they search the way they speak: mixing formal Arabic, Saudi words and sometimes English brand names. Many sites target only English keywords or translate them literally, and miss the searches that bring customers. Arabic SEO is its own job, from keyword research to how pages are written and structured.",
      "Our SEO work covers Google Maps and reviews for each branch, Arabic service and city pages written for real searches in Riyadh, Jeddah, Dammam and beyond, the technical basics that let Google read Arabic pages properly, and guides that answer what buyers ask. We also make your business easy for AI assistants like ChatGPT and Gemini to describe correctly.",
      REMOTE,
    ],
    get: [
      { n: "Arabic keyword research", l: "The words Saudi customers actually type, including dialect and mixed Arabic and English searches." },
      { n: "Google Business Profile and Maps", l: "Categories, services, photos, hours and posts set up properly for each branch and city." },
      { n: "Arabic and English pages", l: "Service and city pages written for people first, with right to left structure Google reads correctly." },
      { n: "Technical SEO", l: "Speed, mobile layout, indexing, hreflang for Arabic and English, sitemaps and schema, with Search Console in your name." },
      { n: "AI search visibility", l: "Facts, FAQs and structured data that help ChatGPT, Gemini, Copilot and Google's AI answers describe your business correctly." },
      { n: "Monthly report", l: "Rankings, Maps views, calls, WhatsApp clicks and leads from search, in plain words." },
    ],
    bizIntro:
      "SEO pays off most for businesses people look for by service or city: clinics, contractors, real estate, training centres, restaurants, B2B suppliers and online stores across the kingdom.",
    pricing:
      "Our SEO pricing is published and the same in every country: a one-time setup and then a monthly fee, in US dollars. SEO builds over months, so we agree what to expect before you start.",
    plans: seoPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Saudi Arabia and I'd like help with SEO.",
    faq: [
      { q: "How long does SEO take in Saudi Arabia?", a: "Google Maps and profile fixes can show results within weeks. Ranking new Arabic pages for competitive searches in Riyadh or Jeddah usually takes three to six months, sometimes longer in crowded sectors." },
      { q: "Is Arabic SEO different from English SEO?", a: "Yes. Arabic has more spelling variants, dialect words and mixed searches, and pages need correct right to left structure and language tags. Translating English keywords literally usually misses what people search." },
      { q: "Do you help with Google reviews?", a: "We set up a simple way to ask happy customers for reviews and reply to them properly. We never buy or fake reviews, which breaks Google's rules and can get your profile suspended." },
      { q: "Can you do SEO for several cities?", a: "Yes. We build a profile for each branch and city pages with useful local information, not copies with the city name swapped, which Google treats as thin content." },
      OWN,
      { q: "What is AI search visibility?", a: "More people ask ChatGPT, Gemini or Google's AI answers for recommendations. We make sure the facts about your business are clear and consistent across your site and profiles, so these tools can describe you correctly." },
    ],
    links: [
      { href: "/website-design-saudi-arabia", n: "Website design in Saudi Arabia", l: "A fast Arabic-first site is the base for SEO." },
      { href: "/google-ads-agency-saudi-arabia", n: "Google Ads agency in Saudi Arabia", l: "Paid search while SEO builds." },
      ...COMMON_LINKS,
      { href: "/services/seo", n: "SEO services", l: "How MK7 approaches SEO and AI search." },
    ],
  },
  "social-media-marketing-saudi-arabia": {
    path: "/social-media-marketing-saudi-arabia",
    title: "Social Media Marketing in Saudi Arabia: Content & Management",
    description:
      "Social media management for Saudi brands: Snapchat, TikTok, Instagram and X content in Arabic, replies, licensed creators and monthly reports, by MK7 Media.",
    eyebrow: "Social media · Saudi Arabia",
    lede: "Social media management for brands in Saudi Arabia: Arabic content made for Snapchat, TikTok and Instagram, messages answered fast, and reports on what brought customers.",
    svcName: "Social media marketing in Saudi Arabia",
    svcType: "Social media management",
    h: {
      h1: ["Social media marketing", { t: "for Saudi brands.", accent: true }],
      intro: ["Saudi audiences scroll fast.", "Give them a reason to stop."],
      get: ["What social media", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your accounts.", accent: true }],
      pricing: ["How much does social media", "management cost in Saudi Arabia?"],
      faq: ["Social media in Saudi Arabia,", { t: "answered.", accent: true }],
      closer: ["Let's make your brand", { t: "worth following.", accent: true }],
    },
    intro: [
      "Saudi Arabia is one of the most active social media markets in the world. Snapchat, TikTok, Instagram and YouTube are where people discover restaurants, products and places, and X is where many conversations happen. Audiences are young, quick to judge and used to high quality creative, so generic posts and translated captions get ignored.",
      "We plan content around your brand and the Saudi calendar, Ramadan and Eid, Founding Day, National Day, White Friday and Riyadh Season, and make it for each platform in natural Arabic. Comments and messages are answered quickly, with buying conversations passed to your team on WhatsApp. When you work with influencers, we book only creators with a valid Mawthooq licence, as Saudi rules require for paid promotion.",
      REMOTE,
    ],
    get: [
      { n: "Monthly content plan", l: "Posts, Reels, Snaps and TikToks planned around your offers and the Saudi calendar." },
      { n: "Arabic that sounds Saudi", l: "Captions and scripts in natural Arabic for a Saudi audience, with English where your customers use it." },
      { n: "Snapchat, TikTok, Instagram and X", l: "Each platform gets the format it rewards instead of one post copied everywhere." },
      { n: "Comments and messages handled", l: "Fast replies to common questions, with buying conversations passed to your team on WhatsApp." },
      { n: "Licensed creators only", l: "Influencer collaborations booked only with creators who hold a valid Mawthooq licence." },
      { n: "Monthly report", l: "Reach, followers, messages and the posts that brought customers, with what changes next month." },
    ],
    bizIntro:
      "Social media matters most for brands chosen by look, taste and reputation: restaurants and coffee brands, perfume and abaya labels, salons and clinics, events and entertainment, and online stores.",
    pricing:
      "Our social media management price is published and the same in every country, in US dollars per month. Video content packages are priced separately, and ad budgets and influencer fees are paid directly.",
    plans: socialPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Saudi Arabia and I'd like help with social media management.",
    faq: [
      { q: "Which platforms matter most in Saudi Arabia?", a: "Snapchat and TikTok reach very large Saudi audiences, Instagram is strong for lifestyle, food and fashion, YouTube for longer video and X for conversation. We pick two or three that fit your customers and do them well." },
      { q: "Do influencers need a licence in Saudi Arabia?", a: "Yes. Influencers who advertise in Saudi Arabia need a Mawthooq licence from the General Authority for Media Regulation. We only book licensed creators for paid collaborations." },
      { q: "Who films the content if you are in Beirut?", a: "We plan the shoot and give your team a shot list, or work with a local photographer or creator you choose. We do the editing, design and captions." },
      { q: "Do you run Snapchat ads too?", a: "Yes. We run Snapchat and TikTok ads for Saudi brands with vertical video made for each app and tracking that sees real orders. Social media management covers your content and community; ads are managed under our published ads fee." },
      OWN,
      { q: "Will you use bought followers?", a: "Never. Bought followers and engagement hurt reach and trust. We grow accounts with content and targeted ads, and report on customers, not vanity numbers." },
    ],
    links: [
      { href: "/snapchat-ads-saudi-arabia", n: "Snapchat ads for Saudi brands", l: "How Snapchat fits a Saudi marketing plan." },
      { href: "/whatsapp-marketing-saudi-arabia", n: "WhatsApp marketing in Saudi Arabia", l: "Answer and track the chats your posts bring." },
      ...COMMON_LINKS,
      { href: "/services/content-social", n: "Content and social media", l: "How MK7 runs social media accounts." },
    ],
  },
  "google-ads-agency-saudi-arabia": {
    path: "/google-ads-agency-saudi-arabia",
    title: "Google Ads Agency in Saudi Arabia: Search, YouTube & Shopping",
    description:
      "Google Ads for Saudi businesses: Arabic search, YouTube and shopping campaigns tracked to calls, WhatsApp chats and sales, managed remotely by MK7 Media.",
    eyebrow: "Google Ads · Saudi Arabia",
    lede: "Google Ads for businesses in Saudi Arabia: Arabic and English search campaigns, YouTube and shopping ads, tracked to the calls, chats and sales they bring.",
    svcName: "Google Ads management in Saudi Arabia",
    svcType: "Search engine marketing",
    h: {
      h1: ["Google Ads agency", { t: "for Saudi businesses.", accent: true }],
      intro: ["Be there when they search,", "in their language."],
      get: ["What Google Ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your campaigns.", accent: true }],
      pricing: ["How much do Google Ads", "cost in Saudi Arabia?"],
      faq: ["Google Ads in Saudi Arabia,", { t: "answered.", accent: true }],
      closer: ["Let's turn searches", { t: "into customers.", accent: true }],
    },
    intro: [
      "Saudi customers search Google in Arabic for clinics, contractors, schools, products and services, and they watch a lot of YouTube. Google Ads can put you in front of them at the moment they are deciding. Many accounts waste budget on English-only keywords, broad matches and the wrong cities, or switch on automated campaigns without tracking that tells them what worked.",
      "We build Google campaigns in Arabic and English around searches with buying intent, targeted to the cities you serve. Calls, WhatsApp clicks, forms and purchases are tracked as conversions so the campaigns learn from real customers. YouTube and shopping campaigns are added when they fit your goals and your tracking is ready, not by default.",
      REMOTE,
    ],
    get: [
      { n: "Arabic and English search", l: "Keywords chosen for buying intent in both languages, with negative keywords that block wasted clicks." },
      { n: "City targeting", l: "Ads shown where you can serve, by city or radius, for Riyadh, Jeddah, the Eastern Province or nationwide." },
      { n: "YouTube ads", l: "Arabic video campaigns aimed at the right audience when video suits your product." },
      { n: "Shopping and Performance Max", l: "Product campaigns for online stores, switched on only once tracking is tested." },
      { n: "Conversion tracking", l: "Calls, forms, WhatsApp clicks and sales tracked in Google Ads and Analytics, in accounts you own." },
      { n: "Monthly report", l: "Spend, leads or sales, cost per result and the search terms that worked, in plain words." },
    ],
    bizIntro:
      "Google Ads works best for services and products people search for: clinics, contractors and maintenance, real estate, training centres, B2B suppliers, car services and online stores.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. The ad budget is separate and paid directly to Google. We suggest a starting budget after checking your keywords and competition.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Google" }),
    waText: "Hi MK7, I'm in Saudi Arabia and I'd like help with Google Ads.",
    faq: [
      { q: "How much does Google Ads cost in Saudi Arabia?", a: "You pay our monthly management fee, published above, plus your ad budget paid directly to Google. Click prices depend on the keyword and competition, and vary a lot by sector. We estimate a starting budget after keyword research." },
      { q: "Should my Google Ads be in Arabic or English?", a: "Usually both, as separate ad groups, with Arabic doing most of the work for consumer searches. Many B2B and expat searches are in English. We check real search data before deciding." },
      { q: "Google Ads or Snapchat and TikTok?", a: "Google catches people already searching, which suits services and high-intent purchases. Snapchat and TikTok create demand and suit products and brands. Many Saudi businesses use both." },
      { q: "Can you track calls and WhatsApp clicks?", a: "Yes. Calls from ads, calls from your site, WhatsApp clicks and forms are all set up as conversions, so campaigns learn from real enquiries." },
      OWN,
      { q: "Do I own the Google Ads account?", a: "Yes. The account, billing and data stay in your name, and we work inside it with access you can remove at any time." },
    ],
    links: [
      { href: "/seo-agency-saudi-arabia", n: "SEO agency in Saudi Arabia", l: "Rank without paying for every click." },
      { href: "/website-design-saudi-arabia", n: "Website design in Saudi Arabia", l: "Landing pages that turn ad clicks into enquiries." },
      ...COMMON_LINKS,
      { href: "/services/google-ads", n: "Google Ads management", l: "How MK7 runs Google Ads." },
    ],
  },
  "whatsapp-marketing-saudi-arabia": {
    path: "/whatsapp-marketing-saudi-arabia",
    title: "WhatsApp Marketing in Saudi Arabia: Business API & Chatbots",
    description:
      "WhatsApp marketing for Saudi businesses: WhatsApp Business Platform, click-to-WhatsApp ads, Arabic chatbots and tracking of chat sales, by MK7 Media.",
    eyebrow: "WhatsApp marketing · Saudi Arabia",
    lede: "Saudi customers ask before they buy. We set up the official WhatsApp Business Platform, ads that open a chat, Arabic chatbots and tracking that shows which ad brought each sale.",
    svcName: "WhatsApp marketing in Saudi Arabia",
    svcType: "WhatsApp marketing and automation",
    h: {
      h1: ["WhatsApp marketing", { t: "for Saudi businesses.", accent: true }],
      intro: ["Trust is built", "in the reply."],
      get: ["What WhatsApp", { t: "marketing includes.", accent: true }],
      steps: ["How we set up", { t: "your WhatsApp.", accent: true }],
      pricing: ["How much does WhatsApp", "marketing cost in Saudi Arabia?"],
      faq: ["WhatsApp marketing in Saudi Arabia,", { t: "answered.", accent: true }],
      closer: ["Let's make every chat", { t: "count.", accent: true }],
    },
    intro: [
      "In Saudi Arabia, customers message a business on WhatsApp to ask about stock, delivery, warranty or an appointment before they pay. The business that replies fast and clearly usually wins. When replies are slow or chats sit on one employee's phone, customers move on, and because the sale closes in a chat, ad platforms never learn which ads worked.",
      "We set up the official WhatsApp Business Platform with a verified profile, a shared inbox for your team, quick replies and an Arabic chatbot that answers common questions and hands buyers to a person. Click-to-WhatsApp ads bring new chats, and our Meta approved app reports chats that become sales back to Meta. Marketing messages go only to customers who opted in, as WhatsApp's rules and Saudi Arabia's Personal Data Protection Law expect.",
      REMOTE,
    ],
    get: [
      { n: "WhatsApp Business Platform", l: "Official API setup, business verification and display name approval, in your own Meta account." },
      { n: "Shared team inbox", l: "Several staff answer from one number, with chats assigned and labelled, never stuck on one phone." },
      { n: "Arabic chatbot", l: "Instant answers on prices, branches, delivery, warranty and opening hours, then a handover to your team." },
      { n: "Click-to-WhatsApp ads", l: "Instagram and Facebook ads that open a chat with a ready message, aimed at likely buyers in Saudi Arabia." },
      { n: "Chat sales tracked", l: "Our Meta approved app sends confirmed chat sales back to Meta, so you see cost per sale, not just cost per message." },
      { n: "Opt-in broadcasts", l: "Offers and reminders sent with approved templates only to customers who agreed to receive them." },
    ],
    bizIntro:
      "WhatsApp marketing fits any business that sells or books in chat: online stores, clinics and salons, restaurants and coffee brands, real estate, training centres and car services.",
    pricing:
      "Setup and management are quoted after a short call, because the work depends on your team size, chat volume and whether you need a chatbot. Meta charges WhatsApp conversation fees separately, paid directly to Meta. Click-to-WhatsApp ads use our published monthly ads management fee.",
    waText: "Hi MK7, I'm in Saudi Arabia and I'd like help with WhatsApp marketing.",
    faq: [
      { q: "What is the difference between the WhatsApp Business app and the Business Platform?", a: "The free app works on one phone and suits a very small team. The Business Platform (the API) lets several people answer from one number, connects chatbots and CRMs and sends approved template messages. Most growing Saudi businesses need the Platform." },
      { q: "Can the chatbot answer in Arabic?", a: "Yes. It replies in Arabic or English depending on how the customer writes, and passes anything it cannot answer to your team." },
      { q: "Can I send offers to all my customers?", a: "Only to customers who agreed to receive them. WhatsApp requires opt-in for marketing messages and restricts numbers that spam, and Saudi Arabia's Personal Data Protection Law expects consent." },
      { q: "How can I tell which ad brought a WhatsApp sale?", a: "Usually you cannot, because the sale happens inside the chat. Our Meta approved app links each chat to the ad that started it and reports confirmed sales back to Meta." },
      OWN,
      { q: "Can WhatsApp confirm cash on delivery orders?", a: "Yes. Each new order can get a confirmation message with the items, price and address before dispatch, which cuts refused deliveries." },
    ],
    links: [
      { href: "/meta-ads-agency-saudi-arabia", n: "Meta ads agency for Saudi brands", l: "Click-to-WhatsApp ads that bring buying chats." },
      { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales from Meta ads", l: "Which ad did each WhatsApp buyer come from?" },
      { href: "/marketing-agency/saudi-arabia", n: "Marketing agency for Saudi Arabia", l: "Everything MK7 does for businesses in Saudi Arabia." },
      { href: "/services/whatsapp-automation", n: "WhatsApp automation", l: "How MK7 builds WhatsApp chatbots and flows." },
    ],
  },
};
