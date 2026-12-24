import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes } from "@/lib/prices";

/* Doha and Qatar service pages (2026-12-24). Same template as Dubai (components/site/dubai-service.tsx).
   Rules: MK7 has no office in Qatar (say so), no client names or numbers, published USD prices from lib/prices.ts only.
   Facts used: ~3 million people, most in and around Doha; Friday-Saturday weekend; Qatar is UTC+3 all year, Beirut is
   UTC+2 in winter and UTC+3 in summer; prices in QAR and no VAT; Personal Data Privacy Protection Law No. 13 of 2016;
   Qatar National Day 18 December. Payment gateways are not named on purpose (check per business). */

export const QATAR_PAGES = [
  { href: "/marketing-agency/qatar", name: "Marketing agency in Doha and Qatar" },
  { href: "/meta-ads-agency-qatar", name: "Meta ads agency for Qatar brands" },
  { href: "/website-design-qatar", name: "Website design in Doha and Qatar" },
  { href: "/seo-agency-qatar", name: "SEO agency in Doha and Qatar" },
  { href: "/social-media-marketing-qatar", name: "Social media marketing in Qatar" },
  { href: "/google-ads-agency-qatar", name: "Google Ads agency in Qatar" },
  { href: "/ecommerce-website-qatar", name: "Ecommerce and Shopify stores in Qatar" },
  { href: "/whatsapp-marketing-qatar", name: "WhatsApp marketing in Qatar" },
];

export const QATAR_BUSINESSES = [
  "Restaurants, cafes and delivery kitchens",
  "Clinics, dentists and aesthetic centres",
  "Salons, spas and barbershops",
  "Fashion, abaya, perfume and jewellery brands",
  "Online stores and home businesses",
  "Real estate agencies and developers",
  "Contractors, maintenance and cleaning",
  "Schools, nurseries and training centres",
  "Car rental, garages and detailing",
  "Consultants, law firms and B2B services",
];

export const QATAR_AREA: ServiceArea = {
  city: "Doha",
  country: "Qatar",
  hub: { href: "/marketing-agency/qatar", name: "Marketing agency for Doha and Qatar" },
  pages: QATAR_PAGES,
  businesses: QATAR_BUSINESSES,
  inPlace: "in Qatar",
};

const REMOTE =
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Qatar and we do not pretend to. We work remotely with businesses in Doha, Lusail, Al Rayyan and Al Wakrah, inside accounts you own, on video calls and on WhatsApp. Doha is on the same clock as Beirut in summer and one hour ahead in winter, so our working days overlap almost completely, and our team writes in English and Arabic.";

const OWN = {
  q: "Can an agency in Lebanon work for a business in Qatar?",
  a: "Yes. Websites, SEO, ads and social media are all run online, so the team does not need to sit in Doha. Everything is set up in accounts you own, we meet on video calls and talk on WhatsApp, and Doha is at most one hour ahead of Beirut. We plan around your Friday and Saturday weekend.",
};

const COMMON_LINKS = [
  { href: "/marketing-agency/qatar", n: "Marketing agency for Doha and Qatar", l: "Everything MK7 does for businesses in Qatar." },
  { href: "/meta-ads-agency-qatar", n: "Meta ads agency for Qatar brands", l: "Facebook and Instagram ads sized for a small, high-income market." },  { href: "/blog/hiring-a-marketing-agency-qatar", n: "How to choose a marketing agency for a Qatar business", l: "Questions to ask, small-market budgets and red flags." },
];

export const QATAR: Record<string, DubaiPage> = {
  "website-design-qatar": {
    path: "/website-design-qatar",
    title: "Website Design in Doha, Qatar: English & Arabic Sites",
    description:
      "Website design for Doha and Qatar businesses: fast English and Arabic sites with WhatsApp, Google Maps, bookings and tracking, built remotely by MK7 Media.",
    eyebrow: "Website design · Doha and Qatar",
    lede: "Websites for businesses in Doha and across Qatar that load fast on a phone, read naturally in English and Arabic, and turn visitors into WhatsApp chats, calls and bookings.",
    svcName: "Website design in Qatar",
    svcType: "Website design and development",
    h: {
      h1: ["Website design", { t: "for Qatar businesses.", accent: true }],
      intro: ["In a small market,", "your website is your reputation."],
      get: ["What your Qatar", { t: "website includes.", accent: true }],
      steps: ["How we build", { t: "your site.", accent: true }],
      pricing: ["How much does a website", "cost in Qatar?"],
      faq: ["Website design in Qatar,", { t: "answered.", accent: true }],
      closer: ["Let's build a site that", { t: "Doha trusts.", accent: true }],
    },
    intro: [
      "Qatar has about three million people, most of them in and around Doha, and word travels fast. Before someone books a table in Lusail, a clinic appointment in Al Sadd or a quote for villa maintenance in Al Rayyan, they look you up on Google or Instagram and open your website on their phone. A slow page, a site in only one language or a hidden WhatsApp number is enough to send them to the next name on the list.",
      "We build websites that do the opposite. Each one is planned around the action that matters for your business: a booking, a quote request, a WhatsApp chat, a call or an order. Pages are written for the people who actually buy from you in Qatar, who may be Qatari, Arab residents, or expatriates from South Asia, the Philippines, Europe and elsewhere, so we decide with you which pages need Arabic, which need English and which need both.",
      REMOTE,
    ],
    get: [
      { n: "English and Arabic, planned together", l: "Both languages designed from day one, with proper right to left layout for Arabic, so neither version feels like an afterthought." },
      { n: "Fast on a phone", l: "Most visitors in Qatar arrive on mobile. Pages are light, images are compressed and the main button stays within thumb reach." },
      { n: "WhatsApp, calls and bookings", l: "WhatsApp buttons with a ready message, click to call, booking and quote forms, and Google Maps directions to your branch." },
      { n: "Found on Google and AI search", l: "Clean headings, titles, descriptions, schema markup and a sitemap, connected to Google Search Console, so Google, Bing and AI assistants understand every page." },
      { n: "Tracking you can read", l: "Google Analytics, the Meta pixel and conversion events, so you can see which pages and ads bring chats, calls and bookings." },
      { n: "Owned by you", l: "The domain, hosting and content are in your name. You get every login and a short guide for simple updates." },
    ],
    bizIntro:
      "We design websites for all kinds of businesses in Qatar, from a single salon or cafe to companies with several branches across Doha. One example is mkatelier.club, our own brand.",
    pricing:
      "Our website packages are the same in every country we work in, priced in US dollars, and depend on how many products you sell. Qatar has no VAT, so the price you see is the price for our work. Pick the package that matches your catalog, or message us and we will tell you which fits.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Qatar and I'd like a website. Can you tell me which package fits?",
    faq: [
      { q: "How long does a website take for a business in Qatar?", a: "A business website with a handful of pages usually takes two to four weeks once we have your content and photos. Sites with bookings, two full languages or many service pages take longer. You get a written timeline before we start." },
      { q: "Do you build Arabic websites for Qatar?", a: "Yes. We write and build in English and Arabic, with right to left layout for the Arabic pages. For many Doha businesses we build both; for some, one language is enough, and we tell you honestly which." },
      { q: "Should my website be on a .qa domain or a .com?", a: "Either can work. A .qa domain signals a local business; a .com is easier if you also sell outside Qatar. What matters more for Google is fast pages, clear content and a verified Google Business Profile. We help you register whichever you choose in your own name." },
      { q: "Can customers message me on WhatsApp from the site?", a: "Yes. We add WhatsApp buttons with a pre-written message, click to call and instant forms, and track which pages bring the most chats." },
      OWN,
      { q: "Who owns the website when it is finished?", a: "You do. The domain, hosting and content are registered to you and you receive all logins. If you want, we keep handling updates and hosting." },
    ],
    links: [
      { href: "/ecommerce-website-qatar", n: "Ecommerce and Shopify stores in Qatar", l: "Online stores with card payments, Apple Pay and cash on delivery." },
      { href: "/seo-agency-qatar", n: "SEO agency in Doha and Qatar", l: "Get the new site found on Google, Maps and AI search." },
      ...COMMON_LINKS,
      { href: "/services/websites", n: "Website services", l: "How MK7 plans, designs and builds websites." },
    ],
  },

  "seo-agency-qatar": {
    path: "/seo-agency-qatar",
    title: "SEO Agency in Doha, Qatar: Google, Maps & AI Search",
    description:
      "SEO for Doha and Qatar businesses: Google Maps and Business Profile, English and Arabic pages, technical fixes and AI search visibility, by MK7 Media.",
    eyebrow: "SEO · Doha and Qatar",
    lede: "SEO for businesses in Doha and across Qatar: show up on Google, in Google Maps and in AI answers when people search for what you sell, in English and in Arabic.",
    svcName: "SEO in Qatar",
    svcType: "Search engine optimisation",
    h: {
      h1: ["SEO agency", { t: "for Doha and Qatar.", accent: true }],
      intro: ["Fewer searches,", "so every position counts."],
      get: ["What SEO in Qatar", { t: "includes.", accent: true }],
      steps: ["How we work", { t: "on your SEO.", accent: true }],
      pricing: ["How much does SEO", "cost in Qatar?"],
      faq: ["SEO in Qatar,", { t: "answered.", accent: true }],
      closer: ["Let's get you found", { t: "across Qatar.", accent: true }],
    },
    intro: [
      "Search volume in Qatar is small next to bigger markets, which changes how SEO works here. There are fewer searches for each service, so the businesses in the top three results and the Google Maps pack take most of the calls. Many searches are local and specific: a dentist in Al Sadd, a car service in Industrial Area, a cafe in The Pearl, a nursery in Al Waab. Others are typed in Arabic, and a growing share are questions asked to ChatGPT, Gemini or Google's AI answers.",
      "We focus on the work that moves those results. That means a complete, active Google Business Profile for each branch, service pages written for real Qatar searches in English and Arabic, technical fixes so Google can crawl the site properly, and clear facts that AI assistants can quote. We report on calls, chats and bookings from search, not on a list of keywords.",
      REMOTE,
    ],
    get: [
      { n: "Google Business Profile and Maps", l: "Categories, services, photos, posts and review replies for every branch, so you appear in the Maps pack for searches near your customers." },
      { n: "Pages for Qatar searches", l: "Service and area pages built around what people in Doha actually type, in English and in Arabic, without stuffing keywords." },
      { n: "Technical SEO", l: "Speed, mobile layout, indexing, sitemaps, redirects and schema markup checked and fixed, with Search Console set up in your name." },
      { n: "AI search visibility", l: "Plain facts, FAQs and structured data so ChatGPT, Gemini, Copilot and Google's AI answers can describe and recommend your business correctly." },
      { n: "Content that earns trust", l: "Guides and answers to the questions your customers ask before they buy, linked to the right service pages." },
      { n: "Monthly reporting", l: "Rankings, Maps views, calls, WhatsApp clicks and form leads from search, explained in plain words." },
    ],
    bizIntro:
      "SEO works best for businesses that people search for by name of service or area: clinics, restaurants, contractors, schools, salons, real estate and online stores across Doha, Lusail, Al Rayyan and Al Wakrah.",
    pricing:
      "Our SEO pricing is published and the same in every country: a one-time setup, then a monthly fee, in US dollars. Results build over months, not days, so we explain what to expect before you start.",
    plans: seoPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Qatar and I'd like help with SEO.",
    faq: [
      { q: "How long does SEO take to work in Qatar?", a: "Google Business Profile and technical fixes can show changes within weeks. Ranking service pages for competitive searches usually takes three to six months. Because Qatar has fewer competing pages than bigger markets, steady work often moves faster here, but we never promise a position." },
      { q: "Do I need Arabic pages for SEO in Qatar?", a: "If your customers search in Arabic, yes. Arabic searches often have less competition than English ones. We check which of your services people search for in each language before writing pages." },
      { q: "How do I rank in Google Maps in Doha?", a: "A verified Business Profile in the right category, your exact address or service area, real photos, regular posts, steady genuine reviews with replies, and a website that matches the profile. We set these up and keep them active." },
      { q: "Can you help my business appear in ChatGPT answers?", a: "We can make it much more likely. AI assistants rely on clear facts from your site, your Business Profile, directories and reviews. We publish those facts in a form they can read and keep them consistent everywhere." },
      OWN,
      { q: "Will you guarantee first place on Google?", a: "No. Nobody controls Google's results, and agencies that guarantee positions are a warning sign. We promise the work, the reporting and honest advice." },
    ],
    links: [
      { href: "/website-design-qatar", n: "Website design in Doha and Qatar", l: "A fast bilingual site gives SEO something to work with." },
      { href: "/google-ads-agency-qatar", n: "Google Ads agency in Qatar", l: "Paid search while organic rankings grow." },
      ...COMMON_LINKS,
      { href: "/services/seo", n: "SEO services", l: "How MK7 approaches Google, Maps and AI search." },
    ],
  },

  "social-media-marketing-qatar": {
    path: "/social-media-marketing-qatar",
    title: "Social Media Marketing in Qatar: Instagram, TikTok, Snap",
    description:
      "Social media management for Doha and Qatar brands: Instagram, TikTok and Snapchat content in English and Arabic, planned around Qatar's calendar, by MK7 Media.",
    eyebrow: "Social media · Doha and Qatar",
    lede: "Content and community management for brands in Qatar on Instagram, TikTok and Snapchat, in English and Arabic, planned around Ramadan, National Day and the Doha season.",
    svcName: "Social media marketing in Qatar",
    svcType: "Social media management",
    h: {
      h1: ["Social media marketing", { t: "for Qatar brands.", accent: true }],
      intro: ["Doha checks your Instagram", "before it checks your website."],
      get: ["What social media", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your accounts.", accent: true }],
      pricing: ["How much does social media", "management cost in Qatar?"],
      faq: ["Social media in Qatar,", { t: "answered.", accent: true }],
      closer: ["Let's make your feed", { t: "worth following.", accent: true }],
    },
    intro: [
      "For many businesses in Qatar, Instagram is the shop window. People discover a restaurant, a salon or an abaya brand on Instagram, TikTok or Snapchat, look through the last few posts to judge quality, then send a message. In a market this small, a tired or inconsistent feed costs you customers you will never hear from.",
      "We plan and produce content that looks premium and sounds local: short videos, photos and stories in English, Arabic or both, depending on who buys from you. The calendar follows Qatar, not a generic template: Ramadan and Eid, Qatar National Day on 18 December, the cooler months when Doha goes out more, and the quieter summer when many residents travel. We also reply to comments and messages so enquiries do not go cold.",
      REMOTE,
    ],
    get: [
      { n: "A monthly content plan", l: "Posts, Reels and stories planned a month ahead around your offers and Qatar's calendar, approved by you before anything goes live." },
      { n: "English and Arabic captions", l: "Written by people who speak both, in the tone your customers expect, not run through a translator." },
      { n: "Instagram, TikTok and Snapchat", l: "Each platform gets the format it rewards, instead of the same post copied everywhere." },
      { n: "Community management", l: "Comments and DMs answered quickly, with serious enquiries passed to your team on WhatsApp." },
      { n: "Paid boosts that make sense", l: "When a post deserves reach, we run it as a proper ad to the right audience in Qatar, not a random boost." },
      { n: "Monthly report", l: "Reach, followers, messages and the posts that brought enquiries, with what we will change next month." },
    ],
    bizIntro:
      "Social media matters most for businesses people choose by look and reputation: restaurants and cafes, salons and clinics, fashion, perfume and jewellery brands, events and real estate.",
    pricing:
      "Our social media management price is published and the same in every country, in US dollars per month. Video content packages are separate. Ad budgets for boosting posts are paid directly to the platforms.",
    plans: socialPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Qatar and I'd like help with social media management.",
    faq: [
      { q: "Which social media platforms matter most in Qatar?", a: "Instagram is the main one for most consumer businesses, with TikTok growing fast and Snapchat strong among younger Qatari and Gulf audiences. LinkedIn matters for B2B. We recommend the two or three that fit your customers rather than all of them." },
      { q: "Do you film content in Doha?", a: "Our team is in Beirut, so we usually work with footage you or a local photographer shoot, guided by a shot list we prepare. We edit, write and schedule everything. For bigger shoots we can brief a Doha-based crew." },
      { q: "Should we post in Arabic or English?", a: "It depends on your customers. Many Doha brands post in both, or lead in English with Arabic for key posts. We look at who follows and buys from you and test what brings more messages." },
      { q: "Can you handle our DMs and comments?", a: "Yes. We answer common questions, keep the tone consistent and hand real buying conversations to your team, usually on WhatsApp, so none are missed." },
      OWN,
      { q: "How soon will we see results from social media?", a: "Consistency shows within the first two months: better-looking feed, more saves and messages. Growth in followers and sales takes longer and usually needs some paid reach in a market Qatar's size." },
    ],
    links: [
      { href: "/meta-ads-agency-qatar", n: "Meta ads agency for Qatar brands", l: "Turn your best content into ads that bring sales." },
      { href: "/whatsapp-marketing-qatar", n: "WhatsApp marketing in Qatar", l: "Answer the messages your content brings in, fast." },
      { href: "/marketing-agency/qatar", n: "Marketing agency for Doha and Qatar", l: "Everything MK7 does for businesses in Qatar." },
      { href: "/services/content-social", n: "Content and social services", l: "How MK7 plans and produces social content." },
    ],
  },

  "google-ads-agency-qatar": {
    path: "/google-ads-agency-qatar",
    title: "Google Ads Agency in Qatar: PPC Management for Doha",
    description:
      "Google Ads management for Doha and Qatar businesses: Search, Maps, YouTube and Performance Max campaigns tracked to calls, WhatsApp chats and sales, by MK7 Media.",
    eyebrow: "Google Ads · Doha and Qatar",
    lede: "Google Ads for businesses in Qatar that want calls, chats and sales from people already searching, with every campaign tracked so you know what each riyal brings back.",
    svcName: "Google Ads management in Qatar",
    svcType: "Pay per click advertising",
    h: {
      h1: ["Google Ads agency", { t: "for Qatar.", accent: true }],
      intro: ["Reach people the moment", "they search for you."],
      get: ["What Google Ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your campaigns.", accent: true }],
      pricing: ["How much do Google Ads", "cost in Qatar?"],
      faq: ["Google Ads in Qatar,", { t: "answered.", accent: true }],
      closer: ["Let's turn searches", { t: "into customers.", accent: true }],
    },
    intro: [
      "Google Ads put you at the top of the results when someone in Qatar searches for exactly what you sell: an emergency AC repair in Al Wakrah, a pediatric clinic in Doha, a corporate gift supplier, a driving school. In a small market the number of those searches is limited, so the job is to win the valuable ones and avoid paying for clicks from people who will never buy, such as job seekers or searches from outside Qatar.",
      "We build campaigns around tight keyword lists in English and Arabic, location targeting set to the areas you serve, call and WhatsApp extensions, and landing pages that match each ad. Every campaign is tracked to real outcomes: calls, WhatsApp chats, forms and online orders. Budgets are reviewed weekly and moved toward what brings customers.",
      REMOTE,
    ],
    get: [
      { n: "Search campaigns", l: "Ads on the searches that signal buying intent, with negative keywords that block job seekers, students and irrelevant traffic." },
      { n: "Google Maps and local", l: "Location assets and call ads that bring people to your branch or phone from Maps and nearby searches." },
      { n: "Performance Max and Shopping", l: "For online stores, product feeds and Performance Max campaigns tuned to orders, not just clicks." },
      { n: "YouTube", l: "Video ads for launches and brand awareness, targeted to viewers in Qatar." },
      { n: "Conversion tracking", l: "Calls, WhatsApp clicks, forms and purchases tracked in Google Ads and Analytics, so bidding learns from real customers." },
      { n: "Weekly checks", l: "Search terms, budgets and bids reviewed every week, with a plain monthly report on cost per lead and cost per sale." },
    ],
    bizIntro:
      "Google Ads works best for services people search for when they need them: clinics, home maintenance, legal and B2B services, schools, car services, real estate and online stores.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. Your ad budget is separate and paid directly to Google. With a small market, we set the starting budget from the real search volume in Qatar, not a round number.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Google" }),
    waText: "Hi MK7, I'm in Qatar and I'd like help with Google Ads.",
    faq: [
      { q: "How much should I spend on Google Ads in Qatar?", a: "It depends on how many people search for your service each month and how much a customer is worth to you. We check the real search volume in Qatar first, then suggest a starting budget that can collect enough data within a few weeks, and raise it only while cost per customer holds." },
      { q: "Should Google Ads in Qatar be in Arabic or English?", a: "Usually both. Many searches in Qatar are in English because of the large expatriate population, while Arabic searches often cost less per click. We run separate ad groups for each language so you can see which brings better customers." },
      { q: "Can Google Ads send customers to WhatsApp?", a: "Yes. Ads can lead to a landing page with a WhatsApp button, and we track those clicks as conversions so Google learns which searches bring chats." },
      { q: "Is Google Ads or Meta ads better for a Qatar business?", a: "Google captures people already searching; Meta creates demand from people who are not searching yet. Services people search for urgently suit Google; visual products and offers often suit Meta. Many businesses use both, and we can tell you where to start." },
      OWN,
      { q: "Do I own the Google Ads account?", a: "Yes. The account is created in your name or we work in your existing one. You keep full access and all the data if you ever stop working with us." },
    ],
    links: [
      { href: "/meta-ads-agency-qatar", n: "Meta ads agency for Qatar brands", l: "Facebook and Instagram ads alongside search." },
      { href: "/seo-agency-qatar", n: "SEO agency in Doha and Qatar", l: "Organic rankings that keep working without a daily budget." },
      { href: "/marketing-agency/qatar", n: "Marketing agency for Doha and Qatar", l: "Everything MK7 does for businesses in Qatar." },
      { href: "/services/google-ads", n: "Google Ads services", l: "How MK7 plans and manages Google campaigns." },
    ],
  },

  "ecommerce-website-qatar": {
    path: "/ecommerce-website-qatar",
    title: "Ecommerce Website & Shopify Store Development in Qatar",
    description:
      "Online stores for Qatar brands: Shopify and ecommerce sites in English and Arabic with card payments, Apple Pay, cash on delivery and WhatsApp orders, by MK7 Media.",
    eyebrow: "Ecommerce · Doha and Qatar",
    lede: "Online stores for brands in Qatar, built on Shopify or a custom site, in English and Arabic, with the payment and delivery options Qatar shoppers expect and WhatsApp for the questions they ask first.",
    svcName: "Ecommerce website development in Qatar",
    svcType: "Ecommerce website and Shopify development",
    h: {
      h1: ["Ecommerce stores", { t: "for Qatar brands.", accent: true }],
      intro: ["Shoppers in Qatar", "buy on their phones."],
      get: ["What your online", { t: "store includes.", accent: true }],
      steps: ["How we build", { t: "your store.", accent: true }],
      pricing: ["How much does an online", "store cost in Qatar?"],
      faq: ["Online stores in Qatar,", { t: "answered.", accent: true }],
      closer: ["Let's open your store", { t: "to all of Qatar.", accent: true }],
    },
    intro: [
      "Qatar shoppers have high spending power and high expectations. They are used to ordering through apps like Talabat and Snoonu, so they expect a store that loads instantly, shows clear prices in riyals, offers card and Apple Pay checkout or cash on delivery, and confirms delivery times. Many will still send a WhatsApp message to ask about sizes, stock or delivery before they pay.",
      "We build stores that handle all of that. Most brands are best served by Shopify, which is reliable and easy for your team to run; some need a custom site. Payment is the part to plan early: Shopify's own payment service is not offered to businesses registered in Qatar, so stores connect a payment gateway that works for Qatar businesses, and we check which options your business qualifies for before building checkout. Prices are in QAR, and because Qatar has no VAT, checkout stays simple.",
      REMOTE,
    ],
    get: [
      { n: "Shopify or custom build", l: "Usually Shopify for ease and reliability; a custom build when your products or workflow need it. Either way the store is yours." },
      { n: "Payments that work in Qatar", l: "Card payments through a gateway available to Qatar businesses, Apple Pay where the gateway supports it, and cash on delivery if you offer it." },
      { n: "English and Arabic store", l: "Product pages, checkout and emails in both languages, with right to left layout done properly." },
      { n: "Delivery and WhatsApp", l: "Delivery zones and fees across Doha and the rest of Qatar, and a WhatsApp button on product pages for pre-sale questions." },
      { n: "Tracking for ads", l: "Meta pixel and Conversions API, Google Analytics and Google Ads conversions, so your ads learn from real orders." },
      { n: "Training and handover", l: "Your team learns to add products, manage orders and run discounts, with all logins in your name." },
    ],
    bizIntro:
      "We build stores for fashion and abaya labels, perfume and oud, jewellery, beauty, home decor, gifts and home businesses moving from Instagram orders to a real store. One example is mkatelier.club, our own brand.",
    pricing:
      "Our store packages are the same in every country, priced in US dollars, and depend on how many products you sell. Shopify's monthly plan and your payment gateway's fees are paid by you directly. Pick the package that fits your catalog or message us and we will advise.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Qatar and I'd like an online store. Can you tell me which package fits?",
    faq: [
      { q: "Can I use Shopify in Qatar?", a: "Yes. Shopify works for Qatar stores; the difference is payments. Shopify Payments is not offered to businesses in Qatar, so you connect a supported third-party payment gateway. We check which gateways your business can use and set it up before launch." },
      { q: "Can my online store offer cash on delivery in Qatar?", a: "Yes. Cash on delivery is still common in Qatar, especially for first orders. We can offer it alongside card payments and help you reduce failed deliveries with order confirmation on WhatsApp." },
      { q: "Do I need a commercial registration to sell online in Qatar?", a: "Selling as a business in Qatar normally needs the right licence, and payment gateways ask for your business documents before they approve you. Rules change, so check your situation with the Ministry of Commerce and Industry. We handle the store; your licensing stays with you." },
      { q: "How long does it take to build an online store?", a: "A Shopify store with a modest catalog usually takes three to five weeks once products, photos and payment approval are ready. Payment gateway approval can take longer than the build, so we start that first." },
      OWN,
      { q: "Can you run ads for the store after launch?", a: "Yes. We run Meta, Google, TikTok and Snapchat ads for Qatar stores, tracked to real orders, including orders confirmed on WhatsApp." },
    ],
    links: [
      { href: "/website-design-qatar", n: "Website design in Doha and Qatar", l: "Business websites without a store." },
      { href: "/blog/sell-online-in-qatar", n: "How to start selling online in Qatar", l: "Store, payments, delivery, WhatsApp and first ads." },
      { href: "/whatsapp-marketing-qatar", n: "WhatsApp marketing in Qatar", l: "Confirm orders and answer shoppers on WhatsApp." },
      ...COMMON_LINKS,
      { href: "/services/shopify-development", n: "Shopify development", l: "How MK7 builds and launches Shopify stores." },
    ],
  },

  "whatsapp-marketing-qatar": {
    path: "/whatsapp-marketing-qatar",
    title: "WhatsApp Marketing in Qatar: Business API & Chatbots",
    description:
      "WhatsApp marketing for Qatar businesses: WhatsApp Business Platform, click-to-WhatsApp ads, Arabic and English chatbots and sales tracking, by MK7 Media.",
    eyebrow: "WhatsApp marketing · Doha and Qatar",
    lede: "WhatsApp is where most customers in Qatar ask, book and buy. We set up the official WhatsApp Business Platform, ads that open a chat, bilingual chatbots and tracking that shows which ads brought each sale.",
    svcName: "WhatsApp marketing in Qatar",
    svcType: "WhatsApp marketing and automation",
    h: {
      h1: ["WhatsApp marketing", { t: "for Qatar businesses.", accent: true }],
      intro: ["Your customers already", "message you on WhatsApp."],
      get: ["What WhatsApp", { t: "marketing includes.", accent: true }],
      steps: ["How we set up", { t: "your WhatsApp.", accent: true }],
      pricing: ["How much does WhatsApp", "marketing cost in Qatar?"],
      faq: ["WhatsApp marketing in Qatar,", { t: "answered.", accent: true }],
      closer: ["Let's make every chat", { t: "count.", accent: true }],
    },
    intro: [
      "In Qatar, WhatsApp is often the first and last step of a sale. Someone sees an ad or a post, taps to message, asks about price, delivery or availability, and decides in the chat. When replies are slow or messages get lost between staff phones, those customers buy elsewhere. When the chat is fast and organised, a small market gives you more repeat customers and referrals.",
      "We set up WhatsApp properly: the official WhatsApp Business Platform with a verified business profile, shared inbox for your team, quick replies and a chatbot in Arabic and English that answers common questions and hands real buyers to a person. Click-to-WhatsApp ads on Instagram and Facebook bring new chats, and our Meta approved app reports the chats that become sales back to Meta, so your ads learn which people actually buy. Marketing messages go only to people who have opted in, in line with WhatsApp's rules and Qatar's data protection law.",
      REMOTE,
    ],
    get: [
      { n: "WhatsApp Business Platform", l: "Official API setup with your business verified, display name approved and your number connected, in your own Meta account." },
      { n: "Shared team inbox", l: "Several staff can answer from one number, with chats assigned, labelled and never lost on a personal phone." },
      { n: "Arabic and English chatbot", l: "Answers prices, opening hours, locations and delivery questions instantly, then hands serious enquiries to your team." },
      { n: "Click-to-WhatsApp ads", l: "Instagram and Facebook ads that open a chat with a ready message, targeted to the people in Qatar most likely to buy." },
      { n: "Sales tracked from the chat", l: "Our Meta approved app sends confirmed WhatsApp sales back to Meta, so you see cost per sale, not just cost per message." },
      { n: "Opt-in broadcasts", l: "Offers and reminders sent with approved templates only to customers who agreed to receive them." },
    ],
    bizIntro:
      "WhatsApp marketing works for any business that sells or books through chat: restaurants and delivery kitchens, clinics and salons, online stores, real estate, car services and training centres.",
    pricing:
      "Setup and management are quoted after a short call, because the work depends on your number of staff, chat volume and whether you need a chatbot. Meta charges WhatsApp conversation fees separately, paid directly to Meta. Ads management for click-to-WhatsApp campaigns uses our published monthly fee.",
    faq: [
      { q: "What is the difference between the WhatsApp Business app and the WhatsApp Business Platform?", a: "The free app runs on one phone and suits a very small team. The Business Platform (the API) lets several people answer from one number, connects chatbots and CRMs, and sends approved template messages at scale. Growing businesses in Qatar usually need the Platform." },
      { q: "Can a chatbot reply in Arabic?", a: "Yes. We build chatbots that answer in Arabic and English, and recognise which language the customer writes in. Anything the bot cannot answer goes straight to your team." },
      { q: "Can I send WhatsApp offers to all my customers in Qatar?", a: "Only to customers who agreed to receive them. WhatsApp requires opt-in for marketing messages, and Qatar's Personal Data Privacy Protection Law expects clear consent. Sending without it risks your number being restricted. We set up opt-in collection the right way." },
      { q: "How do I know which ad brought a WhatsApp sale?", a: "Normally you cannot, because the sale happens inside the chat. Our Meta approved app connects each chat to the ad that started it and reports confirmed sales back to Meta, so you can see which ads paid for themselves." },
      OWN,
      { q: "Will WhatsApp ban my number?", a: "Numbers get restricted for spam: messages to people who did not opt in, too many blocks or reports. Following WhatsApp's rules, using approved templates and messaging only opted-in customers keeps your number safe." },
    ],
    links: [
      { href: "/meta-ads-agency-qatar", n: "Meta ads agency for Qatar brands", l: "Click-to-WhatsApp ads that bring buying chats." },
      { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales from Meta ads", l: "Which ad did each WhatsApp buyer come from?" },
      { href: "/marketing-agency/qatar", n: "Marketing agency for Doha and Qatar", l: "Everything MK7 does for businesses in Qatar." },
      { href: "/services/whatsapp-automation", n: "WhatsApp automation", l: "How MK7 builds WhatsApp chatbots and flows." },
    ],
  },
};
