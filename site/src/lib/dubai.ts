import type { Part } from "@/lib/services";
import type { Plan } from "@/components/site/price-block";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes, withAed } from "@/lib/prices";

/* Dubai service pages. Rendered by components/site/dubai-service.tsx, one small page.tsx per route.
   Rules: MK7 has no office in the UAE (say so), no client numbers. Prices: the published USD prices from lib/prices.ts
   (same in every country, MaryKate 2026-12-24); never invent other prices. */

export type DubaiPage = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  lede: string;
  svcName: string;
  svcType: string;
  h: {
    h1: Part[];
    intro: [string, string];
    get: Part[];
    steps: Part[];
    pricing: [string, string];
    faq: Part[];
    closer: Part[];
  };
  intro: string[];
  get: { n: string; l: string }[];
  bizIntro: string;
  pricing: string;
  /* Price cards under the pricing text (service pages only). */
  plans?: Plan[];
  priceNotes?: string[];
  waText?: string;
  faq: { q: string; a: string }[];
  links: { href: string; n: string; l: string }[];
};

/* Every Dubai page, for the "Our services in Dubai" strip and the UAE hub. */
export const DUBAI_PAGES = [
  { href: "/marketing-agency/uae", name: "Marketing agency in Dubai and the UAE" },
  { href: "/website-design-dubai", name: "Website design in Dubai" },
  { href: "/seo-agency-dubai", name: "SEO agency in Dubai" },
  { href: "/social-media-marketing-dubai", name: "Social media marketing in Dubai" },
  { href: "/meta-ads-agency-uae", name: "Meta ads agency in Dubai and the UAE" },
  { href: "/google-ads-agency-dubai", name: "Google Ads agency in Dubai" },
  { href: "/ecommerce-website-dubai", name: "Ecommerce and Shopify stores in Dubai" },
  { href: "/whatsapp-marketing-dubai", name: "WhatsApp marketing and automation in Dubai" },
  { href: "/meta-ads-real-estate-dubai", name: "Meta ads for Dubai real estate" },
  { href: "/industries/restaurants-dubai", name: "Restaurant marketing in Dubai" },
  { href: "/industries/clinics-dubai", name: "Clinic marketing in Dubai" },
  { href: "/industries/beauty-salons-dubai", name: "Salon and spa marketing in Dubai" },
  { href: "/industries/home-services-dubai", name: "Home services marketing in Dubai" },
  { href: "/tiktok-snapchat-ads-uae", name: "TikTok and Snapchat ads in the UAE" },
  { href: "/shopify-developer-uae", name: "Shopify developer for UAE brands" },
  { href: "/whatsapp-marketing-uae", name: "WhatsApp marketing in the UAE" },
];

/* Dubai and UAE guides on the blog, for the UAE hub page (/marketing-agency/uae). */
export const DUBAI_GUIDES = [
  { href: "/blog/marketing-agency-cost-dubai", name: "How much a marketing agency costs in Dubai (AED)" },
  { href: "/blog/social-media-management-cost-dubai", name: "How much social media management costs in Dubai (AED)" },
  { href: "/blog/shopify-store-cost-uae", name: "How much a Shopify store costs in the UAE (AED)" },
  { href: "/blog/hiring-a-marketing-agency-dubai", name: "How to choose a marketing agency in Dubai" },
  { href: "/blog/seo-agencies-dubai", name: "SEO agencies in Dubai, 8 compared" },
  { href: "/blog/meta-ads-agencies-dubai", name: "Meta ads agencies in Dubai, 8 compared" },
  { href: "/blog/web-design-companies-dubai", name: "Web design companies in Dubai, 8 compared" },
  { href: "/blog/shopify-developers-uae", name: "Shopify developers in the UAE, 8 compared" },
];

export const DUBAI_BUSINESSES = [
  "Restaurants, cafes and cloud kitchens",
  "Clinics, dentists and beauty salons",
  "Real estate brokerages and developers",
  "Fashion, jewellery and online stores",
  "Contractors, cleaning and home services",
  "Gyms, coaches and wellness studios",
  "Schools, training centres and tutors",
  "Car rental, dealers and garages",
  "Hotels, tours and travel agencies",
  "Consultants, lawyers and B2B services",
];

const REMOTE =
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Dubai and we do not pretend to. We work remotely with businesses in Dubai, inside your own accounts, on video calls and on WhatsApp. Beirut is only one to two hours behind Dubai, so our working day overlaps with yours, and our team writes in English and Arabic.";

const OWN = {
  q: "Can an agency in Lebanon work for a business in Dubai?",
  a: "Yes. Websites, SEO, ads and social media are all managed online, so the team does not need to sit in Dubai. Everything is set up in accounts you own, we meet on video calls and talk on WhatsApp, and Beirut is only one to two hours behind Dubai.",
};

const COMMON_LINKS = [
  { href: "/marketing-agency/uae", n: "Marketing agency for Dubai and the UAE", l: "Everything MK7 does for businesses in Dubai." },
  { href: "/blog/marketing-agency-cost-dubai", n: "How much a marketing agency costs in Dubai", l: "2026 market ranges in AED, with sources, next to our prices." },
  { href: "/blog/digital-marketing-agency-dubai-vs-lebanon", n: "Hiring a Lebanon agency for a Dubai business", l: "What to check before you work with a remote team." },
];

export const DUBAI: Record<string, DubaiPage> = {
  "website-design-dubai": {
    path: "/website-design-dubai",
    title: "Website Design in Dubai: English & Arabic Websites",
    description:
      "Website design for Dubai businesses: fast English and Arabic sites with WhatsApp buttons, Google Maps, booking and tracking, built remotely by MK7 Media.",
    eyebrow: "Website design · Dubai",
    lede: "Websites for Dubai businesses that load fast on a phone, read well in English and Arabic, and turn visitors into WhatsApp chats, calls and bookings.",
    svcName: "Website design in Dubai",
    svcType: "Website design and development",
    h: {
      h1: ["Website design", { t: "for Dubai businesses.", accent: true }],
      intro: ["A website that brings", "customers, not just visits."],
      get: ["What your Dubai", { t: "website includes.", accent: true }],
      steps: ["How we build", { t: "your site.", accent: true }],
      pricing: ["How much does a website", "cost in Dubai?"],
      faq: ["Website design in Dubai,", { t: "answered.", accent: true }],
      closer: ["Let's build a site that", { t: "brings you customers.", accent: true }],
    },
    intro: [
      "In Dubai most customers find a business on Google, Instagram or Google Maps, then check the website on their phone before they message or call. If the site is slow, only in one language or hides the WhatsApp button, they move on to the next result. A good website answers the first questions, shows that you are real and makes the next step one tap away.",
      "We build websites for restaurants, clinics, salons, contractors, consultants, schools and retail brands. Each site is designed around the action that matters for that business: a booking, a quote request, a WhatsApp chat or a call. Pages are written for the way Dubai customers search, in English and in Arabic when your customers need it.",
      REMOTE,
    ],
    get: [
      { n: "English and Arabic pages", l: "Both languages planned from the start, with proper right to left layout for Arabic, not a translation plugin added later." },
      { n: "Built for phones first", l: "Most Dubai visitors arrive on a phone. Pages load fast on mobile data and the main button is always within reach." },
      { n: "WhatsApp, calls and bookings", l: "WhatsApp chat buttons, click to call, booking or quote forms, and Google Maps directions where they help." },
      { n: "Ready for Google and AI search", l: "Clean structure, page titles and descriptions, schema markup and a sitemap, so Google, Bing and AI assistants can read every page." },
      { n: "Tracking from day one", l: "Google Analytics, Meta pixel and conversion events set up, so you know which visits turn into chats and bookings." },
      { n: "Yours to keep", l: "The domain, the hosting account and the content are in your name. We hand over logins and a short guide to update the site." },
    ],
    bizIntro:
      "We design websites for every kind of business in Dubai, from a single clinic or cafe to a company with several branches. One example is mkatelier.club, our own brand.",
    pricing:
      "Our website packages are the same in every country we work in, priced in US dollars, and they depend on how many products you sell. Pick the one that matches your catalog, or send us a message with what you need and we will tell you which fits.",
    plans: withAed(websitePlans()),
    priceNotes: priceNotes("en", { which: true, aed: true }),
    waText: "Hi MK7, I'm in Dubai and I'd like a website. Can you tell me which package fits?",
    faq: [
      { q: "How long does it take to build a website for a Dubai business?", a: "A business website with a few pages usually takes two to four weeks once we have your content. Larger sites with bookings, two languages or many service pages take longer. You get a timeline before work starts." },
      { q: "Do you build websites in Arabic?", a: "Yes. Our team writes and builds in English and Arabic, with proper right to left layout for the Arabic pages, so both versions look and read naturally." },
      { q: "Will my website show up on Google in Dubai?", a: "Every site is built with clean page structure, titles, descriptions, schema and a sitemap, and connected to Google Search Console. Ranking for competitive searches takes ongoing SEO work, which we also offer." },
      { q: "Can customers contact me on WhatsApp from the website?", a: "Yes. We add WhatsApp chat buttons with a ready message, click to call and forms that reach you instantly, and we track which pages bring the most chats." },
      { q: "How much does a website cost in Dubai with MK7?", a: "Our website packages are $300 (about AED 1,100) for up to 200 products, $500 (about AED 1,840) for a larger catalog and $1,000 (about AED 3,670) for unlimited products with 3 months of website management included. Prices are in US dollars and the same in every country we work in. The dirham amounts are approximate, at the pegged rate of 3.6725 AED per US dollar." },
      OWN,
      { q: "Who owns the website after it is built?", a: "You do. The domain, hosting and content are in your name, and you get the logins. If you want, we keep looking after updates and hosting for you." },
    ],
    links: [
      { href: "/ecommerce-website-dubai", n: "Ecommerce and Shopify stores in Dubai", l: "Online stores with Tabby, Tamara, Apple Pay and cash on delivery." },
      { href: "/seo-agency-dubai", n: "SEO agency in Dubai", l: "Get the new site found on Google, Maps and AI search." },
      ...COMMON_LINKS,
      { href: "/services/websites", n: "Website services", l: "How MK7 plans, designs and builds websites." },
    ],
  },

  "seo-agency-dubai": {
    path: "/seo-agency-dubai",
    title: "SEO Agency in Dubai: Google, Maps & AI Search",
    description:
      "SEO for Dubai businesses: Google rankings, Google Maps and AI search (ChatGPT, Gemini) in English and Arabic, with technical fixes, content and local SEO.",
    eyebrow: "SEO · Dubai",
    lede: "SEO for Dubai businesses that want to be found on Google, on Google Maps and in AI answers from ChatGPT and Gemini, in English and Arabic.",
    svcName: "SEO services in Dubai",
    svcType: "Search engine optimisation",
    h: {
      h1: ["SEO agency", { t: "for Dubai businesses.", accent: true }],
      intro: ["Be the business people", "find first."],
      get: ["What our SEO work", { t: "covers in Dubai.", accent: true }],
      steps: ["How an SEO project", { t: "runs.", accent: true }],
      pricing: ["How much does SEO", "cost in Dubai?"],
      faq: ["SEO in Dubai,", { t: "answered.", accent: true }],
      closer: ["Let's get your business", { t: "found in Dubai.", accent: true }],
    },
    intro: [
      "Dubai is one of the most competitive search markets in the region. People search in English and in Arabic, often with an area name like Business Bay, JLT, Dubai Marina, Deira or Al Barsha, and more and more of them ask ChatGPT or Google's AI answers instead of scrolling a list of links. SEO today means being the business that Google, Maps and AI assistants trust enough to show.",
      "We start with the searches that bring paying customers, not vanity keywords. Then we fix what stops your site from ranking, write the pages your customers are looking for, and build the local signals that matter in Dubai: your Google Business Profile, consistent business details across directories and reviews from real customers.",
      REMOTE,
    ],
    get: [
      { n: "Keyword and competitor research", l: "The English and Arabic searches your customers use in Dubai, which competitors own them and where you can win." },
      { n: "Technical SEO fixes", l: "Speed, mobile issues, indexing, duplicate pages, broken links and schema, checked in Google Search Console and Bing Webmaster Tools." },
      { n: "Local SEO and Google Maps", l: "Google Business Profile setup and posts, service areas, categories and business listings, so you show up on Maps for nearby searches." },
      { n: "Pages that answer searches", l: "Service and area pages and guides written for the questions Dubai customers ask, in English and Arabic." },
      { n: "AI search visibility (GEO)", l: "Clear facts, FAQs, schema and an llms.txt file, so ChatGPT, Gemini and Perplexity can understand and mention your business." },
      { n: "Monthly reporting", l: "Rankings, clicks, calls and enquiries from search, and what we work on next, in plain words." },
    ],
    bizIntro:
      "SEO works for almost any business that customers search for in Dubai, from a dental clinic in Jumeirah to a cleaning company covering the whole city or an online store selling across the UAE.",
    pricing:
      "Our SEO is a one-time $650 (about AED 2,390) setup, then $300 per month (about AED 1,100), in US dollars. The price is the same in every country we work in, for English or Arabic content.",
    plans: withAed(seoPlans()),
    priceNotes: priceNotes("en", { aed: true }),
    waText: "Hi MK7, I'm in Dubai and I'd like help with SEO.",
    faq: [
      { q: "How long does SEO take in Dubai?", a: "Technical fixes and Google Maps improvements can show results within weeks. Ranking for competitive Dubai searches usually takes three to six months of steady work, depending on your competitors and your starting point." },
      { q: "Do you do SEO in Arabic?", a: "Yes. We research Arabic searches separately from English ones and write Arabic pages that read naturally, because direct translations rarely match how people search." },
      { q: "Can you help my business show up on Google Maps in Dubai?", a: "Yes. We set up or improve your Google Business Profile, choose the right categories and service areas, add posts and photos, and make your business details consistent across directories." },
      { q: "Can you get my business mentioned by ChatGPT?", a: "Nobody can guarantee what an AI assistant says. We make your business easy for AI tools to understand and cite: clear facts on your site, FAQs, schema, Bing indexing and mentions on trusted sites, which is what these tools draw on." },
      { q: "How much does SEO cost in Dubai with MK7?", a: "Our SEO is a one-time $650 setup (about AED 2,390), then $300 per month (about AED 1,100), in US dollars, for English or Arabic content. The dirham amounts are approximate, at the pegged rate of 3.6725 AED per US dollar." },
      OWN,
      { q: "Do you guarantee first position on Google?", a: "No honest agency can guarantee a position, because Google decides the rankings. We commit to the work, show you what we did every month and measure the enquiries search brings." },
    ],
    links: [
      { href: "/website-design-dubai", n: "Website design in Dubai", l: "A fast, bilingual site built to rank." },
      { href: "/google-ads-agency-dubai", n: "Google Ads agency in Dubai", l: "Paid search while SEO grows." },
      { href: "/blog/seo-agencies-dubai", n: "SEO agencies in Dubai, 8 compared", l: "A disclosed comparison of SEO agencies serving Dubai businesses." },
      ...COMMON_LINKS,
      { href: "/services/seo", n: "SEO services", l: "How MK7 approaches Google, Maps and AI search." },
    ],
  },

  "social-media-marketing-dubai": {
    path: "/social-media-marketing-dubai",
    title: "Social Media Marketing Agency in Dubai",
    description:
      "Social media management for Dubai businesses: Instagram, TikTok and Facebook content and Reels in English and Arabic, plus ads that bring messages and sales.",
    eyebrow: "Social media · Dubai",
    lede: "Social media for Dubai businesses: content people stop for on Instagram and TikTok, captions in English and Arabic, and ads that turn followers into messages and sales.",
    svcName: "Social media marketing in Dubai",
    svcType: "Social media management and advertising",
    h: {
      h1: ["Social media marketing", { t: "in Dubai.", accent: true }],
      intro: ["Content that sells,", "not just posts."],
      get: ["What we handle", { t: "on your accounts.", accent: true }],
      steps: ["How we run", { t: "your accounts.", accent: true }],
      pricing: ["How much does social media", "management cost in Dubai?"],
      faq: ["Social media in Dubai,", { t: "answered.", accent: true }],
      closer: ["Let's make your accounts", { t: "bring customers.", accent: true }],
    },
    intro: [
      "In Dubai, Instagram and TikTok are where many people discover a restaurant, a salon, a clinic or a new brand, and a DM or WhatsApp message is often the first step before they buy. Posting regularly is not enough in a city this crowded. Your content has to stop the scroll, look as good as the competition and make it easy to get in touch.",
      "We plan the content around what your customers care about, film and edit Reels and TikToks, write captions in English and Arabic, and manage the comments and messages if you want. When organic reach is not enough, we put paid ads behind the posts that already work.",
      REMOTE,
    ],
    get: [
      { n: "Monthly content plan", l: "Topics, formats and dates agreed in advance, built around your offers, seasons and Dubai moments like Ramadan, DSF and National Day." },
      { n: "Reels and TikToks", l: "Short video ideas, scripts and editing, using footage you film or that we arrange, made for the way each platform works." },
      { n: "English and Arabic captions", l: "Captions and hooks written in both languages, with the right tone for Dubai residents, Emiratis and visitors." },
      { n: "Community management", l: "Replies to comments and DMs within agreed hours, with leads passed to your team on WhatsApp." },
      { n: "Paid social ads", l: "Instagram, Facebook and TikTok ads behind your best content, aimed at people in Dubai who are likely to buy." },
      { n: "Monthly report", l: "Reach, followers, messages, leads and sales from social, and what we will change next month." },
    ],
    bizIntro:
      "We run social media for businesses across Dubai, from restaurants and beauty brands to clinics, gyms, schools and B2B companies that want a professional presence on LinkedIn and Instagram.",
    pricing:
      "Social media management is $300 per month (about AED 1,100) for static posts and stories, and video content is $700 (about AED 2,570) for 7 videos or $1,200 (about AED 4,410) for 13 videos. Prices are in US dollars and the same in every country we work in. If you also run ads, the ad budget is paid directly to the platforms.",
    plans: withAed(socialPlans()),
    priceNotes: priceNotes("en", { aed: true }),
    waText: "Hi MK7, I'm in Dubai and I'd like help with social media management.",
    faq: [
      { q: "Which platforms matter most for Dubai businesses?", a: "For most consumer businesses, Instagram and TikTok come first, with Facebook for ads and older audiences. LinkedIn matters for B2B. We recommend the platforms where your customers actually spend time instead of posting everywhere." },
      { q: "Do you film the videos?", a: "We plan the shots and write the scripts. You can film with your phone following our brief, or we arrange a videographer in Dubai and edit the footage ourselves." },
      { q: "Can you post in Arabic and English?", a: "Yes. We write captions in both languages, either as separate posts or in one caption, depending on who follows you." },
      { q: "How many posts a month do I need?", a: "It depends on your business, but three to five quality posts a week with regular Reels or TikToks works better than daily posts that nobody watches. We suggest a rhythm you can keep up." },
      { q: "How much does social media management cost in Dubai with MK7?", a: "Social media management is $300 per month (about AED 1,100) for static posts and stories. Video content is $700 (about AED 2,570) for 7 videos or $1,200 (about AED 4,410) for 13 videos. Prices are in US dollars. The dirham amounts are approximate, at the pegged rate of 3.6725 AED per US dollar." },
      OWN,
      { q: "Do I keep my accounts and content?", a: "Yes. Your accounts stay in your name and all content we make for you is yours to keep." },
    ],
    links: [
      { href: "/meta-ads-agency-uae", n: "Meta ads agency for Dubai and the UAE", l: "Facebook and Instagram ads built around sales." },
      { href: "/whatsapp-marketing-dubai", n: "WhatsApp marketing in Dubai", l: "Turn DMs and chats into orders." },
      { href: "/blog/social-media-management-cost-dubai", n: "How much social media management costs in Dubai", l: "2026 ranges in AED for management, video and ad budgets, with sources." },
      ...COMMON_LINKS,
      { href: "/services/content-social", n: "Content and social services", l: "How MK7 plans and produces content." },
    ],
  },

  "google-ads-agency-dubai": {
    path: "/google-ads-agency-dubai",
    title: "Google Ads Agency in Dubai: PPC for Calls, Leads & Sales",
    description:
      "Google Ads management for Dubai businesses: Search, Maps, Performance Max and YouTube campaigns in English and Arabic, with call and lead tracking.",
    eyebrow: "Google Ads · Dubai",
    lede: "Google Ads for Dubai businesses: show up at the moment someone searches for what you sell, in English or Arabic, and pay for calls, leads and sales instead of clicks that go nowhere.",
    svcName: "Google Ads management in Dubai",
    svcType: "Pay per click advertising",
    h: {
      h1: ["Google Ads agency", { t: "for Dubai businesses.", accent: true }],
      intro: ["Be there when Dubai", "searches for you."],
      get: ["What we set up", { t: "and manage.", accent: true }],
      steps: ["How a Google Ads", { t: "account starts.", accent: true }],
      pricing: ["How much do Google Ads", "cost in Dubai?"],
      faq: ["Google Ads in Dubai,", { t: "answered.", accent: true }],
      closer: ["Let's turn searches", { t: "into customers.", accent: true }],
    },
    intro: [
      "When someone in Dubai searches for an emergency plumber, a dentist near them, a catering company or a used car, they are ready to act. Google Ads put your business at the top of those searches today, while SEO takes months. The catch is that clicks in Dubai are expensive in many categories, so a badly set up account burns budget fast.",
      "We build Google Ads accounts around the searches that bring customers, with tight keyword lists, negative keywords to block wasted clicks, ads in English and Arabic, and conversion tracking for calls, WhatsApp clicks, forms and purchases. Then we check the search terms every week and move budget to what works.",
      REMOTE,
    ],
    get: [
      { n: "Search campaigns", l: "Keywords chosen by intent, grouped by service and area, with ads written in English and Arabic for each group." },
      { n: "Calls and Maps", l: "Call ads, location assets and Google Business Profile linking, so nearby customers can call or get directions in one tap." },
      { n: "Performance Max and Shopping", l: "For online stores, product feeds and Performance Max campaigns set up with clean conversion data." },
      { n: "Conversion tracking", l: "Calls, WhatsApp clicks, forms and purchases tracked in Google Ads and Analytics, so we optimise for customers, not clicks." },
      { n: "Weekly search term checks", l: "Wasted searches blocked, bids and budgets adjusted, and new ads tested every week." },
      { n: "Clear reporting", l: "Spend, cost per lead or sale and what we changed, sent weekly or monthly in plain words." },
    ],
    bizIntro:
      "Google Ads works best for businesses people actively search for in Dubai: home services, clinics, legal and financial services, car rental, education, real estate and online stores.",
    pricing:
      "Google Ads in Dubai has two costs: the budget you pay Google for clicks, which depends on your category and competition, and our management fee, which is $400 per month (about AED 1,470), in US dollars, the same in every country we work in. On a free call we look at your searches and suggest a realistic starting budget.",
    plans: withAed(adsPlans()),
    priceNotes: priceNotes("en", { platform: "Google", aed: true }),
    waText: "Hi MK7, I'm in Dubai and I'd like help with Google Ads.",
    faq: [
      { q: "How much should I spend on Google Ads in Dubai?", a: "It depends on how expensive clicks are in your category and how many leads you need. We look at real search volumes and costs for your keywords and suggest a starting budget that can produce enough data to learn from. Our management fee is $400 per month (about AED 1,470), separate from the click budget. The dirham amounts are approximate, at the pegged rate of 3.6725 AED per US dollar." },
      { q: "Should my Google Ads be in Arabic or English?", a: "Often both. Many Dubai customers search in English, but Arabic searches can be cheaper and less competitive. We run separate campaigns so you see which language brings customers." },
      { q: "Google Ads or Meta ads: which is better in Dubai?", a: "Google Ads catch people already searching for what you sell. Meta ads create demand among people who are not searching yet. Many Dubai businesses use both; we help you decide where to start based on your product." },
      { q: "Can you track calls and WhatsApp clicks from Google Ads?", a: "Yes. We set up call tracking, WhatsApp click events and form conversions, so the account optimises for real enquiries." },
      OWN,
      { q: "Who owns the Google Ads account?", a: "You do. The account is in your name with your payment method, and we manage it with access you can remove at any time." },
    ],
    links: [
      { href: "/seo-agency-dubai", n: "SEO agency in Dubai", l: "Organic rankings to lower your cost per lead over time." },
      { href: "/meta-ads-agency-uae", n: "Meta ads agency for Dubai and the UAE", l: "Facebook and Instagram ads." },
      ...COMMON_LINKS,
      { href: "/services/paid-ads", n: "Paid ads services", l: "Google, Meta, YouTube and TikTok ads." },
    ],
  },

  "ecommerce-website-dubai": {
    path: "/ecommerce-website-dubai",
    title: "Ecommerce Website & Shopify Store Development in Dubai",
    description:
      "Online stores for Dubai brands: Shopify and custom ecommerce in English and Arabic, with Tabby, Tamara, Apple Pay, cash on delivery and UAE shipping.",
    eyebrow: "Ecommerce · Dubai",
    lede: "Online stores for Dubai brands, built on Shopify or custom, in English and Arabic, with the payment and delivery options UAE shoppers expect.",
    svcName: "Ecommerce website development in Dubai",
    svcType: "Ecommerce and Shopify development",
    h: {
      h1: ["Ecommerce websites", { t: "for Dubai brands.", accent: true }],
      intro: ["A store UAE shoppers", "trust and buy from."],
      get: ["What your store", { t: "comes with.", accent: true }],
      steps: ["How we build", { t: "your store.", accent: true }],
      pricing: ["How much does an online", "store cost in Dubai?"],
      faq: ["Ecommerce in Dubai,", { t: "answered.", accent: true }],
      closer: ["Let's open your", { t: "online store.", accent: true }],
    },
    intro: [
      "UAE shoppers buy online often and expect a smooth experience: fast pages, prices in dirhams, Apple Pay, instalments with Tabby or Tamara, cash on delivery for some products and delivery within a day or two. A store that misses these loses sales to the one that has them.",
      "We build stores on Shopify for most brands, because it is reliable and easy for your team to run, and custom builds when a business needs something Shopify cannot do. Every store is set up with English and Arabic, local payments and shipping, and the tracking your ads need to work.",
      REMOTE,
    ],
    get: [
      { n: "Shopify or custom store", l: "Theme design or a custom build, product pages that sell, collections, search and a fast checkout." },
      { n: "English and Arabic", l: "A bilingual store with proper right to left Arabic pages and translated product details." },
      { n: "UAE payments", l: "Card payments, Apple Pay, Tabby and Tamara instalments and cash on delivery where it makes sense for your products." },
      { n: "Delivery and VAT", l: "Shipping zones across the emirates, delivery partner setup and prices shown with 5% VAT." },
      { n: "WhatsApp ordering", l: "WhatsApp buttons and order notifications, so customers who prefer to chat can still buy." },
      { n: "Tracking for ads", l: "Meta pixel, Conversions API, Google Analytics and Google Ads conversions, so every sale is counted." },
    ],
    bizIntro:
      "We build stores for fashion and abaya brands, jewellery, perfume and beauty, home decor, electronics, food and gifts, and for service businesses that sell packages online. One example is mkatelier.club, our own store.",
    pricing:
      "Our online store packages are the same in every country we work in, priced in US dollars, and they depend on how many products you sell. If you build on Shopify, Shopify's own monthly plan and any paid apps, payment or delivery services are paid directly to them.",
    plans: withAed(websitePlans()),
    priceNotes: priceNotes("en", { which: true, aed: true }),
    waText: "Hi MK7, I'm in Dubai and I'd like an online store. Can you tell me which package fits?",
    faq: [
      { q: "Shopify or a custom website: which is better for a Dubai store?", a: "Shopify suits most brands: it is reliable, secure and easy to run, with apps for UAE payments and delivery. A custom build makes sense for unusual products, complex pricing or marketplace features." },
      { q: "Can my store accept Tabby, Tamara and cash on delivery?", a: "Yes. We set up the payment options that fit your products and margins, including card payments, Apple Pay, Tabby and Tamara instalments and cash on delivery." },
      { q: "Can the store be in Arabic and English?", a: "Yes. We build bilingual stores with proper Arabic layout and translated product details, so Arabic speaking shoppers get the same experience." },
      { q: "How long does it take to launch an online store?", a: "A Shopify store with a few dozen products usually takes three to six weeks once products and photos are ready. Custom builds take longer. You get a timeline before work starts." },
      { q: "How much does an online store cost in Dubai with MK7?", a: "Our online store packages are $300 (about AED 1,100) for up to 200 products, $500 (about AED 1,840) for a larger catalog and $1,000 (about AED 3,670) for unlimited products with 3 months of website management included, in US dollars. Shopify's own plan, apps, payment and delivery fees are paid directly to those providers. The dirham amounts are approximate, at the pegged rate of 3.6725 AED per US dollar." },
      OWN,
      { q: "Can you also run ads for the store?", a: "Yes. We run Meta, Google and TikTok ads for online stores and set up the tracking first, so the ads are optimised for purchases." },
    ],
    links: [
      { href: "/website-design-dubai", n: "Website design in Dubai", l: "Business websites in English and Arabic." },
      { href: "/meta-ads-agency-uae", n: "Meta ads agency for Dubai and the UAE", l: "Ads that bring buyers to your store." },
      { href: "/shopify-developer-saudi-arabia", n: "Shopify developer for Saudi stores", l: "Selling across the Gulf." },
      { href: "/blog/shopify-store-cost-uae", n: "How much a Shopify store costs in the UAE", l: "Build prices, Shopify plan fees, Tabby, Tamara and domain costs in AED." },
      ...COMMON_LINKS,
    ],
  },

  "whatsapp-marketing-dubai": {
    path: "/whatsapp-marketing-dubai",
    title: "WhatsApp Marketing & Chatbots in Dubai",
    description:
      "WhatsApp marketing for Dubai businesses: Business Platform setup, chatbots and auto replies in English and Arabic, broadcasts and sales tracking for ads.",
    eyebrow: "WhatsApp marketing · Dubai",
    lede: "WhatsApp for Dubai businesses: answer every customer fast, in English or Arabic, send offers to people who opted in, and know which ads and chats turn into sales.",
    svcName: "WhatsApp marketing and automation in Dubai",
    svcType: "WhatsApp Business Platform setup and automation",
    h: {
      h1: ["WhatsApp marketing", { t: "for Dubai businesses.", accent: true }],
      intro: ["Where Dubai customers", "already talk to you."],
      get: ["What we set up", { t: "on WhatsApp.", accent: true }],
      steps: ["How we set up", { t: "your WhatsApp.", accent: true }],
      pricing: ["How much does WhatsApp", "marketing cost in Dubai?"],
      faq: ["WhatsApp in Dubai,", { t: "answered.", accent: true }],
      closer: ["Let's turn your chats", { t: "into sales.", accent: true }],
    },
    intro: [
      "In Dubai, WhatsApp is often the first place a customer contacts a business, whether they saw an ad, found you on Google Maps or were referred by a friend. When replies are slow or messages get lost between staff phones, sales go to the business that answered first.",
      "We set up WhatsApp properly for growing businesses: the official WhatsApp Business Platform, a shared inbox for your team, automatic replies and simple chatbots that answer common questions and collect details, and opt in broadcasts for offers. For businesses running ads, MK7's own Meta approved app reports which chats became sales, so the ads learn to find buyers.",
      REMOTE,
    ],
    get: [
      { n: "WhatsApp Business Platform", l: "Official API setup with your number, verified business details and message templates approved by Meta." },
      { n: "Shared team inbox", l: "Several staff answer from one number, with chats assigned, tagged and never lost on a personal phone." },
      { n: "Auto replies and chatbots", l: "Instant answers in English and Arabic for prices, hours, locations and bookings, with a hand over to a person when needed." },
      { n: "Broadcasts to opted in customers", l: "Offers, reminders and updates sent to customers who agreed to receive them, following WhatsApp's rules." },
      { n: "Sales tracking for ads", l: "Click to WhatsApp ads connected to your pixel, so Meta knows which chats turned into orders." },
      { n: "CRM connection", l: "Leads and orders from WhatsApp sent to your CRM or a shared sheet, tagged by source." },
    ],
    bizIntro:
      "WhatsApp automation helps any Dubai business that gets many similar questions: restaurants and delivery, clinics and salons taking bookings, real estate brokers, car rental, retail and online stores.",
    pricing:
      "WhatsApp marketing in Dubai has two parts: Meta's per conversation fees for the WhatsApp Business Platform, which depend on how many messages you send, and our work to set up and run the system. There is no fixed package for the WhatsApp setup, because it depends on the automation, the number of team members and the integrations, so we quote it after a free call. If you also want ads that send people to WhatsApp, our ads management is $400 per month (about AED 1,470), in US dollars, with the ad budget paid directly to Meta.",
    faq: [
      { q: "What is the difference between the WhatsApp Business app and the WhatsApp Business Platform?", a: "The free app works on one or two phones. The Business Platform (API) lets a team share one number, add automation and chatbots, send approved broadcasts and connect WhatsApp to your CRM and ads." },
      { q: "Can a WhatsApp chatbot answer in Arabic and English?", a: "Yes. We set up replies in both languages and route customers to a person whenever the bot cannot help." },
      { q: "Can I send promotional messages on WhatsApp in the UAE?", a: "Yes, to customers who have opted in, using message templates approved by Meta. We set up opt in collection and templates that follow WhatsApp's rules, so your number stays in good standing." },
      { q: "Can you track which ads bring WhatsApp sales?", a: "Yes. MK7 runs its own Meta approved app that reports when a chat from a click to WhatsApp ad becomes an order, so you see real sales per ad and the ads optimise for buyers." },
      OWN,
      { q: "Will I keep my current WhatsApp number?", a: "In most cases yes. A number can be moved from the WhatsApp Business app to the Business Platform; we check your setup on the call and explain the steps before anything changes." },
    ],
    links: [
      { href: "/meta-ads-agency-uae", n: "Meta ads agency for Dubai and the UAE", l: "Click to WhatsApp ads that bring buyers." },
      { href: "/blog/click-to-whatsapp-ads", n: "Click to WhatsApp ads", l: "How ads that open a chat work." },
      { href: "/blog/track-whatsapp-sales-meta-ads", n: "Track WhatsApp sales from Meta ads", l: "Click IDs and the Conversions API, explained." },
      ...COMMON_LINKS,
      { href: "/services/whatsapp-automation", n: "WhatsApp automation services", l: "How MK7 builds WhatsApp systems." },
    ],
  },
  "restaurants-dubai": {
    path: "/industries/restaurants-dubai",
    title: "Restaurant Marketing in Dubai: Instagram, Maps & Orders",
    description:
      "Marketing for Dubai restaurants, cafes and cloud kitchens: Instagram and TikTok content, Google Maps, Meta ads and WhatsApp orders in English and Arabic.",
    eyebrow: "Restaurant marketing · Dubai",
    lede: "Marketing for Dubai restaurants, cafes and cloud kitchens: more tables booked, more direct orders and more people finding you on Google Maps and Instagram.",
    svcName: "Restaurant marketing in Dubai",
    svcType: "Restaurant and food business marketing",
    h: {
      h1: ["Restaurant marketing", { t: "in Dubai.", accent: true }],
      intro: ["Full tables,", "not just followers."],
      get: ["What we do for", { t: "Dubai restaurants.", accent: true }],
      steps: ["How we start", { t: "with your restaurant.", accent: true }],
      pricing: ["How much does restaurant", "marketing cost in Dubai?"],
      faq: ["Restaurant marketing in Dubai,", { t: "answered.", accent: true }],
      closer: ["Let's fill your", { t: "tables and order list.", accent: true }],
    },
    intro: [
      "Dubai has thousands of restaurants and new ones open every week. People choose where to eat by scrolling Instagram and TikTok, checking Google Maps ratings and photos, and ordering through apps like Talabat, Deliveroo and Careem. A restaurant that looks great online and is easy to book or order from wins over one with better food that nobody finds.",
      "We help restaurants, cafes and cloud kitchens get found and chosen: a Google Business Profile with the right photos, menu and hours, Instagram and TikTok content that makes people hungry, ads aimed at people nearby at the right time of day, and a simple way to book or order directly on WhatsApp or your website, so you keep more of the margin that delivery apps take.",
      REMOTE,
    ],
    get: [
      { n: "Google Maps and reviews", l: "Google Business Profile with menu, photos, hours and booking link, plus a simple routine to ask happy guests for reviews." },
      { n: "Instagram and TikTok content", l: "Reels and short videos of your dishes, kitchen and team, planned around new dishes, offers and Dubai seasons like Ramadan iftar and DSF." },
      { n: "Ads for nearby diners", l: "Meta and TikTok ads shown to people near your branch, at lunch and dinner time, in English and Arabic." },
      { n: "Direct orders and bookings", l: "WhatsApp ordering, a booking page or a simple ordering website, so regulars can order without paying app commission every time." },
      { n: "Website and menu", l: "A fast website with your menu, location, opening hours and booking button, readable on any phone." },
      { n: "Monthly report", l: "Bookings, direct orders, calls, Maps views and reviews, with what we will change next month." },
    ],
    bizIntro:
      "We work with fine dining and casual restaurants, cafes and coffee shops, bakeries, cloud kitchens and delivery-only brands, and food businesses with several branches across Dubai.",
    pricing:
      "Restaurant marketing in Dubai depends on how many branches you have, how much content you need each month, who films it, whether ads are included and whether you need a website or ordering system. Our published prices are in US dollars: ads management is $400 per month (about AED 1,470) plus your ad budget, social media management is $300 per month (about AED 1,100) and websites start at $300 (about AED 1,100). On a free call we look at your restaurant and send a clear monthly quote.",
    faq: [
      { q: "What is the best way to market a restaurant in Dubai?", a: "Start with what diners check before they decide: your Google Maps listing, your reviews and your Instagram. Then add regular short videos and ads aimed at people nearby, and make booking or ordering one tap away on WhatsApp or your website." },
      { q: "Can you help us get more direct orders instead of only delivery apps?", a: "Yes. Delivery apps bring new customers, but direct orders keep more of your margin. We set up WhatsApp or website ordering and promote it to your regulars and to people who already follow you." },
      { q: "Do you film food videos in Dubai?", a: "We plan the shots and scripts. Your team can film on a phone following our brief, or we arrange a videographer in Dubai and edit the footage ourselves." },
      { q: "How do we get more Google reviews for our restaurant?", a: "We set up a simple routine: a short link or QR code on tables and receipts, a message after delivery orders, and replies to every review. We never buy reviews, because Google removes fake ones and can penalise the listing." },
      OWN,
      { q: "Can you run ads for Ramadan and other seasons?", a: "Yes. We plan iftar and suhoor campaigns, National Day and DSF offers, and new menu launches ahead of time, in English and Arabic." },
    ],
    links: [
      { href: "/social-media-marketing-dubai", n: "Social media marketing in Dubai", l: "Instagram and TikTok content and ads." },
      { href: "/seo-agency-dubai", n: "SEO and Google Maps in Dubai", l: "Get found on Google and Maps." },
      { href: "/whatsapp-marketing-uae", n: "WhatsApp marketing in the UAE", l: "Orders and bookings on WhatsApp." },
      ...COMMON_LINKS,
    ],
  },

  "clinics-dubai": {
    path: "/industries/clinics-dubai",
    title: "Clinic Marketing in Dubai: Patients from Google, Maps & Ads",
    description:
      "Marketing for Dubai clinics, dentists and aesthetic centres: Google Ads, Maps, SEO, Meta ads and WhatsApp bookings in English and Arabic, within DHA ad rules.",
    eyebrow: "Clinic marketing · Dubai",
    lede: "Marketing for Dubai clinics, dental practices and aesthetic centres: more booked appointments from Google, Google Maps, Instagram and WhatsApp, with ads that respect health advertising rules.",
    svcName: "Clinic and healthcare marketing in Dubai",
    svcType: "Healthcare marketing",
    h: {
      h1: ["Clinic marketing", { t: "in Dubai.", accent: true }],
      intro: ["More booked appointments,", "done properly."],
      get: ["What we do for", { t: "Dubai clinics.", accent: true }],
      steps: ["How we start", { t: "with your clinic.", accent: true }],
      pricing: ["How much does clinic", "marketing cost in Dubai?"],
      faq: ["Clinic marketing in Dubai,", { t: "answered.", accent: true }],
      closer: ["Let's fill your", { t: "appointment book.", accent: true }],
    },
    intro: [
      "Patients in Dubai usually start with a search: dentist near me, dermatologist in Jumeirah, physiotherapy in Business Bay. They compare Google ratings, look at the clinic's Instagram and then book by WhatsApp or phone. Clinics that show up first, look trustworthy and reply fast get the appointment.",
      "Health advertising in Dubai has its own rules. Medical and health ads need approval from the Dubai Health Authority (DHA), and Meta and Google limit what clinics can say and show, for example in before and after images. We plan campaigns that respect these rules: your clinic applies for the approvals, and we make sure every ad, page and post matches them.",
      REMOTE,
    ],
    get: [
      { n: "Google Ads for treatments", l: "Search campaigns for the treatments you want to grow, in English and Arabic, with call and WhatsApp tracking." },
      { n: "Google Maps and reviews", l: "A complete Google Business Profile per branch and a routine for patient reviews, following privacy rules." },
      { n: "SEO for treatment pages", l: "Clear pages for each treatment and doctor that answer the questions patients search for." },
      { n: "Meta ads within the rules", l: "Instagram and Facebook campaigns built within health ad policies and DHA approvals." },
      { n: "WhatsApp bookings", l: "Fast replies, booking flows and reminders on WhatsApp, so enquiries turn into appointments." },
      { n: "Monthly report", l: "Calls, WhatsApp enquiries, booked appointments by treatment and cost per booking." },
    ],
    bizIntro:
      "We work with dental clinics, dermatology and aesthetic centres, physiotherapy and wellness clinics, specialist doctors, IVF and family clinics, and medical centres with several branches.",
    pricing:
      "Clinic marketing in Dubai depends on the number of treatments and branches, the channels you need, the content and the ad budget. Our published prices are in US dollars: ads management is $400 per month (about AED 1,470) plus your ad budget, social media management is $300 per month (about AED 1,100) and websites start at $300 (about AED 1,100). On a free call we go through your treatments and goals and send a clear quote.",
    faq: [
      { q: "Do clinic ads in Dubai need approval?", a: "Yes. Medical and health advertising in Dubai needs approval from the Dubai Health Authority (DHA). Your clinic applies for the permit; we make sure the ads and landing pages match what was approved." },
      { q: "Can clinics use before and after photos in ads?", a: "Meta and Google restrict before and after images and claims for many treatments, and local rules apply too. We plan creative that shows your clinic, team and results in ways the platforms and regulators allow." },
      { q: "Which works best for clinics: Google Ads or Instagram?", a: "Google Ads catch people already searching for a treatment, so they usually bring bookings fastest. Instagram builds trust and demand for elective treatments. Most clinics use both, with Google Maps and reviews underneath." },
      { q: "Can you handle patient enquiries on WhatsApp?", a: "We set up WhatsApp with quick replies, booking flows and reminders. Your team handles medical questions; the system makes sure no enquiry is missed." },
      OWN,
      { q: "Do you guarantee a number of patients?", a: "No. We commit to the work, track every call, chat and booking, and show you the cost per appointment so you can judge the results." },
    ],
    links: [
      { href: "/google-ads-agency-dubai", n: "Google Ads agency in Dubai", l: "Search ads tracked to calls and bookings." },
      { href: "/seo-agency-dubai", n: "SEO and Google Maps in Dubai", l: "Rank for treatments and areas." },
      { href: "/whatsapp-marketing-uae", n: "WhatsApp marketing in the UAE", l: "Bookings and reminders on WhatsApp." },
      ...COMMON_LINKS,
    ],
  },

  "beauty-salons-dubai": {
    path: "/industries/beauty-salons-dubai",
    title: "Salon & Spa Marketing in Dubai: Instagram & Maps Bookings",
    description:
      "Marketing for Dubai beauty salons, spas, barbers and nail studios: Instagram and TikTok, Google Maps, Meta ads and WhatsApp bookings in English and Arabic.",
    eyebrow: "Salon marketing · Dubai",
    lede: "Marketing for Dubai beauty salons, spas, barbers and nail studios: a fuller booking calendar from Instagram, TikTok, Google Maps and WhatsApp.",
    svcName: "Beauty salon and spa marketing in Dubai",
    svcType: "Beauty and wellness marketing",
    h: {
      h1: ["Salon and spa marketing", { t: "in Dubai.", accent: true }],
      intro: ["A full calendar,", "every week."],
      get: ["What we do for", { t: "Dubai salons.", accent: true }],
      steps: ["How we start", { t: "with your salon.", accent: true }],
      pricing: ["How much does salon", "marketing cost in Dubai?"],
      faq: ["Salon marketing in Dubai,", { t: "answered.", accent: true }],
      closer: ["Let's fill your", { t: "booking calendar.", accent: true }],
    },
    intro: [
      "In Dubai, people pick a salon by its Instagram, its Google rating and how easy it is to book. A beautiful feed, real reviews and a booking link or WhatsApp reply within minutes make the difference between a booked slot and an empty chair.",
      "We help salons, spas, barbers, nail and lash studios turn their work into content people save and share, show up on Google Maps for nearby searches, run ads to fill quiet days, and make booking easy, whether you use WhatsApp or a booking app like Fresha.",
      REMOTE,
    ],
    get: [
      { n: "Instagram and TikTok content", l: "Reels of transformations, techniques and your team, planned weekly and edited for each platform." },
      { n: "Google Maps and reviews", l: "A complete Google Business Profile with services, photos and booking link, and a routine for client reviews." },
      { n: "Ads to fill quiet days", l: "Meta and TikTok ads aimed at people near your salon, with offers for slower days and new services." },
      { n: "Easy booking", l: "WhatsApp quick replies and booking flows, or your booking app linked from every profile and ad." },
      { n: "Rebooking and loyalty", l: "Reminders and offers on WhatsApp for clients who are due for their next appointment." },
      { n: "Monthly report", l: "Bookings, new clients, messages, reviews and what we will try next month." },
    ],
    bizIntro:
      "We work with hair and beauty salons, spas and massage centres, barbershops, nail, lash and brow studios, and aesthetic and wellness studios across Dubai.",
    pricing:
      "Salon marketing in Dubai depends on how many locations and services you promote, how much content you need, who films it and whether ads are included. Our published prices are in US dollars: ads management is $400 per month (about AED 1,470) plus your ad budget, social media management is $300 per month (about AED 1,100) and websites start at $300 (about AED 1,100). On a free call we look at your salon and send a clear monthly quote.",
    faq: [
      { q: "What is the best way to get more salon bookings in Dubai?", a: "A strong Instagram with real transformations, a complete Google Maps listing with recent reviews, and booking that takes one tap. Ads then fill the gaps on quieter days." },
      { q: "Do you work with booking apps like Fresha?", a: "Yes. We link your booking app from your profiles, website and ads, and track which posts and ads bring bookings where the app allows it." },
      { q: "Who creates the content?", a: "We plan the ideas and scripts. Your team can film during appointments with the client's permission, or we arrange a videographer in Dubai, and we edit everything." },
      { q: "Can you bring back clients who have not visited in a while?", a: "Yes. With your client list and their consent, we set up WhatsApp reminders and offers for clients who are due for their next visit." },
      OWN,
      { q: "Can you market a new salon before it opens?", a: "Yes. We build the Instagram, Google Business Profile and a launch campaign before opening, so you start with bookings on day one." },
    ],
    links: [
      { href: "/social-media-marketing-dubai", n: "Social media marketing in Dubai", l: "Instagram and TikTok content and ads." },
      { href: "/tiktok-snapchat-ads-uae", n: "TikTok and Snapchat ads in the UAE", l: "Short video ads for younger audiences." },
      { href: "/whatsapp-marketing-uae", n: "WhatsApp marketing in the UAE", l: "Bookings and reminders on WhatsApp." },
      ...COMMON_LINKS,
    ],
  },

  "home-services-dubai": {
    path: "/industries/home-services-dubai",
    title: "Home Services Marketing in Dubai: Cleaning & Repair Leads",
    description:
      "Marketing for Dubai cleaning, AC, pest control, moving and fit-out companies: Google Ads, Google Maps, SEO and WhatsApp leads in English and Arabic.",
    eyebrow: "Home services marketing · Dubai",
    lede: "Marketing for Dubai home service companies: cleaning, maintenance, AC repair, pest control, moving and fit-out, with more calls and WhatsApp enquiries from people who need the job done now.",
    svcName: "Home services marketing in Dubai",
    svcType: "Home services lead generation",
    h: {
      h1: ["Home services marketing", { t: "in Dubai.", accent: true }],
      intro: ["More jobs booked,", "less chasing."],
      get: ["What we do for", { t: "home service companies.", accent: true }],
      steps: ["How we start", { t: "with your company.", accent: true }],
      pricing: ["How much does home services", "marketing cost in Dubai?"],
      faq: ["Home services marketing in Dubai,", { t: "answered.", accent: true }],
      closer: ["Let's keep your", { t: "teams busy.", accent: true }],
    },
    intro: [
      "When an AC stops working in July or a flat needs deep cleaning before handover, people in Dubai search on Google, check Maps ratings and message the first company that looks reliable. The company that shows up first, has good reviews and replies on WhatsApp within minutes gets the job.",
      "We build lead systems for home service companies: Google Ads for urgent searches, Google Maps and SEO for each area you cover, landing pages with clear services and a quote form, and WhatsApp replies that collect the address, the job and the preferred time, so your team can quote fast.",
      REMOTE,
    ],
    get: [
      { n: "Google Ads for urgent jobs", l: "Search campaigns for the jobs you want, by area, in English and Arabic, with call and WhatsApp tracking." },
      { n: "Google Maps by area", l: "Google Business Profile with service areas, services, photos and a steady flow of customer reviews." },
      { n: "SEO for services and areas", l: "Pages for each service and the communities you cover, from Dubai Marina to Mirdif." },
      { n: "Landing pages that quote", l: "Fast pages with clear services, trust signals and a quote form or WhatsApp button." },
      { n: "WhatsApp lead handling", l: "Instant replies that collect the job details and preferred time, then hand over to your team." },
      { n: "Cost per job reporting", l: "Calls, chats, quotes and booked jobs by service and area, so you know where each dirham works." },
    ],
    bizIntro:
      "We work with cleaning and deep cleaning companies, maintenance and handyman services, AC repair, plumbing and electrical, pest control, movers, landscaping and pool services, and interior fit-out companies.",
    pricing:
      "Home services marketing in Dubai depends on how many services and areas you cover, the channels you need and your ad budget. Our published prices are in US dollars: ads management is $400 per month (about AED 1,470) plus your ad budget, social media management is $300 per month (about AED 1,100) and websites start at $300 (about AED 1,100). On a free call we look at your services and send a clear quote.",
    faq: [
      { q: "What is the fastest way to get home service leads in Dubai?", a: "Google Ads for urgent searches like AC repair or deep cleaning usually bring calls within days. Google Maps and SEO take longer but lower your cost per job over time." },
      { q: "Can you target specific areas of Dubai?", a: "Yes. Ads and pages can focus on the communities you serve, so you do not pay for leads from areas your teams do not cover." },
      { q: "How do you stop fake or low quality leads?", a: "We block irrelevant searches, ask for the job details on the form or WhatsApp before your team calls, and track which campaigns bring booked jobs, not just enquiries." },
      { q: "Do you also handle the WhatsApp replies?", a: "We set up automatic replies that collect the details and route the lead to your team. Your team quotes and books the job." },
      OWN,
      { q: "Do you work with small companies?", a: "Yes. Many home service companies in Dubai are small teams. We start with the channel that brings jobs fastest and grow from there." },
    ],
    links: [
      { href: "/google-ads-agency-dubai", n: "Google Ads agency in Dubai", l: "Search ads tracked to calls and jobs." },
      { href: "/seo-agency-dubai", n: "SEO and Google Maps in Dubai", l: "Rank for services and areas." },
      { href: "/website-design-dubai", n: "Website design in Dubai", l: "Fast pages that turn visits into quotes." },
      ...COMMON_LINKS,
    ],
  },
};
