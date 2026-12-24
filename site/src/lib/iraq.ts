import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes } from "@/lib/prices";

/* Iraq service pages (2026-12-24). Same template as Dubai, Qatar, Kuwait and Jordan (components/site/dubai-service.tsx).
   Rules: MK7 has no office in Iraq (say so), no client names or numbers, published USD prices from lib/prices.ts only.
   Facts used (same as the vetted /marketing-agency/iraq page): cash on delivery dominates; wallets such as Zain Cash and
   FastPay; prices quoted in IQD and USD; Facebook and Instagram carry discovery, orders often taken in Messenger, DMs and
   WhatsApp; Arabic in Baghdad and the south, Kurdish also used in Erbil and Sulaymaniyah (we recommend a native Kurdish
   reviewer, we do not write Kurdish); Iraq is UTC+3 all year, Beirut UTC+2 in winter and UTC+3 in summer; Shopify Payments
   is not offered in Iraq. No tax or data-law claims on purpose. */

export const IRAQ_PAGES = [
  { href: "/marketing-agency/iraq", name: "Marketing agency in Iraq" },
  { href: "/meta-ads-agency-iraq", name: "Meta ads agency for Iraq brands" },
  { href: "/website-design-iraq", name: "Website design in Iraq" },
  { href: "/seo-agency-iraq", name: "SEO agency in Iraq" },
  { href: "/social-media-marketing-iraq", name: "Social media marketing in Iraq" },
  { href: "/google-ads-agency-iraq", name: "Google Ads agency in Iraq" },
  { href: "/ecommerce-website-iraq", name: "Ecommerce and online stores in Iraq" },
  { href: "/whatsapp-marketing-iraq", name: "WhatsApp marketing in Iraq" },
];

export const IRAQ_BUSINESSES = [
  "Online shops selling with cash on delivery",
  "Beauty, cosmetics and perfume brands",
  "Fashion and accessories stores",
  "Electronics, phones and home goods",
  "Restaurants, cafes and sweets",
  "Clinics, dentists and medical centres",
  "Real estate offices and developers",
  "Universities, institutes and courses",
  "Car dealers, showrooms and services",
  "Companies and B2B services",
];

export const IRAQ_AREA: ServiceArea = {
  city: "Baghdad",
  country: "Iraq",
  hub: { href: "/marketing-agency/iraq", name: "Marketing agency for Iraq" },
  pages: IRAQ_PAGES,
  businesses: IRAQ_BUSINESSES,
  inPlace: "in Iraq",
};

const REMOTE =
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We have no office in Iraq and we say so plainly. We work remotely with businesses in Baghdad, Erbil, Basra, Sulaymaniyah and Najaf, inside accounts you own, on video calls and on WhatsApp. Iraq keeps the same time as Beirut in summer and is one hour ahead in winter, so our working days overlap almost completely. We write in Arabic and English; for Kurdish copy we work with a native reviewer.";

const OWN = {
  q: "Can an agency based in Lebanon work for a business in Iraq?",
  a: "Yes. Ads, websites, SEO and social media all run online, so the team does not need to be in Baghdad or Erbil. Accounts stay in your name, we meet on video calls and reply on WhatsApp, and Iraq is never more than one hour ahead of Beirut.",
};

const COMMON_LINKS = [
  { href: "/marketing-agency/iraq", n: "Marketing agency for Iraq", l: "Everything MK7 does for businesses in Iraq." },
  { href: "/meta-ads-agency-iraq", n: "Meta ads agency for Iraq brands", l: "Facebook and Instagram ads judged on delivered orders." },
  { href: "/blog/hiring-a-marketing-agency-iraq", n: "How to choose a digital marketing agency in Iraq", l: "Messages vs delivered orders, Arabic and Kurdish, and red flags." },
];

export const IRAQ: Record<string, DubaiPage> = {
  "meta-ads-agency-iraq": {
    path: "/meta-ads-agency-iraq",
    title: "Meta Ads Agency for Iraq: Facebook & Instagram Ads",
    description:
      "Facebook and Instagram ads for Iraq brands, in Arabic, judged on confirmed and delivered cash on delivery orders, not messages, managed remotely by MK7 Media.",
    eyebrow: "Meta ads · Iraq",
    lede: "Facebook and Instagram ads for brands in Iraq, built for cash on delivery and judged on orders that are confirmed, delivered and paid, not on messages and likes.",
    svcName: "Meta ads management for Iraq brands",
    svcType: "Facebook and Instagram advertising",
    h: {
      h1: ["Meta ads agency", { t: "for Iraq brands.", accent: true }],
      intro: ["A message is not", "an order."],
      get: ["What Meta ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your ads.", accent: true }],
      pricing: ["How much do Meta ads", "cost in Iraq?"],
      faq: ["Meta ads in Iraq,", { t: "answered.", accent: true }],
      closer: ["Let's make your ads", { t: "bring paid orders.", accent: true }],
    },
    intro: [
      "Facebook and Instagram are where Iraqi shoppers discover products. Ads are cheap to run compared with the Gulf, so many shops in Baghdad, Erbil and Basra advertise, and messages pour in. The real test comes after: how many of those messages become confirmed orders, and how many of those orders are delivered and paid in cash. A campaign that brings a thousand cheap messages and fifty delivered orders can lose money.",
      "We run Meta campaigns around delivered orders. Creative is made for Reels, stories and the feed in Iraqi-friendly Arabic, with Kurdish versions reviewed by a native speaker for the Kurdistan Region. The price, delivery terms and what the customer gets are clear in the ad, which cuts time-wasters. Orders are confirmed by WhatsApp or phone before dispatch, and our Meta approved app reports confirmed orders back to Meta, so the ads learn to find buyers rather than chatters.",
      REMOTE,
    ],
    get: [
      { n: "Creative for Reels, stories and feed", l: "Video and image ads in Arabic, with Kurdish versions reviewed by a native speaker when you sell in the Kurdistan Region." },
      { n: "Clear price and delivery in the ad", l: "Price, delivery time and payment terms stated up front, so the people who message are ready to buy." },
      { n: "Messenger, DM and WhatsApp ads", l: "Ads that open a chat with a ready message, connected to a confirmation flow before dispatch." },
      { n: "Confirmed orders reported to Meta", l: "Our Meta approved app sends confirmed orders back to Meta, so it optimises for buyers, not for messages." },
      { n: "Delivery rate tracking", l: "Cost per confirmed order and per delivered order, by campaign, so you see which ads really pay." },
      { n: "Weekly reporting", l: "Spend, messages, confirmed and delivered orders and the next creative to test, in plain words." },
    ],
    bizIntro:
      "Meta ads suit brands that sell visually and deliver: beauty, cosmetics and perfume, fashion and accessories, electronics and phone accessories, home goods, restaurants and sweets, clinics and real estate.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. Your ad budget is separate and paid directly to Meta. Ad costs in Iraq are usually low, so we suggest a starting budget after checking your product and audience.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Meta" }),
    waText: "Hi MK7, I'm in Iraq and I'd like help with Meta ads (Facebook and Instagram).",
    faq: [
      { q: "Why do I get many messages but few orders?", a: "Usually because the ad attracts curiosity rather than buyers, the price is hidden, or replies are slow. We put the price and delivery terms in the ad, reply fast with a script and optimise for confirmed orders instead of messages." },
      { q: "How do you reduce fake or refused cash on delivery orders?", a: "We add a WhatsApp or phone confirmation before dispatch, make the price and delivery terms clear in the ad and track delivery rates by campaign, so ads that bring refusals are cut. It will not remove every failed order, but it cuts the waste." },
      { q: "Should my ads be in Arabic or Kurdish?", a: "Arabic for Baghdad, Basra and most of Iraq. For Erbil, Sulaymaniyah and Duhok, Kurdish versions often perform better. We write the Arabic and work with a native Kurdish reviewer for Kurdish copy." },
      { q: "How much should I spend on Facebook ads in Iraq?", a: "Ad costs in Iraq are low, so a modest daily budget can bring many messages. The question is cost per delivered order. We start small, measure it, and raise the budget only while it holds." },
      OWN,
      { q: "Do I need a website to run Meta ads?", a: "Not to start. Many Iraq shops sell through Messenger and WhatsApp. A simple store or landing page helps with trust, tracking and larger orders, and we can add one when you are ready." },
    ],
    links: [
      { href: "/whatsapp-marketing-iraq", n: "WhatsApp marketing in Iraq", l: "Confirm orders and answer buyers fast." },
      { href: "/ecommerce-website-iraq", n: "Ecommerce and online stores in Iraq", l: "A store built for cash on delivery." },
      { href: "/blog/click-to-whatsapp-ads", n: "Click to WhatsApp ads", l: "How ads that open a chat work and when to use them." },
      { href: "/marketing-agency/iraq", n: "Marketing agency for Iraq", l: "Everything MK7 does for businesses in Iraq." },
    ],
  },
  "website-design-iraq": {
    path: "/website-design-iraq",
    title: "Website Design in Iraq: Arabic & English Websites",
    description:
      "Website design for Iraq businesses in Baghdad, Erbil and Basra: fast Arabic and English sites with WhatsApp, forms, Google Maps and tracking, by MK7 Media.",
    eyebrow: "Website design · Iraq",
    lede: "Websites for businesses in Iraq that load fast on a phone, read naturally in Arabic and English, and make it easy to call, message on WhatsApp or place an order.",
    svcName: "Website design in Iraq",
    svcType: "Website design and development",
    h: {
      h1: ["Website design", { t: "for Iraq businesses.", accent: true }],
      intro: ["A Facebook page is rented.", "A website is yours."],
      get: ["What your Iraq", { t: "website includes.", accent: true }],
      steps: ["How we build", { t: "your site.", accent: true }],
      pricing: ["How much does a website", "cost in Iraq?"],
      faq: ["Website design in Iraq,", { t: "answered.", accent: true }],
      closer: ["Let's build a site", { t: "customers trust.", accent: true }],
    },
    intro: [
      "Most businesses in Iraq live on Facebook and Instagram. That is where customers find them, but it has limits: a page can be restricted overnight, it barely shows on Google, and it looks the same as every competitor. Companies, clinics, universities, real estate developers and growing brands increasingly need a proper website that shows who they are, answers the obvious questions and is still there whatever happens to a social account.",
      "We build websites for businesses in Baghdad, Erbil, Basra and across Iraq. Each site is planned around the action that matters, whether that is a call, a WhatsApp chat, a booking or a quote request, in Arabic and English. Sites load fast on mobile data, show your location on Google Maps and are built so Google and AI assistants understand them. For the Kurdistan Region we can add Kurdish pages, written or reviewed by a native speaker.",
      REMOTE,
    ],
    get: [
      { n: "Arabic and English from the start", l: "Both languages planned together, with right to left layout done properly for Arabic, and Kurdish pages when you need them." },
      { n: "Fast on mobile data", l: "Light pages that load quickly on a phone, because most visitors arrive from Facebook, Instagram or Google on mobile." },
      { n: "WhatsApp, calls and forms", l: "WhatsApp buttons with a ready message, click to call, quote and booking forms, and directions on Google Maps." },
      { n: "Google and AI search ready", l: "Clear headings, titles, descriptions, schema markup and a sitemap, connected to Search Console, so Google, Bing and AI assistants understand the site." },
      { n: "Tracking that shows the source", l: "Google Analytics, the Meta pixel and conversion events, so you know which pages and ads bring enquiries." },
      { n: "Yours to keep", l: "Domain, hosting and every login in your name, with a short training so your team can update text and photos." },
    ],
    bizIntro:
      "We build sites for companies and B2B suppliers, clinics and medical centres, universities and institutes, real estate developers, car showrooms, restaurants and brands selling across Iraq.",
    pricing:
      "Our website packages are the same in every country we work in, priced in US dollars, and depend on the size of the site. Choose the package that fits, or send us a message and we will recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Iraq and I'd like a website. Can you tell me which package fits?",
    faq: [
      { q: "How much does a website cost in Iraq?", a: "Our packages are published above in US dollars and are the same in every country. The price depends on the number of pages or products, the languages and any booking or store features. Domain and hosting costs are paid by you directly." },
      { q: "Why do I need a website if I sell on Facebook?", a: "Facebook brings attention, but you do not own the page and it can be restricted. A website shows up on Google, builds trust with companies and larger buyers, gives your ads a place to track results and keeps working whatever happens to a social account." },
      { q: "Can the website be in Arabic, English and Kurdish?", a: "Yes. Arabic and English are planned together with proper right to left layout. For Kurdish we work with a native speaker who writes or reviews the text." },
      { q: "How long does it take to build a website?", a: "A business website usually takes two to four weeks once we have your content and photos. Larger sites and stores take longer, and we give you a timeline before we start." },
      OWN,
      { q: "Can I use a .iq domain?", a: "Yes, if you prefer a local domain, or a .com that works everywhere. We connect whichever you choose, registered in your name." },
    ],
    links: [
      { href: "/seo-agency-iraq", n: "SEO agency in Iraq", l: "Get the new site found on Google and Maps." },
      { href: "/ecommerce-website-iraq", n: "Ecommerce and online stores in Iraq", l: "When you need to sell online, not just get enquiries." },
      ...COMMON_LINKS,
      { href: "/services/websites", n: "Websites", l: "How MK7 designs and builds websites." },
    ],
  },
  "seo-agency-iraq": {
    path: "/seo-agency-iraq",
    title: "SEO Agency in Iraq: Google, Maps & AI Search",
    description:
      "SEO for Iraq businesses: Google Business Profile and Maps, Arabic and English pages, technical fixes and visibility in AI answers, remotely by MK7 Media.",
    eyebrow: "SEO · Iraq",
    lede: "SEO for businesses in Iraq: show up on Google, in Google Maps and in AI answers when people in Baghdad, Erbil and Basra search for what you offer.",
    svcName: "SEO in Iraq",
    svcType: "Search engine optimisation",
    h: {
      h1: ["SEO agency", { t: "for Iraq businesses.", accent: true }],
      intro: ["Few competitors are trying.", "That is your chance."],
      get: ["What SEO", { t: "work includes.", accent: true }],
      steps: ["How we grow", { t: "your search traffic.", accent: true }],
      pricing: ["How much does SEO", "cost in Iraq?"],
      faq: ["SEO in Iraq,", { t: "answered.", accent: true }],
      closer: ["Let's get you found", { t: "on Google.", accent: true }],
    },
    intro: [
      "Iraqi businesses put most of their marketing effort into Facebook, so Google is often wide open. People in Iraq do search Google for clinics, universities, companies, car services, hotels and products, in Arabic and English, and many of the results they find are thin or out of date. A business with a clear website and a well kept Google Business Profile can take those searches with far less effort than in more crowded markets.",
      "Our SEO work covers Google Maps and reviews for each branch, service and area pages in Arabic and English, the technical basics that let Google read your site, and guides that answer the questions buyers ask. We also make your business easy for AI assistants like ChatGPT and Gemini to describe correctly, as more people ask them for recommendations.",
      REMOTE,
    ],
    get: [
      { n: "Google Business Profile and Maps", l: "Categories, services, photos, hours and posts set up properly for each branch, so you appear in Maps for nearby searches." },
      { n: "Arabic and English pages", l: "Service and city pages written for how people actually search in Iraq, without stuffing keywords." },
      { n: "Technical SEO", l: "Speed, mobile layout, indexing, redirects, sitemaps and schema checked and fixed, with Search Console in your name." },
      { n: "AI search visibility", l: "Facts, FAQs and structured data that help ChatGPT, Gemini, Copilot and Google's AI answers describe your business correctly." },
      { n: "Helpful content", l: "Guides that answer the questions customers ask before choosing, linked to the right service pages." },
      { n: "Monthly report", l: "Rankings, Maps views, calls, WhatsApp clicks and form leads from search, in plain words." },
    ],
    bizIntro:
      "SEO pays off most for businesses people look for by name, service or city: clinics and hospitals, universities and institutes, hotels, companies and suppliers, car services, real estate and online stores.",
    pricing:
      "Our SEO pricing is published and the same in every country: a one-time setup and then a monthly fee, in US dollars. SEO builds over months, so we agree what to expect before you start.",
    plans: seoPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Iraq and I'd like help with SEO.",
    faq: [
      { q: "Is SEO worth it in Iraq?", a: "Often more than people expect. Fewer Iraqi businesses invest in Google, so ranking can come faster than in the Gulf or Europe. It suits businesses people search for, such as clinics, universities, companies, hotels and car services." },
      { q: "How long does SEO take?", a: "Google Maps and profile fixes can show results within weeks. Ranking new pages usually takes three to six months, sometimes less when competition is light." },
      { q: "Should my SEO be in Arabic or English?", a: "Mostly Arabic for local customers, with English for companies, international buyers and some services. We check what people actually search for your service before deciding." },
      { q: "Do you help with Google reviews?", a: "We set up a simple way to ask happy customers for reviews and reply to them properly. We never buy or fake reviews, which breaks Google's rules and can get your profile suspended." },
      OWN,
      { q: "What is AI search visibility?", a: "More people ask ChatGPT, Gemini or Google's AI answers for recommendations. We make sure the facts about your business are clear and consistent across your site and profiles, so these tools can describe you correctly." },
    ],
    links: [
      { href: "/website-design-iraq", n: "Website design in Iraq", l: "A fast site is the base for SEO." },
      { href: "/google-ads-agency-iraq", n: "Google Ads agency in Iraq", l: "Paid search while SEO builds." },
      ...COMMON_LINKS,
      { href: "/services/seo", n: "SEO services", l: "How MK7 approaches SEO and AI search." },
    ],
  },
  "social-media-marketing-iraq": {
    path: "/social-media-marketing-iraq",
    title: "Social Media Marketing in Iraq: Content & Management",
    description:
      "Social media management for Iraq businesses: Facebook, Instagram and TikTok content in Arabic, fast replies to comments and messages, by MK7 Media.",
    eyebrow: "Social media · Iraq",
    lede: "Social media management for businesses in Iraq: content that stands out on Facebook, Instagram and TikTok, comments and messages answered fast, and monthly reports on what brought orders.",
    svcName: "Social media marketing in Iraq",
    svcType: "Social media management",
    h: {
      h1: ["Social media marketing", { t: "for Iraq businesses.", accent: true }],
      intro: ["Every comment", "is a customer asking."],
      get: ["What social media", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your accounts.", accent: true }],
      pricing: ["How much does social media", "management cost in Iraq?"],
      faq: ["Social media in Iraq,", { t: "answered.", accent: true }],
      closer: ["Let's make your page", { t: "sell.", accent: true }],
    },
    intro: [
      "In Iraq, social media is the shop window. Customers find you on Facebook, Instagram and TikTok, ask the price in the comments and expect an answer in minutes. Pages that reply late, hide prices or post the same flyer every day lose those customers to the next page in the feed.",
      "We plan content around your products and offers, design and edit it for each platform, write captions in natural Arabic, and answer comments and messages quickly with clear prices and next steps. For the Kurdistan Region we add Kurdish posts reviewed by a native speaker. Each month we show which posts brought orders and change the plan around them.",
      REMOTE,
    ],
    get: [
      { n: "Monthly content plan", l: "Posts, Reels and stories planned around your products, offers and the seasons that matter in Iraq." },
      { n: "Arabic captions, Kurdish when needed", l: "Natural Arabic for Iraqi customers, with Kurdish versions reviewed by a native speaker for the Kurdistan Region." },
      { n: "Facebook, Instagram and TikTok", l: "Each platform gets the format it rewards instead of one post copied everywhere." },
      { n: "Comments and messages answered", l: "Fast replies with prices and next steps, with buying conversations passed to your team on WhatsApp." },
      { n: "Paid reach when it counts", l: "Your best posts turned into proper ads aimed at the right cities, not a random boost." },
      { n: "Monthly report", l: "Reach, messages, orders and the posts that worked, with what changes next month." },
    ],
    bizIntro:
      "Social media matters most for brands that sell on look and trust: beauty and perfume, fashion, electronics and accessories, restaurants and sweets, clinics, gyms, events and real estate.",
    pricing:
      "Our social media management price is published and the same in every country, in US dollars per month. Video content packages are priced separately, and ad budgets for paid reach are paid directly to the platforms.",
    plans: socialPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Iraq and I'd like help with social media management.",
    faq: [
      { q: "Which platforms matter most in Iraq?", a: "Facebook still reaches the widest audience, Instagram is strong for fashion, beauty and food, and TikTok is growing fast with younger customers. We usually focus on two or three platforms and do them well." },
      { q: "Should I show prices in posts?", a: "In most cases yes. Iraqi shoppers ask for the price first, and posts that hide it fill your inbox with questions that go nowhere. A clear price in IQD or USD brings fewer but better messages." },
      { q: "Who films the content if you are in Beirut?", a: "We plan the shoot and give your team a simple shot list, or work with a local photographer or creator you choose. We do the editing, design and captions." },
      { q: "Do you answer comments and messages?", a: "Yes, for common questions such as price, sizes, delivery and location. Buying conversations go to your team on WhatsApp, so a person confirms the order." },
      OWN,
      { q: "Will you use bought followers?", a: "Never. Bought followers and engagement hurt reach and trust. We grow pages with content and targeted ads, and report on orders, not vanity numbers." },
    ],
    links: [
      { href: "/meta-ads-agency-iraq", n: "Meta ads agency for Iraq brands", l: "Turn your best posts into ads." },
      { href: "/whatsapp-marketing-iraq", n: "WhatsApp marketing in Iraq", l: "Answer and confirm the orders your posts bring." },
      { href: "/marketing-agency/iraq", n: "Marketing agency for Iraq", l: "Everything MK7 does for businesses in Iraq." },
      { href: "/services/content-social", n: "Content and social media", l: "How MK7 runs social media accounts." },
    ],
  },
  "google-ads-agency-iraq": {
    path: "/google-ads-agency-iraq",
    title: "Google Ads Agency in Iraq: Search, Maps & YouTube",
    description:
      "Google Ads for Iraq businesses: search, Maps and YouTube campaigns in Arabic and English, tracked to calls, WhatsApp chats and orders, by MK7 Media.",
    eyebrow: "Google Ads · Iraq",
    lede: "Google Ads for businesses in Iraq: appear when people search for what you offer and pay for calls, WhatsApp chats and orders rather than clicks alone.",
    svcName: "Google Ads management in Iraq",
    svcType: "Search engine marketing",
    h: {
      h1: ["Google Ads agency", { t: "for Iraq businesses.", accent: true }],
      intro: ["Catch the customer", "who is already searching."],
      get: ["What Google Ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your campaigns.", accent: true }],
      pricing: ["How much do Google Ads", "cost in Iraq?"],
      faq: ["Google Ads in Iraq,", { t: "answered.", accent: true }],
      closer: ["Let's turn searches", { t: "into customers.", accent: true }],
    },
    intro: [
      "Most Iraqi businesses advertise only on Facebook, which leaves Google quieter and often cheaper. When someone searches for a hospital, a university, a generator supplier, a car showroom or a hotel in Erbil, there may be only a few ads competing. A well built campaign can own those searches at a low cost per enquiry.",
      "We build Google campaigns around searches with buying intent, in Arabic and English, targeted to the cities you serve. Calls, WhatsApp clicks and forms are tracked as conversions so the campaigns learn from real enquiries. YouTube can add reach when video suits your product. Everything runs in an account you own.",
      REMOTE,
    ],
    get: [
      { n: "Search campaigns", l: "Arabic and English keywords chosen for buying intent, with negative keywords that block wasted clicks." },
      { n: "City targeting", l: "Ads shown only where you can serve, such as Baghdad, Erbil, Basra or nationwide delivery." },
      { n: "Maps and calls", l: "Location assets and call ads linked to your Google Business Profile, for businesses customers visit or phone." },
      { n: "YouTube video ads", l: "Video campaigns in Arabic when your product needs to be seen, aimed at the right audience." },
      { n: "Conversion tracking", l: "Calls, WhatsApp clicks, forms and orders tracked in Google Ads and Analytics, in accounts you own." },
      { n: "Monthly report", l: "Spend, enquiries, cost per result and the search terms that worked, in plain words." },
    ],
    bizIntro:
      "Google Ads works best for things people search for: hospitals and clinics, universities and institutes, companies and suppliers, car showrooms, hotels, real estate and online stores.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. The ad budget is separate and paid directly to Google. Competition on Google is often light in Iraq, so we suggest a starting budget after checking your keywords.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Google" }),
    waText: "Hi MK7, I'm in Iraq and I'd like help with Google Ads.",
    faq: [
      { q: "Do people in Iraq use Google to find businesses?", a: "Yes, especially for services, companies, education, health and travel. Fewer Iraqi businesses advertise on Google than on Facebook, so competition is often light and clicks are affordable." },
      { q: "How much does Google Ads cost in Iraq?", a: "You pay our monthly management fee, published above, plus your ad budget paid directly to Google. Click prices depend on the keyword and are often low in Iraq. We estimate a starting budget after keyword research." },
      { q: "Google Ads or Facebook ads?", a: "Facebook creates demand and suits products people buy on impulse. Google catches people already looking, which suits services and higher value purchases. Many businesses use Facebook first and add Google for searches with clear intent." },
      { q: "Can you track calls and WhatsApp clicks?", a: "Yes. Calls from ads, calls from your site, WhatsApp clicks and forms are all set up as conversions, so the campaigns learn from real enquiries." },
      OWN,
      { q: "Do I own the Google Ads account?", a: "Yes. The account, billing and data stay in your name, and we work inside it with access you can remove at any time." },
    ],
    links: [
      { href: "/seo-agency-iraq", n: "SEO agency in Iraq", l: "Rank without paying for every click." },
      { href: "/website-design-iraq", n: "Website design in Iraq", l: "Landing pages that turn ad clicks into enquiries." },
      ...COMMON_LINKS,
      { href: "/services/google-ads", n: "Google Ads management", l: "How MK7 runs Google Ads." },
    ],
  },
  "ecommerce-website-iraq": {
    path: "/ecommerce-website-iraq",
    title: "Ecommerce Website & Online Stores in Iraq",
    description:
      "Online stores for Iraq brands built for cash on delivery: Arabic store, order confirmation on WhatsApp, wallets such as Zain Cash and ad tracking, by MK7 Media.",
    eyebrow: "Ecommerce · Iraq",
    lede: "Online stores for brands in Iraq, built for the way Iraqis buy: cash on delivery, order confirmation on WhatsApp, wallets where they fit, and tracking ready for ads.",
    svcName: "Ecommerce website development in Iraq",
    svcType: "Ecommerce website development",
    h: {
      h1: ["Ecommerce and online stores", { t: "for Iraq brands.", accent: true }],
      intro: ["Built for", "cash on delivery."],
      get: ["What your Iraq", { t: "store includes.", accent: true }],
      steps: ["How we build", { t: "your store.", accent: true }],
      pricing: ["How much does an online store", "cost in Iraq?"],
      faq: ["Online stores in Iraq,", { t: "answered.", accent: true }],
      closer: ["Let's open your store", { t: "to all of Iraq.", accent: true }],
    },
    intro: [
      "Most online shopping in Iraq is paid in cash at the door, and many shops take every order by hand in Messenger or WhatsApp. That works for a few orders a day. As you grow, it means slow replies, mistyped addresses, orders nobody confirmed and no way to see which ads brought the buyers who actually paid.",
      "We build online stores in Arabic, with English if you need it, designed around cash on delivery. Customers order in a few taps without typing long messages, every order is confirmed on WhatsApp before it ships, and wallets such as Zain Cash or FastPay can be added where your providers allow. Shopify Payments is not offered in Iraq and card payment options are limited, so we plan checkout around what works for your customers. Tracking is set up so your ads learn from confirmed orders.",
      REMOTE,
    ],
    get: [
      { n: "Store built for cash on delivery", l: "Short checkout with name, phone, city and area, so customers order fast and addresses arrive complete." },
      { n: "WhatsApp order confirmation", l: "Every new order confirmed by WhatsApp before dispatch, which cuts refused and fake orders." },
      { n: "Wallets where they fit", l: "Wallets such as Zain Cash or FastPay added as options where the providers and your account allow." },
      { n: "Arabic store, English if needed", l: "Product pages, checkout and messages in Arabic with proper right to left layout, plus English or Kurdish pages when useful." },
      { n: "Tracking for ads", l: "Meta pixel and Conversions API, TikTok pixel and Google Analytics, so ads learn from confirmed orders." },
      { n: "Training and handover", l: "Your team learns to add products, confirm orders and run offers, with every login in your name." },
    ],
    bizIntro:
      "We build stores for beauty, cosmetics and perfume, fashion and accessories, electronics and phone accessories, home goods and gifts. One example is mkatelier.club, our own brand.",
    pricing:
      "Our store packages are the same in every country, priced in US dollars, and depend on the size of your catalog. Platform plans and any payment provider fees are paid by you directly. Choose the package that fits or ask us to recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Iraq and I'd like an online store. Can you tell me which package fits?",
    faq: [
      { q: "Can an online store in Iraq work with cash on delivery only?", a: "Yes, and most do. We design the checkout and confirmation flow around cash on delivery, and add other payment options later if your customers want them." },
      { q: "Does Shopify work in Iraq?", a: "You can run a Shopify store for customers in Iraq with cash on delivery. Shopify Payments is not offered in Iraq and card gateways are limited, so we check what fits your business before choosing the platform." },
      { q: "Can customers pay with Zain Cash or FastPay?", a: "Where the provider supports it for your business, we can add wallets as a payment option or as a transfer with confirmation. Availability depends on the providers and your account." },
      { q: "How do you reduce refused deliveries?", a: "Every order is confirmed on WhatsApp before it ships, the price including delivery is clear before checkout, and repeat refusers can be flagged. That will not remove every refusal, but it cuts the losses." },
      OWN,
      { q: "Can you run ads for the store after launch?", a: "Yes. We run Facebook, Instagram, TikTok and Google ads for Iraq stores, tracked to confirmed and delivered orders." },
    ],
    links: [
      { href: "/blog/facebook-page-to-online-store-iraq", n: "From a Facebook page to an online store in Iraq", l: "Cash on delivery checkout, confirmation, wallets and ads." },
      { href: "/website-design-iraq", n: "Website design in Iraq", l: "Business websites without a store." },
      { href: "/whatsapp-marketing-iraq", n: "WhatsApp marketing in Iraq", l: "Confirm orders and answer shoppers on WhatsApp." },
      ...COMMON_LINKS,
      { href: "/services/ecommerce", n: "Ecommerce", l: "How MK7 builds and launches online stores." },
    ],
  },
  "whatsapp-marketing-iraq": {
    path: "/whatsapp-marketing-iraq",
    title: "WhatsApp Marketing in Iraq: Business API & Chatbots",
    description:
      "WhatsApp marketing for Iraq businesses: WhatsApp Business Platform, Arabic chatbots, order confirmation for cash on delivery and tracking of chat sales, by MK7 Media.",
    eyebrow: "WhatsApp marketing · Iraq",
    lede: "For Iraq businesses that sell in chat: the official WhatsApp Business Platform, Arabic chatbots, order confirmation before dispatch and tracking that shows which ad brought each paid order.",
    svcName: "WhatsApp marketing in Iraq",
    svcType: "WhatsApp marketing and automation",
    h: {
      h1: ["WhatsApp marketing", { t: "for Iraq businesses.", accent: true }],
      intro: ["Fast replies.", "Confirmed orders."],
      get: ["What WhatsApp", { t: "marketing includes.", accent: true }],
      steps: ["How we set up", { t: "your WhatsApp.", accent: true }],
      pricing: ["How much does WhatsApp", "marketing cost in Iraq?"],
      faq: ["WhatsApp marketing in Iraq,", { t: "answered.", accent: true }],
      closer: ["Let's make every chat", { t: "an order.", accent: true }],
    },
    intro: [
      "Iraqi shops get a lot of messages: price questions from ads, comments moved to chat, customers asking where their order is. When one person answers everything from a phone, replies get slow, orders are not confirmed and drivers arrive at doors where nobody expected them. With cash on delivery, every refused order costs you delivery and time.",
      "We set up the official WhatsApp Business Platform with a verified profile, a shared inbox so several staff can answer, and an Arabic chatbot that answers price, size and delivery questions and hands buyers to a person. Every new order gets a confirmation message before dispatch. Click-to-WhatsApp ads on Facebook and Instagram bring new chats, and our Meta approved app reports confirmed orders back to Meta. Marketing messages go only to customers who opted in, as WhatsApp's rules require.",
      REMOTE,
    ],
    get: [
      { n: "WhatsApp Business Platform", l: "Official API setup, business verification and display name approval, in your own Meta account." },
      { n: "Shared team inbox", l: "Several staff answer from one number, with chats assigned and labelled, never stuck on one phone." },
      { n: "Arabic chatbot", l: "Instant answers on price, sizes, delivery areas and order status, then a handover to your team." },
      { n: "Order confirmation flow", l: "A confirmation message for every new order before dispatch, with a follow-up for customers who do not answer." },
      { n: "Chat sales tracked", l: "Our Meta approved app sends confirmed orders back to Meta, so you see cost per order, not just cost per message." },
      { n: "Opt-in broadcasts", l: "Offers and restock alerts sent with approved templates only to customers who agreed to receive them." },
    ],
    bizIntro:
      "WhatsApp marketing fits any business that sells or books in chat: online shops with cash on delivery, beauty and fashion brands, restaurants, clinics, institutes, car showrooms and real estate offices.",
    pricing:
      "Setup and management are quoted after a short call, because the work depends on your team size, chat volume and whether you need a chatbot. Meta charges WhatsApp conversation fees separately, paid directly to Meta. Click-to-WhatsApp ads use our published monthly ads management fee.",
    waText: "Hi MK7, I'm in Iraq and I'd like help with WhatsApp marketing.",
    faq: [
      { q: "What is the difference between the WhatsApp Business app and the Business Platform?", a: "The free app works on one phone and suits a very small shop. The Business Platform (the API) lets several people answer from one number, connects chatbots and order systems and sends approved template messages. Busy Iraq shops usually need the Platform." },
      { q: "Can WhatsApp confirm cash on delivery orders automatically?", a: "Yes. Each new order gets a confirmation message with the items, price and address. Customers confirm with a tap, and unanswered orders are flagged for a call before the driver goes out." },
      { q: "Can the chatbot answer in Arabic?", a: "Yes, in Arabic or English depending on how the customer writes. For Kurdish we work with a native reviewer on the replies." },
      { q: "Can I send offers to all my customers?", a: "Only to customers who agreed to receive them. WhatsApp requires opt-in for marketing messages and restricts numbers that spam. We set up opt-in collection properly." },
      OWN,
      { q: "My customers message on Messenger, not WhatsApp. Can you help?", a: "Yes. Many Iraq shops get orders in Messenger and Instagram DMs too. We can route those chats into the same inbox and tracking, so nothing is missed." },
    ],
    links: [
      { href: "/meta-ads-agency-iraq", n: "Meta ads agency for Iraq brands", l: "Ads that bring buying chats." },
      { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales from Meta ads", l: "Which ad did each WhatsApp buyer come from?" },
      { href: "/marketing-agency/iraq", n: "Marketing agency for Iraq", l: "Everything MK7 does for businesses in Iraq." },
      { href: "/services/whatsapp-automation", n: "WhatsApp automation", l: "How MK7 builds WhatsApp chatbots and flows." },
    ],
  },
};
