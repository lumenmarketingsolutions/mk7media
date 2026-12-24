import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes } from "@/lib/prices";

/* Oman service pages (2026-12-24). Same template as Dubai, Qatar and Kuwait (components/site/dubai-service.tsx).
   Rules: MK7 has no office in Oman (say so), no client names or numbers, published USD prices from lib/prices.ts only.
   Facts used: Omani rial (OMR), VAT 5%, Personal Data Protection Law (no decree number given on purpose),
   Friday-Saturday weekend, Oman is UTC+4 all year (one hour ahead of Beirut in summer, two in winter),
   Khareef season in Salalah (June to September), National Day in November, Ramadan and Eid, Shopify Payments is not
   offered in Oman (third-party gateway plus cash on delivery), large expat population, Arabic and English both used. */

export const OMAN_PAGES = [
  { href: "/marketing-agency/oman", name: "Marketing agency in Oman" },
  { href: "/meta-ads-agency-oman", name: "Meta ads agency for Oman brands" },
  { href: "/website-design-oman", name: "Website design in Oman" },
  { href: "/seo-agency-oman", name: "SEO agency in Oman" },
  { href: "/social-media-marketing-oman", name: "Social media marketing in Oman" },
  { href: "/google-ads-agency-oman", name: "Google Ads agency in Oman" },
  { href: "/ecommerce-website-oman", name: "Ecommerce and Shopify stores in Oman" },
  { href: "/whatsapp-marketing-oman", name: "WhatsApp marketing in Oman" },
];

export const OMAN_BUSINESSES = [
  "Hotels, guesthouses and tour operators",
  "Restaurants, cafes and coffee roasters",
  "Clinics, dentists and aesthetic centres",
  "Frankincense, perfume, dates and halwa brands",
  "Fashion, abaya and handmade craft labels",
  "Real estate offices and developers",
  "Contractors, AC and maintenance services",
  "Schools, institutes and private tutors",
  "Car rental, 4x4 hire and desert tour companies",
  "Consultants, law firms and B2B services",
];

export const OMAN_AREA: ServiceArea = {
  city: "Muscat",
  country: "Oman",
  hub: { href: "/marketing-agency/oman", name: "Marketing agency for Oman" },
  pages: OMAN_PAGES,
  businesses: OMAN_BUSINESSES,
  inPlace: "in Oman",
};

const REMOTE =
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We have no office in Oman, and we would rather tell you that than hide it. We work remotely with businesses in Muscat, Salalah, Sohar, Nizwa and Sur, inside accounts you own, on video calls and on WhatsApp. Oman is one hour ahead of Beirut in summer and two hours ahead in winter, so a normal working day still overlaps, and our team works in Arabic and English.";

const OWN = {
  q: "Can an agency based in Lebanon work for a business in Oman?",
  a: "Yes. Ads, websites, SEO and social media are all done online, so the team does not need to sit in Muscat. Accounts stay in your name, we meet on video calls and reply on WhatsApp, and Oman is only one or two hours ahead of Beirut depending on the season. Your weekend is Friday and Saturday, and we schedule launches and calls around it.",
};

const COMMON_LINKS = [
  { href: "/marketing-agency/oman", n: "Marketing agency for Oman", l: "Everything MK7 does for businesses in Oman." },
  { href: "/meta-ads-agency-oman", n: "Meta ads agency for Oman brands", l: "Instagram and Facebook ads judged on orders and enquiries." },
  { href: "/blog/hiring-a-marketing-agency-oman", n: "How to choose a digital marketing agency in Oman", l: "Arabic and English, Khareef timing, WhatsApp sales and red flags." },
];

export const OMAN: Record<string, DubaiPage> = {
  "meta-ads-agency-oman": {
    path: "/meta-ads-agency-oman",
    title: "Meta Ads Agency for Oman: Instagram & Facebook Ads",
    description:
      "Instagram and Facebook ads for Oman businesses, in Arabic and English, tracked to real enquiries and orders including WhatsApp sales, managed remotely by MK7 Media.",
    eyebrow: "Meta ads · Oman",
    lede: "Instagram and Facebook ads for businesses in Oman, written in Arabic and English and measured by the bookings, enquiries and orders they bring, including the ones that close in WhatsApp.",
    svcName: "Meta ads management for Oman brands",
    svcType: "Facebook and Instagram advertising",
    h: {
      h1: ["Meta ads agency", { t: "for Oman brands.", accent: true }],
      intro: ["Ads judged on bookings,", "not on likes."],
      get: ["What Meta ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your ads.", accent: true }],
      pricing: ["How much do Meta ads", "cost in Oman?"],
      faq: ["Meta ads in Oman,", { t: "answered.", accent: true }],
      closer: ["Let's make your ads", { t: "bring customers.", accent: true }],
    },
    intro: [
      "Oman is spread out. Muscat has the largest audience, but a guesthouse in Nizwa, a coffee roaster in Salalah and a car hire company in Sohar all need to reach different people, and Meta ads are one of the few ways to do that on a small budget. The difficulty is that many Omani customers do not click and buy. They tap an ad, open WhatsApp, ask a few questions and decide there. Meta never sees that sale, so it keeps optimising for clicks and cuts budgets on ads that were quietly working.",
      "We build Meta campaigns around what actually happens next. Creative is made for Reels and stories in Arabic and English, because Oman has a large expat population and both languages are in daily use. Audiences are set by region, so a tourism offer for Salalah is not shown to everyone in the country. Campaigns follow the Omani calendar: Ramadan and Eid, National Day in November, and the Khareef season when Salalah fills with visitors. And our own approved Meta app reports confirmed WhatsApp sales back to Meta, so the ads learn who really buys.",
      REMOTE,
    ],
    get: [
      { n: "Creative for Reels and stories", l: "Vertical video and image ads in Arabic and English, with scenery, products and offers shown the way Omani audiences like to see them." },
      { n: "Click-to-WhatsApp ads", l: "Ads that open a WhatsApp chat with a ready message, ideal for tours, bookings, quotes and made to order products." },
      { n: "Regional targeting", l: "Separate audiences for Muscat, Batinah, Dhofar and the interior, so budgets are not wasted on people who cannot visit or be served." },
      { n: "Chat sales reported to Meta", l: "Our Meta approved app sends confirmed WhatsApp orders back to Meta and credits the right ad." },
      { n: "Pixel and Conversions API", l: "Website sales and bookings tracked properly, so browser and iOS limits do not hide your results." },
      { n: "Weekly reporting", l: "Spend, enquiries, cost per result and the next creative to test, in plain words." },
    ],
    bizIntro:
      "Meta ads suit businesses that sell by sight, taste or experience: hotels and tour operators, restaurants and cafes, frankincense and perfume brands, clinics, real estate and craft labels.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. Your ad budget is separate and paid directly to Meta. We suggest a starting budget after sizing your audience in Oman.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Meta" }),
    waText: "Hi MK7, I'm in Oman and I'd like help with Meta ads (Instagram and Facebook).",
    faq: [
      { q: "How much should I spend on Instagram ads in Oman?", a: "Start from your audience, not from a round number. Oman's population is smaller and more spread out than its neighbours, so a regional campaign can be small and still effective. We size the audience for each region, suggest a starting daily budget and raise it only while the cost per result holds." },
      { q: "My customers book or order in WhatsApp. Can that be tracked?", a: "Yes. Chats are connected to our Meta approved app, and confirmed bookings or orders are reported back to Meta and credited to the campaign that began the conversation." },
      { q: "Should Meta ads in Oman be in Arabic or English?", a: "It depends on who buys. Omani customers often respond best to Arabic, while the many residents from other countries use English. We run both, keep what brings more results and ask you to review Omani wording before launch." },
      { q: "Can ads help during the Khareef season in Salalah?", a: "Yes. From June to September, domestic and Gulf visitors head to Salalah, and hotels, restaurants, tours and rental companies compete for them. We start campaigns a few weeks earlier, aim them at the right audiences and track the enquiries they bring." },
      OWN,
      { q: "Is Snapchat or TikTok better than Instagram in Oman?", a: "Instagram, Snapchat and TikTok are all widely used. We usually begin on Instagram, where most businesses already have a profile, then test Snapchat or TikTok with a small budget if your customers are younger." },
    ],
    links: [
      { href: "/whatsapp-marketing-oman", n: "WhatsApp marketing in Oman", l: "Handle and track the chats your ads bring." },
      { href: "/social-media-marketing-oman", n: "Social media marketing in Oman", l: "Content that feeds your ads." },
      { href: "/blog/click-to-whatsapp-ads", n: "Click to WhatsApp ads", l: "How ads that open a chat work and when to use them." },
      { href: "/marketing-agency/oman", n: "Marketing agency for Oman", l: "Everything MK7 does for businesses in Oman." },
    ],
  },
  "website-design-oman": {
    path: "/website-design-oman",
    title: "Website Design in Oman: Arabic & English Websites",
    description:
      "Website design for Oman businesses: fast Arabic and English sites with WhatsApp, booking and quote forms, Google Maps and tracking, built remotely by MK7 Media.",
    eyebrow: "Website design · Oman",
    lede: "Websites for businesses in Oman that open fast on a phone, read naturally in Arabic and English, and lead visitors to a booking, a quote or a WhatsApp chat.",
    svcName: "Website design in Oman",
    svcType: "Website design and development",
    h: {
      h1: ["Website design", { t: "for Oman businesses.", accent: true }],
      intro: ["People find you on Instagram.", "They trust you on your website."],
      get: ["What your Oman", { t: "website includes.", accent: true }],
      steps: ["How we build", { t: "your site.", accent: true }],
      pricing: ["How much does a website", "cost in Oman?"],
      faq: ["Website design in Oman,", { t: "answered.", accent: true }],
      closer: ["Let's build a site", { t: "worth the visit.", accent: true }],
    },
    intro: [
      "A traveller deciding on a desert camp, a family choosing a dentist in Muscat or a company hiring a contractor in Sohar will usually look at your Instagram and then at your website. If the site is slow, only partly in Arabic or hides the contact details, they leave and message someone else. A good site answers the obvious questions, shows what you offer and what it costs, and makes the next step one tap away.",
      "We build sites for hotels and tour operators, restaurants and cafes, clinics, real estate offices, institutes and trading companies. Each is designed around the action that matters, whether that is a booking request, a quote or a WhatsApp message. Because Oman has a large expat population, many sites need Arabic and English side by side, and we decide with you which pages need which language and how they should read.",
      REMOTE,
    ],
    get: [
      { n: "Arabic and English from the start", l: "Both languages planned together, with right to left layout done properly for Arabic rather than a plugin that translates word by word." },
      { n: "Made for mobile visitors", l: "Fast pages for people arriving from Instagram, Snapchat and TikTok, with the main action visible on the first screen." },
      { n: "WhatsApp, bookings and quotes", l: "WhatsApp buttons with a ready message, enquiry and booking forms, click to call and directions on Google Maps." },
      { n: "Tourism friendly pages", l: "Photo galleries, itineraries, room or package pages and seasonal offers, built for visitors planning a trip." },
      { n: "Tracking that shows the source", l: "Google Analytics, the Meta pixel and conversion events, so you know which posts, ads and pages bring enquiries." },
      { n: "Registered in your name", l: "Domain, hosting and content belong to you, with every login handed over and a short guide for simple edits." },
    ],
    bizIntro:
      "We design websites for every kind of business in Oman, from a family guesthouse or craft brand to companies with branches across several governorates.",
    pricing:
      "Our website packages are the same in every country we work in, priced in US dollars, and depend on the size of your catalog. Oman has 5% VAT, which you will need to account for if your business is registered for it. Choose the package that fits, or send us a message and we will recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Oman and I'd like a website. Can you tell me which package fits?",
    faq: [
      { q: "How long does it take to build a website in Oman?", a: "A business site with a few pages usually takes two to four weeks once your text and photos are ready. Sites with bookings, galleries or many service pages take longer. You receive a written timeline before we begin." },
      { q: "Do you write the Arabic or just translate it?", a: "We write it. Our team works in Arabic and English, and we ask you to review Omani wording and tone before launch so the site sounds like your brand and not a translation." },
      { q: "Can the website take payments or bookings?", a: "It can link to a booking tool or payment page, depending on the provider you use. For a full online shop, see our ecommerce page. We check which payment providers your business can use before we build any checkout." },
      { q: "Will visitors be able to message me on WhatsApp from the site?", a: "Yes. Every page can carry a WhatsApp button with a ready message, and we track which pages bring the most chats." },
      OWN,
      { q: "Who owns the website after launch?", a: "You do. The domain, hosting and content are in your name with all logins handed over. If you prefer, we keep handling updates and hosting." },
    ],
    links: [
      { href: "/ecommerce-website-oman", n: "Ecommerce and Shopify stores in Oman", l: "Stores with cards and cash on delivery." },
      { href: "/seo-agency-oman", n: "SEO agency in Oman", l: "Get found on Google, Maps and AI search." },
      ...COMMON_LINKS,
      { href: "/services/websites", n: "Website services", l: "How MK7 plans, designs and builds websites." },
    ],
  },

  "seo-agency-oman": {
    path: "/seo-agency-oman",
    title: "SEO Agency in Oman: Google, Maps & AI Search",
    description:
      "SEO for Oman businesses: Google Business Profile and Maps, Arabic and English pages, tourism and local search, technical fixes and AI answers, by MK7 Media.",
    eyebrow: "SEO · Oman",
    lede: "SEO for businesses in Oman: appear on Google, in Google Maps and in AI answers when people search for what you offer, in Arabic and in English.",
    svcName: "SEO in Oman",
    svcType: "Search engine optimisation",
    h: {
      h1: ["SEO agency", { t: "for Oman.", accent: true }],
      intro: ["Travellers and residents", "search before they book."],
      get: ["What SEO in Oman", { t: "includes.", accent: true }],
      steps: ["How we work", { t: "on your SEO.", accent: true }],
      pricing: ["How much does SEO", "cost in Oman?"],
      faq: ["SEO in Oman,", { t: "answered.", accent: true }],
      closer: ["Let's get you found", { t: "across Oman.", accent: true }],
    },
    intro: [
      "Oman is a country people research. Visitors look up wadis, mountain stays, beaches and forts before they fly, and residents search for a clinic in Seeb, a school near Al Khuwair or a plumber in Sohar. Most of them use Google and Google Maps, and more and more ask ChatGPT or Google's AI answers. Many of these searches are in Arabic, and many local businesses have never built a page for them.",
      "We focus on what moves those results. A complete, active Google Business Profile for every branch. Service, area and experience pages written for real searches in Arabic and English. Technical fixes so Google can crawl your site properly. Clear, consistent facts that AI assistants can quote. And reporting on calls, chats and bookings from search, not a list of keywords.",
      REMOTE,
    ],
    get: [
      { n: "Google Business Profile and Maps", l: "Categories, services, photos, posts and replies to reviews for each branch, so you appear in Maps around Muscat, Salalah, Sohar, Nizwa and Sur." },
      { n: "Arabic and English pages", l: "Pages for the searches your competitors ignore, written naturally, including tourism searches from visitors planning a trip." },
      { n: "Technical SEO", l: "Speed, mobile layout, indexing, redirects, sitemaps and schema checked and fixed, with Search Console in your name." },
      { n: "AI search visibility", l: "Facts, FAQs and structured data that help ChatGPT, Gemini, Copilot and Google's AI answers describe your business correctly." },
      { n: "Helpful content", l: "Guides that answer the questions customers ask before choosing, linked to the right service pages." },
      { n: "Monthly report", l: "Rankings, Maps views, calls, WhatsApp clicks and form leads from search, in plain words." },
    ],
    bizIntro:
      "SEO pays off most for businesses people look for by place or service: hotels and guesthouses, tour operators, clinics, restaurants, contractors, institutes, real estate offices and online stores across Oman.",
    pricing:
      "Our SEO pricing is published and the same in every country: a one-time setup and then a monthly fee, in US dollars. SEO builds over months, so we set expectations before you start.",
    plans: seoPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Oman and I'd like help with SEO.",
    faq: [
      { q: "How long before SEO shows results in Oman?", a: "Google Business Profile and technical fixes can show changes within a few weeks. Service and destination pages usually need three to six months to rank for competitive searches. No one can promise a position, but a focused plan moves in the right direction." },
      { q: "Should I write in Arabic, English or both?", a: "Usually both. Visitors and expat residents often search in English, while many Omani customers search in Arabic. We check search demand in each language before we write." },
      { q: "How do I appear in Google Maps in Oman?", a: "A verified Business Profile in the right category, an accurate address or service area, real photos, regular posts, genuine reviews with replies and a website that matches the profile. We set these up and keep them active." },
      { q: "Can SEO help a tourism business outside Muscat?", a: "Yes. Travellers search by place, such as a stay in Nizwa or a trip to Sur, and few businesses outside the capital have pages for those searches. That gap is an opportunity." },
      OWN,
      { q: "Do you guarantee first place on Google?", a: "No. Nobody controls Google's rankings, and guarantees are a warning sign. We commit to the work, transparent reporting and honest advice." },
    ],
    links: [
      { href: "/website-design-oman", n: "Website design in Oman", l: "A fast bilingual site gives SEO a strong base." },
      { href: "/google-ads-agency-oman", n: "Google Ads agency in Oman", l: "Paid search while organic rankings grow." },
      ...COMMON_LINKS,
      { href: "/services/seo", n: "SEO services", l: "How MK7 approaches Google, Maps and AI search." },
    ],
  },

  "social-media-marketing-oman": {
    path: "/social-media-marketing-oman",
    title: "Social Media Marketing in Oman: Instagram, Snap, TikTok",
    description:
      "Social media management for Oman brands: Instagram, Snapchat and TikTok content in Arabic and English, DMs answered and campaigns timed to Oman's calendar.",
    eyebrow: "Social media · Oman",
    lede: "Content and community management for brands in Oman on Instagram, Snapchat and TikTok, in Arabic and English, with campaigns timed to Ramadan, National Day and the Khareef season.",
    svcName: "Social media marketing in Oman",
    svcType: "Social media management",
    h: {
      h1: ["Social media marketing", { t: "for Oman brands.", accent: true }],
      intro: ["Oman looks good on a phone.", "Your page should too."],
      get: ["What social media", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your accounts.", accent: true }],
      pricing: ["How much does social media", "management cost in Oman?"],
      faq: ["Social media in Oman,", { t: "answered.", accent: true }],
      closer: ["Let's make your page", { t: "worth following.", accent: true }],
    },
    intro: [
      "Oman gives social media a lot to work with: mountains, wadis, beaches, old forts, coffee and frankincense. Yet many Omani business pages post irregularly, use photos that do not do the place justice and leave messages unanswered for hours. Instagram, Snapchat, TikTok, X and WhatsApp are all widely used, so customers will find you on whichever they prefer and expect an answer on the same one.",
      "We plan and produce content that suits Oman, in Arabic, English or both. The calendar follows the country: Ramadan and Eid, National Day in November, the cooler months when visitors arrive and the Khareef season in Salalah. We reply to comments and messages, and we pass real buying conversations to your team so none are lost.",
      REMOTE,
    ],
    get: [
      { n: "A monthly content plan", l: "Posts, Reels, Snaps and stories planned a month ahead around your offers and Oman's calendar, approved by you first." },
      { n: "Arabic and English captions", l: "Written by people fluent in both and reviewed with you for Omani tone." },
      { n: "Platform by platform", l: "Instagram, Snapchat, TikTok and X each get the format they reward instead of one post copied everywhere." },
      { n: "Messages and comments handled", l: "Fast replies to common questions, with buying conversations passed to your team on WhatsApp." },
      { n: "Paid reach when it counts", l: "Your best posts turned into proper ads aimed at the right people in the right region, not a random boost." },
      { n: "Monthly report", l: "Reach, followers, messages and the posts that brought enquiries, with what changes next month." },
    ],
    bizIntro:
      "Social media matters most for brands chosen by look and reputation: hotels and tour operators, restaurants and cafes, frankincense and perfume labels, clinics, craft makers and real estate.",
    pricing:
      "Our social media management price is published and the same in every country, in US dollars per month. Video content packages are priced separately, and ad budgets for paid reach are paid directly to the platforms.",
    plans: socialPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Oman and I'd like help with social media management.",
    faq: [
      { q: "Which social platforms matter most in Oman?", a: "Instagram is central for most consumer businesses, with Snapchat, TikTok, X and WhatsApp all widely used. B2B firms often add LinkedIn. We recommend the two or three that match your customers rather than being everywhere." },
      { q: "Can you answer our messages and comments?", a: "Yes. We reply to common questions in your brand's tone and pass serious enquiries to your team, usually on WhatsApp, so nothing is missed." },
      { q: "Do you shoot content in Oman?", a: "Our team is in Beirut, so we usually work with footage you or a local photographer shoot, using a shot list we prepare. We edit, write and schedule everything. For bigger productions we can brief a crew in Oman." },
      { q: "Should we post in Arabic or English?", a: "That depends on who buys from you. Hotels and tour operators often lead in English for visitors and add Arabic, while local retail often leads in Arabic. We study your followers and buyers and test." },
      OWN,
      { q: "How fast will social media bring results?", a: "A consistent, better looking feed and quicker replies usually show within the first two months. Follower and sales growth takes longer and normally needs some paid reach." },
    ],
    links: [
      { href: "/meta-ads-agency-oman", n: "Meta ads agency for Oman brands", l: "Turn your best content into ads that bring customers." },
      { href: "/whatsapp-marketing-oman", n: "WhatsApp marketing in Oman", l: "Reply to and track the enquiries your content brings." },
      { href: "/marketing-agency/oman", n: "Marketing agency for Oman", l: "Everything MK7 does for businesses in Oman." },
      { href: "/services/content-social", n: "Content and social services", l: "How MK7 plans and produces social content." },
    ],
  },

  "google-ads-agency-oman": {
    path: "/google-ads-agency-oman",
    title: "Google Ads Agency in Oman: PPC Management",
    description:
      "Google Ads management for Oman businesses: Search, Maps, YouTube and Performance Max campaigns in Arabic and English, tracked to calls, chats and sales.",
    eyebrow: "Google Ads · Oman",
    lede: "Google Ads for businesses in Oman that want calls, WhatsApp chats and bookings from people already searching, with every rial of spend tracked to a result.",
    svcName: "Google Ads management in Oman",
    svcType: "Pay per click advertising",
    h: {
      h1: ["Google Ads agency", { t: "for Oman.", accent: true }],
      intro: ["Be first when Oman", "searches for you."],
      get: ["What Google Ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your campaigns.", accent: true }],
      pricing: ["How much do Google Ads", "cost in Oman?"],
      faq: ["Google Ads in Oman,", { t: "answered.", accent: true }],
      closer: ["Let's turn searches", { t: "into bookings.", accent: true }],
    },
    intro: [
      "When someone searches for a desert camp, a family dentist, an AC repair before summer or a car rental at the airport, they are ready to act. Google Ads put your business in front of them at that moment. The goal is to win the profitable searches and stop paying for clicks that never become customers, such as job seekers or people searching from countries you do not serve.",
      "We build campaigns with tight keyword lists in Arabic and English, location targeting set to the places you serve, call and WhatsApp assets, and landing pages that match each ad. For tourism, we separate visitors planning from abroad from residents and Gulf travellers, because they search differently and spend differently. Every campaign is tracked to calls, chats, forms and orders, and reviewed weekly.",
      REMOTE,
    ],
    get: [
      { n: "Search campaigns", l: "Ads on high intent searches, with negative keywords that block job seekers, students and irrelevant clicks." },
      { n: "Maps and local", l: "Location and call assets that bring nearby customers to your branch or phone." },
      { n: "Tourism campaigns", l: "Campaigns for hotels, tours and rentals aimed at the countries and seasons that matter, including the Khareef months in Salalah." },
      { n: "Performance Max and Shopping", l: "Product feeds and Performance Max campaigns for online stores, optimised for orders." },
      { n: "Conversion tracking", l: "Calls, WhatsApp clicks, forms and purchases tracked in Google Ads and Analytics so bidding learns from real customers." },
      { n: "Weekly optimisation", l: "Search terms, bids and budgets reviewed weekly, with a monthly report on cost per lead and cost per sale." },
    ],
    bizIntro:
      "Google Ads suits services people search for when they need them: hotels and tour operators, clinics, AC and maintenance companies, car rental, legal and B2B services, institutes and online stores.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. Your ad budget is separate and paid directly to Google. We set the starting budget from real search volume in Oman.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Google" }),
    waText: "Hi MK7, I'm in Oman and I'd like help with Google Ads.",
    faq: [
      { q: "How much should I spend on Google Ads in Oman?", a: "It depends on how many people search for your service each month and what a customer is worth to you. Search volume in a smaller market can be modest, so we check real numbers first, suggest a starting budget and raise it only while the cost per customer holds." },
      { q: "Should my Google Ads be in Arabic or English?", a: "Usually both, in separate ad groups. English reaches residents and visitors, while Arabic reaches many local customers and can cost less per click. Splitting them shows which brings better customers." },
      { q: "Can Google Ads bring WhatsApp enquiries?", a: "Yes. Ads can send people to a landing page with a WhatsApp button, and we track those clicks as conversions so Google learns which searches bring chats." },
      { q: "Can I advertise to visitors before they arrive in Oman?", a: "Yes. We can target travellers searching from other countries and tune ads to the months they plan trips. We confirm the target countries with you first." },
      OWN,
      { q: "Who owns the Google Ads account?", a: "You do. We create it in your name or work in your existing one, and you keep full access and history if you ever leave." },
    ],
    links: [
      { href: "/meta-ads-agency-oman", n: "Meta ads agency for Oman brands", l: "Instagram and Facebook ads alongside search." },
      { href: "/seo-agency-oman", n: "SEO agency in Oman", l: "Rankings that keep working without daily spend." },
      { href: "/marketing-agency/oman", n: "Marketing agency for Oman", l: "Everything MK7 does for businesses in Oman." },
      { href: "/services/google-ads", n: "Google Ads services", l: "How MK7 plans and manages Google campaigns." },
    ],
  },

  "ecommerce-website-oman": {
    path: "/ecommerce-website-oman",
    title: "Ecommerce Website & Shopify Store Development in Oman",
    description:
      "Online stores for Oman brands: Shopify and ecommerce sites in Arabic and English with cards, cash on delivery and WhatsApp orders, built remotely by MK7 Media.",
    eyebrow: "Ecommerce · Oman",
    lede: "Online stores for brands in Oman, on Shopify or a custom build, in Arabic and English, with card payments, cash on delivery and WhatsApp for the questions shoppers ask first.",
    svcName: "Ecommerce website development in Oman",
    svcType: "Ecommerce website and Shopify development",
    h: {
      h1: ["Ecommerce stores", { t: "for Oman brands.", accent: true }],
      intro: ["From a WhatsApp order list", "to a real online store."],
      get: ["What your online", { t: "store includes.", accent: true }],
      steps: ["How we build", { t: "your store.", accent: true }],
      pricing: ["How much does an online", "store cost in Oman?"],
      faq: ["Online stores in Oman,", { t: "answered.", accent: true }],
      closer: ["Let's put your products", { t: "online properly.", accent: true }],
    },
    intro: [
      "Many Omani brands, from frankincense and dates to fashion and handmade crafts, still take orders by message and notebook. That works until orders pile up, stock gets mixed up and payments are chased by hand. An online store fixes that, as long as it matches how Oman shops: prices in Omani rial, delivery that reaches beyond Muscat, cash on delivery for customers who prefer it, and a WhatsApp button for the questions people still want to ask.",
      "We build stores that do all of that. Most brands are best on Shopify, which is reliable and easy for your team; some need a custom build. Plan payments early. Shopify Payments is not offered in Oman, so cards are taken through a third-party gateway, and we check which providers your business can use before building checkout. Oman has 5% VAT, which the store can be set up to show clearly if you are registered.",
      REMOTE,
    ],
    get: [
      { n: "Shopify or custom build", l: "Shopify for most brands; a custom build when your products or workflow need it. Either way, the store is yours." },
      { n: "Cards and cash on delivery", l: "Card checkout through a third-party payment gateway, plus cash on delivery if you offer it." },
      { n: "Arabic and English store", l: "Product pages, checkout and order emails in both languages with proper right to left layout." },
      { n: "Delivery across Oman", l: "Delivery areas, fees and times from Muscat to Salalah, Sohar, Nizwa and Sur, plus a WhatsApp button on product pages." },
      { n: "Tracking for ads", l: "Meta pixel and Conversions API, Snapchat and TikTok pixels, Google Analytics and Ads conversions, so ads learn from real orders." },
      { n: "Training and handover", l: "Your team learns to add products, handle orders and run offers, with every login in your name." },
    ],
    bizIntro:
      "We build stores for frankincense, perfume, dates and halwa brands, fashion and abaya labels, handmade crafts, beauty, gifts and home businesses moving off message based orders.",
    pricing:
      "Our store packages are the same in every country, priced in US dollars, and depend on the size of your catalog. Shopify's monthly plan and payment gateway fees are paid by you directly. Choose the package that fits or ask us to recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Oman and I'd like an online store. Can you tell me which package fits?",
    faq: [
      { q: "Can a Shopify store take card payments in Oman?", a: "Yes, through a third-party payment gateway. Shopify Payments itself is not offered in Oman. We confirm which gateways your business can use and connect one before launch." },
      { q: "Should I offer cash on delivery in Oman?", a: "Many stores do, especially for first orders and customers outside Muscat. It can raise sales but adds failed deliveries. Confirming each cash order on WhatsApp before dispatch reduces that a lot, and we can set it up." },
      { q: "Can I sell to customers in other Gulf countries?", a: "Technically yes, but shipping, duties and returns need planning. We usually launch for Oman first, then add other countries once delivery partners and prices are clear." },
      { q: "How long does it take to build an online store?", a: "A Shopify store with a moderate catalog usually takes three to five weeks once products, photos and payment approval are ready. Gateway approval can take longer than the build, so start it first." },
      OWN,
      { q: "Can you run ads for the store after launch?", a: "Yes. We run Meta, Snapchat, TikTok and Google ads for stores in Oman, tracked to real orders, including orders confirmed in WhatsApp." },
    ],
    links: [
      { href: "/blog/sell-online-in-oman", n: "How to start selling online in Oman", l: "Store, card gateways, cash on delivery, VAT and delivery." },
      { href: "/website-design-oman", n: "Website design in Oman", l: "Business websites without a store." },
      { href: "/whatsapp-marketing-oman", n: "WhatsApp marketing in Oman", l: "Confirm orders and answer shoppers on WhatsApp." },
      { href: "/blog/cash-on-delivery-ecommerce-ads", n: "Cash on delivery and ecommerce ads", l: "How to run ads for stores that take cash on delivery." },
      ...COMMON_LINKS,
      { href: "/services/shopify-development", n: "Shopify development", l: "How MK7 builds and launches Shopify stores." },
    ],
  },

  "whatsapp-marketing-oman": {
    path: "/whatsapp-marketing-oman",
    title: "WhatsApp Marketing in Oman: Business API & Chatbots",
    description:
      "WhatsApp marketing for Oman businesses: WhatsApp Business Platform, click-to-WhatsApp ads, Arabic and English chatbots and tracking of chat sales, by MK7 Media.",
    eyebrow: "WhatsApp marketing · Oman",
    lede: "In Oman, bookings and orders often close in a chat. We set up the official WhatsApp Business Platform, ads that open a conversation, Arabic and English chatbots and tracking that shows which ad brought each sale.",
    svcName: "WhatsApp marketing in Oman",
    svcType: "WhatsApp marketing and automation",
    h: {
      h1: ["WhatsApp marketing", { t: "for Oman businesses.", accent: true }],
      intro: ["The booking is made", "in the chat."],
      get: ["What WhatsApp", { t: "marketing includes.", accent: true }],
      steps: ["How we set up", { t: "your WhatsApp.", accent: true }],
      pricing: ["How much does WhatsApp", "marketing cost in Oman?"],
      faq: ["WhatsApp marketing in Oman,", { t: "answered.", accent: true }],
      closer: ["Let's make every chat", { t: "a booking.", accent: true }],
    },
    intro: [
      "For a lot of businesses in Oman, WhatsApp is the front desk. A visitor asks whether a camp has space next weekend, a customer asks for the price of a gift box, a patient asks for the next free slot. When replies are slow, or chats are spread across staff phones, those people book somewhere else. And because the sale happens inside a chat, ad platforms never see it, so budgets get judged on clicks instead of real bookings.",
      "We fix both sides. We set up the official WhatsApp Business Platform with a verified profile, a shared inbox for your team, quick replies and an Arabic and English chatbot that answers common questions and hands buyers to a person. Click-to-WhatsApp ads on Instagram and Facebook bring new chats, and our Meta approved app reports chats that turn into sales back to Meta, so your ads learn who actually buys. Marketing messages go only to customers who opted in, as WhatsApp's rules and Oman's Personal Data Protection Law expect.",
      REMOTE,
    ],
    get: [
      { n: "WhatsApp Business Platform", l: "Official API setup, business verification and display name approval, in your own Meta account." },
      { n: "Shared team inbox", l: "Several staff answer from one number, with chats assigned and labelled, never stuck on one phone." },
      { n: "Arabic and English chatbot", l: "Instant answers on prices, availability, locations, delivery and opening hours, then a handover to your team." },
      { n: "Click-to-WhatsApp ads", l: "Instagram and Facebook ads that open a chat with a ready message, aimed at likely buyers in Oman." },
      { n: "Chat sales tracked", l: "Our Meta approved app sends confirmed chat sales back to Meta, so you see cost per booking, not just cost per message." },
      { n: "Opt-in broadcasts", l: "Offers and reminders sent with approved templates only to customers who agreed to receive them." },
    ],
    bizIntro:
      "WhatsApp marketing fits any business that sells or books in chat: hotels, tour and camp operators, restaurants, clinics, craft and gift brands, car rental and real estate offices.",
    pricing:
      "Setup and management are quoted after a short call, because the work depends on your team size, chat volume and whether you need a chatbot. Meta charges WhatsApp conversation fees separately, paid directly to Meta. Click-to-WhatsApp ads use our published monthly ads management fee.",
    faq: [
      { q: "What is the difference between the WhatsApp Business app and the Business Platform?", a: "The free app works on one phone and suits a very small team. The Business Platform (the API) lets several people answer from one number, connects chatbots and CRMs and sends approved template messages. Growing businesses usually need the Platform." },
      { q: "Can the chatbot answer in Arabic and English?", a: "Yes. It replies in the language the customer writes in and passes anything it cannot answer to your team. That suits Oman, where residents and visitors use both." },
      { q: "Can I broadcast offers to all my customers?", a: "Only to customers who agreed to receive them. WhatsApp requires opt-in for marketing messages, and Oman's Personal Data Protection Law expects consent for this kind of use. We set up opt-in collection properly." },
      { q: "How can I tell which ad brought a WhatsApp booking?", a: "Usually you cannot, because the sale happens inside the chat. Our Meta approved app links each chat to the ad that started it and reports confirmed sales back to Meta, so you can see which ads pay for themselves." },
      OWN,
      { q: "Will WhatsApp block my number?", a: "Numbers get restricted for spam, such as messaging people who never opted in or collecting many blocks. Using approved templates and messaging only opted-in customers keeps your number safe." },
    ],
    links: [
      { href: "/meta-ads-agency-oman", n: "Meta ads agency for Oman brands", l: "Click-to-WhatsApp ads that bring buying chats." },
      { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales from Meta ads", l: "Which ad did each WhatsApp buyer come from?" },
      { href: "/marketing-agency/oman", n: "Marketing agency for Oman", l: "Everything MK7 does for businesses in Oman." },
      { href: "/services/whatsapp-automation", n: "WhatsApp automation", l: "How MK7 builds WhatsApp chatbots and flows." },
    ],
  },
};
