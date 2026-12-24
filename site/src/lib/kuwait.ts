import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes } from "@/lib/prices";

/* Kuwait service pages (2026-12-24). Same template as Dubai and Qatar (components/site/dubai-service.tsx).
   Rules: MK7 has no office in Kuwait (say so), no client names or numbers, published USD prices from lib/prices.ts only.
   Facts used (same as the vetted /marketing-agency/kuwait page): KNET debit network at checkout, prices in KWD, no VAT,
   Friday-Saturday weekend, White Friday, Ramadan/Eid; National Day 25 February and Liberation Day 26 February; Kuwait is
   UTC+3 all year, Beirut UTC+2 in winter and UTC+3 in summer; Shopify Payments is not offered in Kuwait; data privacy
   regulation issued by CITRA (no resolution number given on purpose). Kuwaiti citizens are a minority of residents. */

export const KUWAIT_PAGES = [
  { href: "/marketing-agency/kuwait", name: "Marketing agency in Kuwait" },
  { href: "/meta-ads-agency-kuwait", name: "Meta ads agency for Kuwait brands" },
  { href: "/website-design-kuwait", name: "Website design in Kuwait" },
  { href: "/seo-agency-kuwait", name: "SEO agency in Kuwait" },
  { href: "/social-media-marketing-kuwait", name: "Social media marketing in Kuwait" },
  { href: "/google-ads-agency-kuwait", name: "Google Ads agency in Kuwait" },
  { href: "/ecommerce-website-kuwait", name: "Ecommerce and Shopify stores in Kuwait" },
  { href: "/whatsapp-marketing-kuwait", name: "WhatsApp marketing in Kuwait" },
];

export const KUWAIT_BUSINESSES = [
  "Restaurants, cafes and home kitchens",
  "Clinics, dentists and aesthetic centres",
  "Salons, spas and barbers",
  "Abaya, fashion, perfume and oud brands",
  "Instagram stores and home businesses",
  "Real estate offices and developers",
  "Contractors, AC and maintenance services",
  "Schools, institutes and private tutors",
  "Car dealers, rental and detailing",
  "Consultants, law firms and B2B services",
];

export const KUWAIT_AREA: ServiceArea = {
  city: "Kuwait City",
  country: "Kuwait",
  hub: { href: "/marketing-agency/kuwait", name: "Marketing agency for Kuwait" },
  pages: KUWAIT_PAGES,
  businesses: KUWAIT_BUSINESSES,
  inPlace: "in Kuwait",
};

const REMOTE =
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We have no office in Kuwait and we say so plainly. We work remotely with businesses in Kuwait City, Salmiya, Hawalli, Farwaniya, Jahra and Ahmadi, inside accounts you own, on video calls and on WhatsApp. Kuwait keeps the same time as Beirut in summer and is one hour ahead in winter, so our days overlap almost completely, and our team works in Arabic and English.";

const OWN = {
  q: "Can an agency based in Lebanon work for a business in Kuwait?",
  a: "Yes. Ads, websites, SEO and social media all run online, so the team does not need to be in Kuwait City. Accounts stay in your name, we meet on video calls and reply on WhatsApp, and Kuwait is never more than one hour ahead of Beirut. Your weekend is Friday and Saturday, and we plan launches and sale dates around it.",
};

const COMMON_LINKS = [
  { href: "/marketing-agency/kuwait", n: "Marketing agency for Kuwait", l: "Everything MK7 does for businesses in Kuwait." },
  { href: "/meta-ads-agency-kuwait", n: "Meta ads agency for Kuwait brands", l: "Instagram and Facebook ads judged on orders, including DM sales." },  { href: "/blog/hiring-a-marketing-agency-kuwait", n: "How to choose a digital marketing agency in Kuwait", l: "The DM question, Arabic creative, budgets and red flags." },
];

export const KUWAIT: Record<string, DubaiPage> = {
  "meta-ads-agency-kuwait": {
    path: "/meta-ads-agency-kuwait",
    title: "Meta Ads Agency for Kuwait: Instagram & Facebook Ads",
    description:
      "Instagram and Facebook ads for Kuwait brands, in Arabic and English, judged on real orders including WhatsApp and DM sales, managed remotely by MK7 Media.",
    eyebrow: "Meta ads · Kuwait",
    lede: "Instagram and Facebook ads for brands in Kuwait, written in Arabic and English and measured by the orders they bring, including the sales that close in WhatsApp and Instagram DMs.",
    svcName: "Meta ads management for Kuwait brands",
    svcType: "Facebook and Instagram advertising",
    h: {
      h1: ["Meta ads agency", { t: "for Kuwait brands.", accent: true }],
      intro: ["Ads judged on orders,", "not on likes."],
      get: ["What Meta ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your ads.", accent: true }],
      pricing: ["How much do Meta ads", "cost in Kuwait?"],
      faq: ["Meta ads in Kuwait,", { t: "answered.", accent: true }],
      closer: ["Let's make your ads", { t: "bring orders.", accent: true }],
    },
    intro: [
      "Instagram is where many Kuwait brands are discovered, and Meta ads are how they reach people beyond their followers. The catch is that a large share of Kuwait sales close in a WhatsApp chat or an Instagram DM, not on a website. Meta never sees those orders, so it optimises for clicks and messages instead of buyers, and budgets get cut on ads that were actually working.",
      "We run Meta campaigns built around real orders. Creative is made for Instagram Reels and stories in Arabic and English. Audiences are sized for Kuwait, where the same people can see an ad too often if budgets jump. Campaigns are timed to Ramadan and Eid, National Day and Liberation Day, White Friday and the busy weekends. And our Meta approved app reports chat orders back to Meta, so the ads learn who buys.",
      REMOTE,
    ],
    get: [
      { n: "Creative for Reels and stories", l: "Vertical video and image ads in Arabic and English, refreshed often so the Kuwait audience does not tire of them." },
      { n: "Click-to-WhatsApp and DM ads", l: "Ads that open a WhatsApp chat or Instagram DM with a ready message, for brands that sell in conversation." },
      { n: "Pixel and Conversions API", l: "Website orders tracked properly on Shopify and other stores, so iOS and browser limits do not hide your sales." },
      { n: "Chat sales reported to Meta", l: "Our Meta approved app sends confirmed WhatsApp and DM orders back to Meta and credits the right ad." },
      { n: "Budgets sized for Kuwait", l: "Starting budgets based on your real audience size, raised only while cost per order holds." },
      { n: "Weekly reporting", l: "Spend, orders, cost per order and the next creative to test, in plain words." },
    ],
    bizIntro:
      "Meta ads suit brands that sell visually or through chat: abaya, fashion and perfume labels, restaurants and home kitchens, clinics and salons, Instagram stores and real estate offices.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. Your ad budget is separate and paid directly to Meta. We suggest a starting budget after sizing your audience in Kuwait.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Meta" }),
    waText: "Hi MK7, I'm in Kuwait and I'd like help with Meta ads (Instagram and Facebook).",
    faq: [
      { q: "How much should I spend on Instagram ads in Kuwait?", a: "Start with what your audience can absorb. Kuwait is a compact market, so a budget that looks small elsewhere can show the same people your ad many times a week. We size your audience, suggest a starting daily budget and raise it only while cost per order stays where you need it." },
      { q: "My customers order in Instagram DMs. Can those sales be tracked?", a: "Yes. That is a core part of our work. Chats are connected to our Meta approved app, and confirmed orders are reported back to Meta and credited to the campaign that started them." },
      { q: "Should Meta ads in Kuwait be in Arabic or English?", a: "Many Kuwait brands lead with Arabic for Kuwaiti customers and add English for residents. We test both and keep what brings more orders, and we ask you to review Kuwaiti wording before launch." },
      { q: "When are the best times to advertise in Kuwait?", a: "Ramadan and the run up to Eid, National Day and Liberation Day in late February, White Friday and back to school are usually strongest. Summer can be quieter as many families travel. We plan around your own sales history too." },
      OWN,
      { q: "Is Snapchat better than Instagram in Kuwait?", a: "Snapchat is very strong in Kuwait, especially with younger Kuwaiti audiences, and many brands use both. We often start where your current buyers come from, then test the other platform with a small budget." },
    ],
    links: [
      { href: "/whatsapp-marketing-kuwait", n: "WhatsApp marketing in Kuwait", l: "Handle and track the chats your ads bring." },
      { href: "/social-media-marketing-kuwait", n: "Social media marketing in Kuwait", l: "Content that feeds your ads." },
      { href: "/blog/click-to-whatsapp-ads", n: "Click to WhatsApp ads", l: "How ads that open a chat work and when to use them." },
      { href: "/marketing-agency/kuwait", n: "Marketing agency for Kuwait", l: "Everything MK7 does for businesses in Kuwait." },
    ],
  },
  "website-design-kuwait": {
    path: "/website-design-kuwait",
    title: "Website Design in Kuwait: Arabic & English Websites",
    description:
      "Website design for Kuwait businesses: fast Arabic and English sites with WhatsApp, KNET-ready booking and order forms, Google Maps and tracking, by MK7 Media.",
    eyebrow: "Website design · Kuwait",
    lede: "Websites for businesses in Kuwait that open fast on a phone, read naturally in Arabic and English, and move visitors from Instagram to a WhatsApp chat, a booking or an order.",
    svcName: "Website design in Kuwait",
    svcType: "Website design and development",
    h: {
      h1: ["Website design", { t: "for Kuwait businesses.", accent: true }],
      intro: ["Your Instagram brings them.", "Your website convinces them."],
      get: ["What your Kuwait", { t: "website includes.", accent: true }],
      steps: ["How we build", { t: "your site.", accent: true }],
      pricing: ["How much does a website", "cost in Kuwait?"],
      faq: ["Website design in Kuwait,", { t: "answered.", accent: true }],
      closer: ["Let's build a site", { t: "Kuwait remembers.", accent: true }],
    },
    intro: [
      "Many Kuwait businesses grow on Instagram first. Customers see a post, tap the link in bio and land on a website, often on a phone, often while they are already deciding. If that page is slow, only half translated or makes them hunt for the WhatsApp number, they go back to scrolling and message someone else. A good website does the opposite: it answers the obvious questions, shows prices or options clearly and puts the next step one tap away.",
      "We build websites for clinics in Salmiya, restaurants in Kuwait City, contractors serving Jahra and Ahmadi, institutes, real estate offices and retail brands. Each site is designed around the action that counts for that business, whether that is a booking, a quote, a WhatsApp chat or an order. Pages are written in the Arabic your Kuwaiti customers expect and the English many residents use, and we decide with you which pages need which.",
      REMOTE,
    ],
    get: [
      { n: "Arabic and English from the start", l: "Both languages planned together, with right to left layout done properly for Arabic, not a plugin that translates word by word." },
      { n: "Made for the link in bio", l: "Fast pages for visitors coming from Instagram, Snapchat and TikTok, with the main action visible on the first screen." },
      { n: "WhatsApp, bookings and orders", l: "WhatsApp buttons with a ready message, booking and quote forms, click to call and directions to your branch on Google Maps." },
      { n: "Google and AI search ready", l: "Clear headings, titles, descriptions, schema markup and a sitemap, connected to Search Console, so Google, Bing and AI assistants understand the site." },
      { n: "Tracking that shows the source", l: "Google Analytics, the Meta pixel and conversion events, so you know which posts, ads and pages bring chats and bookings." },
      { n: "Registered in your name", l: "Domain, hosting and content belong to you, with every login handed over and a short guide for simple edits." },
    ],
    bizIntro:
      "We design websites for every kind of business in Kuwait, from a home business moving off Instagram to companies with branches across the governorates. One example is mkatelier.club, our own brand.",
    pricing:
      "Our website packages are the same in every country we work in, priced in US dollars, and depend on the size of your catalog. Kuwait has no VAT, so the price shown is the price for our work. Choose the package that fits, or send us a message and we will recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Kuwait and I'd like a website. Can you tell me which package fits?",
    faq: [
      { q: "How long does it take to build a website in Kuwait?", a: "A business site with a few pages usually takes two to four weeks once your text and photos are ready. Bilingual sites with bookings or many service pages take longer. You receive a written timeline before we begin." },
      { q: "Do you write the Arabic or just translate it?", a: "We write it. Our team works in Arabic and English, and we ask you to review Kuwaiti wording and tone before launch so the site sounds like your brand, not a translation." },
      { q: "Can the website take KNET payments?", a: "A website can link to an online store or payment page that accepts KNET, cards and Apple Pay, depending on the payment provider you use. For full online stores, see our ecommerce page; we check which providers your business can use before building checkout." },
      { q: "Will customers be able to reach me on WhatsApp from the site?", a: "Yes. Every page can carry a WhatsApp button with a ready message, and we track which pages bring the most chats." },
      OWN,
      { q: "Who owns the website after launch?", a: "You do. The domain, hosting and content are in your name with all logins handed over. If you prefer, we keep handling updates and hosting." },
    ],
    links: [
      { href: "/ecommerce-website-kuwait", n: "Ecommerce and Shopify stores in Kuwait", l: "Stores with KNET, cards, Apple Pay and cash on delivery." },
      { href: "/seo-agency-kuwait", n: "SEO agency in Kuwait", l: "Get found on Google, Maps and AI search." },
      ...COMMON_LINKS,
      { href: "/services/websites", n: "Website services", l: "How MK7 plans, designs and builds websites." },
    ],
  },

  "seo-agency-kuwait": {
    path: "/seo-agency-kuwait",
    title: "SEO Agency in Kuwait: Google, Maps & AI Search",
    description:
      "SEO for Kuwait businesses: Google Business Profile and Maps, Arabic and English pages, technical fixes and visibility in AI answers, by MK7 Media.",
    eyebrow: "SEO · Kuwait",
    lede: "SEO for businesses in Kuwait: appear on Google, in Google Maps and in AI answers when people search for what you offer, in Arabic and in English.",
    svcName: "SEO in Kuwait",
    svcType: "Search engine optimisation",
    h: {
      h1: ["SEO agency", { t: "for Kuwait.", accent: true }],
      intro: ["Instagram gets attention.", "Google gets the decision."],
      get: ["What SEO in Kuwait", { t: "includes.", accent: true }],
      steps: ["How we work", { t: "on your SEO.", accent: true }],
      pricing: ["How much does SEO", "cost in Kuwait?"],
      faq: ["SEO in Kuwait,", { t: "answered.", accent: true }],
      closer: ["Let's get you found", { t: "across Kuwait.", accent: true }],
    },
    intro: [
      "Social media gets a lot of attention in Kuwait, but when people need something specific they still search. A family looking for a dentist in Jabriya, a company comparing office fit-out contractors, a parent searching for a tutor in Salwa: they type it into Google, check Google Maps and, more and more, ask ChatGPT or Google's AI answers. Many of those searches are in Arabic, and many businesses never built pages for them.",
      "We focus on what moves those results. A complete, active Google Business Profile for every branch. Service and area pages written for real Kuwait searches in Arabic and English. Technical fixes so Google can crawl your site properly. Clear, consistent facts that AI assistants can quote. And reporting on calls, chats and bookings that came from search, not a list of keywords.",
      REMOTE,
    ],
    get: [
      { n: "Google Business Profile and Maps", l: "Categories, services, photos, posts and replies to reviews for each branch, so you show up in the Maps results around Kuwait City, Hawalli, Farwaniya and beyond." },
      { n: "Arabic search pages", l: "Pages for the Arabic searches your competitors ignore, written naturally, plus English pages where your customers search in English." },
      { n: "Technical SEO", l: "Speed, mobile layout, indexing, redirects, sitemaps and schema checked and fixed, with Search Console in your name." },
      { n: "AI search visibility", l: "Facts, FAQs and structured data that help ChatGPT, Gemini, Copilot and Google's AI answers describe your business correctly." },
      { n: "Helpful content", l: "Guides that answer the questions customers ask before choosing, linked to the right service pages." },
      { n: "Monthly report", l: "Rankings, Maps views, calls, WhatsApp clicks and form leads from search, in plain words." },
    ],
    bizIntro:
      "SEO pays off most for businesses people look for by service or area: clinics, restaurants, contractors and AC companies, institutes, salons, real estate offices and online stores across Kuwait's governorates.",
    pricing:
      "Our SEO pricing is published and the same in every country: a one-time setup and then a monthly fee, in US dollars. SEO builds over months, so we set expectations before you start.",
    plans: seoPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Kuwait and I'd like help with SEO.",
    faq: [
      { q: "How long before SEO shows results in Kuwait?", a: "Google Business Profile and technical fixes can show changes within a few weeks. Service pages usually need three to six months to rank for competitive searches. Many Arabic searches in Kuwait have little competition, which helps, but no one can promise a position." },
      { q: "Are Arabic pages worth it for SEO in Kuwait?", a: "Usually yes. Many customers search in Arabic, and far fewer businesses have good Arabic pages, so they can rank faster. We check search demand in each language before writing." },
      { q: "How do I appear in Google Maps in Kuwait?", a: "A verified Business Profile in the right category, accurate address or service area, real photos, regular posts, steady genuine reviews with replies, and a website that matches the profile. We set these up and keep them active." },
      { q: "Can you get my business mentioned by ChatGPT?", a: "We can make it more likely. AI assistants rely on clear facts from your site, your Business Profile, directories and reviews. We publish those facts in a structured way and keep them consistent." },
      OWN,
      { q: "Do you guarantee first place on Google?", a: "No. Nobody controls Google's rankings, and guarantees are a warning sign. We commit to the work, transparent reporting and honest advice." },
    ],
    links: [
      { href: "/website-design-kuwait", n: "Website design in Kuwait", l: "A fast bilingual site gives SEO a strong base." },
      { href: "/google-ads-agency-kuwait", n: "Google Ads agency in Kuwait", l: "Paid search while organic rankings grow." },
      ...COMMON_LINKS,
      { href: "/services/seo", n: "SEO services", l: "How MK7 approaches Google, Maps and AI search." },
    ],
  },

  "social-media-marketing-kuwait": {
    path: "/social-media-marketing-kuwait",
    title: "Social Media Marketing in Kuwait: Instagram, Snap, TikTok",
    description:
      "Social media management for Kuwait brands: Instagram, Snapchat and TikTok content in Arabic and English, DMs answered and campaigns timed to Kuwait's calendar.",
    eyebrow: "Social media · Kuwait",
    lede: "Content and community management for brands in Kuwait on Instagram, Snapchat and TikTok, in Arabic and English, with DMs answered fast and campaigns timed to Ramadan, National Day and White Friday.",
    svcName: "Social media marketing in Kuwait",
    svcType: "Social media management",
    h: {
      h1: ["Social media marketing", { t: "for Kuwait brands.", accent: true }],
      intro: ["In Kuwait, many sales", "start in the DMs."],
      get: ["What social media", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your accounts.", accent: true }],
      pricing: ["How much does social media", "management cost in Kuwait?"],
      faq: ["Social media in Kuwait,", { t: "answered.", accent: true }],
      closer: ["Let's make your page", { t: "the one they message.", accent: true }],
    },
    intro: [
      "Kuwait has a strong Instagram business culture. Home kitchens, abaya designers, perfume brands and clinics have built loyal followings on Instagram and Snapchat, and customers often order straight from a direct message. That makes your feed your storefront and your inbox your checkout. A feed that looks tired, or messages that wait hours for a reply, cost you orders you never hear about.",
      "We plan and produce content that looks premium and sounds like Kuwait: short videos, photos and stories in Arabic, English or both. The calendar follows Kuwait: Ramadan and Eid, National Day on 25 February and Liberation Day on 26 February, White Friday, back to school and the busy weekends. We also reply to comments and DMs, and hand real buying conversations to your team so none are lost.",
      REMOTE,
    ],
    get: [
      { n: "A monthly content plan", l: "Posts, Reels, Snaps and stories planned a month ahead around your offers and Kuwait's calendar, approved by you first." },
      { n: "Arabic and English captions", l: "Written by people fluent in both, reviewed with you for Kuwaiti tone." },
      { n: "Instagram, Snapchat and TikTok", l: "Each platform gets the format it rewards instead of one post copied everywhere." },
      { n: "DMs and comments handled", l: "Fast replies to common questions, with buying conversations passed to your team on WhatsApp." },
      { n: "Paid reach when it counts", l: "Your best posts turned into proper ads aimed at the right people in Kuwait, not a random boost." },
      { n: "Monthly report", l: "Reach, followers, DMs and the posts that brought enquiries, with what changes next month." },
    ],
    bizIntro:
      "Social media matters most for brands chosen by look, taste and reputation: restaurants and home kitchens, salons and clinics, abaya, fashion, perfume and jewellery labels, events and real estate.",
    pricing:
      "Our social media management price is published and the same in every country, in US dollars per month. Video content packages are priced separately, and ad budgets for paid reach are paid directly to the platforms.",
    plans: socialPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in Kuwait and I'd like help with social media management.",
    faq: [
      { q: "Which social platforms matter most in Kuwait?", a: "Instagram is central for most consumer businesses, Snapchat is very strong with Kuwaiti audiences, and TikTok keeps growing. B2B firms often add LinkedIn. We recommend the two or three that match your customers." },
      { q: "Can you answer our Instagram DMs?", a: "Yes. We reply to common questions in your brand's tone and pass serious orders to your team, usually on WhatsApp, so nothing is missed." },
      { q: "Do you shoot content in Kuwait?", a: "Our team is in Beirut, so we usually work with footage you or a local photographer shoot, using a shot list we prepare. We edit, write and schedule everything. For bigger shoots we can brief a crew in Kuwait." },
      { q: "Should we post in Arabic or English?", a: "That depends on who buys from you. Many Kuwait brands lead in Arabic with English for part of the audience, or post in both. We look at your followers and buyers and test what brings more DMs." },
      OWN,
      { q: "How fast will social media bring results?", a: "A consistent, better-looking feed and quicker replies usually show within the first two months. Follower and sales growth takes longer and normally needs some paid reach." },
    ],
    links: [
      { href: "/meta-ads-agency-kuwait", n: "Meta ads agency for Kuwait brands", l: "Turn your best content into ads that bring orders." },
      { href: "/whatsapp-marketing-kuwait", n: "WhatsApp marketing in Kuwait", l: "Reply to and track the orders your content brings." },
      { href: "/marketing-agency/kuwait", n: "Marketing agency for Kuwait", l: "Everything MK7 does for businesses in Kuwait." },
      { href: "/services/content-social", n: "Content and social services", l: "How MK7 plans and produces social content." },
    ],
  },

  "google-ads-agency-kuwait": {
    path: "/google-ads-agency-kuwait",
    title: "Google Ads Agency in Kuwait: PPC Management",
    description:
      "Google Ads management for Kuwait businesses: Search, Maps, YouTube and Performance Max campaigns in Arabic and English, tracked to calls, chats and sales.",
    eyebrow: "Google Ads · Kuwait",
    lede: "Google Ads for businesses in Kuwait that want calls, WhatsApp chats and orders from people already searching, with every dinar of spend tracked to a result.",
    svcName: "Google Ads management in Kuwait",
    svcType: "Pay per click advertising",
    h: {
      h1: ["Google Ads agency", { t: "for Kuwait.", accent: true }],
      intro: ["Be first when Kuwait", "searches for you."],
      get: ["What Google Ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your campaigns.", accent: true }],
      pricing: ["How much do Google Ads", "cost in Kuwait?"],
      faq: ["Google Ads in Kuwait,", { t: "answered.", accent: true }],
      closer: ["Let's turn searches", { t: "into customers.", accent: true }],
    },
    intro: [
      "Google Ads put your business at the top when someone in Kuwait searches for exactly what you sell: an AC repair before summer, a dental clinic in Hawalli, a moving company, an English institute, a car lease. These searches come from people ready to act, so the goal is to win the profitable ones and stop paying for clicks that never turn into customers, such as job seekers or searches from outside Kuwait.",
      "We build campaigns with tight keyword lists in Arabic and English, targeting set to the areas you serve, call and WhatsApp assets, and landing pages that match each ad. Every campaign is tracked to real outcomes: calls, WhatsApp chats, forms and orders. Budgets and search terms are reviewed every week and moved toward what brings customers.",
      REMOTE,
    ],
    get: [
      { n: "Search campaigns", l: "Ads on high-intent searches, with negative keywords that block job seekers, students and irrelevant clicks." },
      { n: "Maps and local", l: "Location and call assets that bring nearby customers to your branch or phone." },
      { n: "Performance Max and Shopping", l: "Product feeds and Performance Max campaigns for online stores, optimised for orders." },
      { n: "YouTube", l: "Video ads for launches and seasonal campaigns, targeted to viewers in Kuwait." },
      { n: "Conversion tracking", l: "Calls, WhatsApp clicks, forms and purchases tracked in Google Ads and Analytics so bidding learns from real customers." },
      { n: "Weekly optimisation", l: "Search terms, bids and budgets reviewed weekly, with a monthly report on cost per lead and cost per sale." },
    ],
    bizIntro:
      "Google Ads suits services people search for when they need them: clinics, AC and maintenance companies, legal and B2B services, institutes, car services, real estate and online stores.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. Your ad budget is separate and paid directly to Google. We set the starting budget from real search volume in Kuwait.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Google" }),
    waText: "Hi MK7, I'm in Kuwait and I'd like help with Google Ads.",
    faq: [
      { q: "How much should I spend on Google Ads in Kuwait?", a: "It depends on how many people search for your service each month and what a customer is worth to you. We check real search volume in Kuwait, suggest a starting budget that gathers enough data within a few weeks, and raise it only while the cost per customer holds." },
      { q: "Should my Google Ads be in Arabic or English?", a: "Usually both, in separate ad groups. Kuwait has many English-speaking residents, while Arabic searches can cost less per click. Splitting them shows which brings better customers." },
      { q: "Can Google Ads bring WhatsApp leads?", a: "Yes. Ads can send people to a landing page with a WhatsApp button, and we track those clicks as conversions so Google learns which searches bring chats." },
      { q: "Google Ads or Instagram ads for a Kuwait business?", a: "Google reaches people already searching; Instagram and Snapchat create demand among people who are not searching yet. Urgent services suit Google; visual products and offers often suit Meta and Snapchat. Many businesses use both." },
      OWN,
      { q: "Who owns the Google Ads account?", a: "You do. We create it in your name or work in your existing one, and you keep full access and history if you ever leave." },
    ],
    links: [
      { href: "/meta-ads-agency-kuwait", n: "Meta ads agency for Kuwait brands", l: "Instagram and Facebook ads alongside search." },
      { href: "/seo-agency-kuwait", n: "SEO agency in Kuwait", l: "Rankings that keep working without daily spend." },
      { href: "/marketing-agency/kuwait", n: "Marketing agency for Kuwait", l: "Everything MK7 does for businesses in Kuwait." },
      { href: "/services/google-ads", n: "Google Ads services", l: "How MK7 plans and manages Google campaigns." },
    ],
  },

  "ecommerce-website-kuwait": {
    path: "/ecommerce-website-kuwait",
    title: "Ecommerce Website & Shopify Store Development in Kuwait",
    description:
      "Online stores for Kuwait brands: Shopify and ecommerce sites in Arabic and English with KNET, cards, Apple Pay, cash on delivery and WhatsApp orders, by MK7 Media.",
    eyebrow: "Ecommerce · Kuwait",
    lede: "Online stores for brands in Kuwait, on Shopify or a custom build, in Arabic and English, with KNET at checkout and WhatsApp for the questions shoppers ask before they buy.",
    svcName: "Ecommerce website development in Kuwait",
    svcType: "Ecommerce website and Shopify development",
    h: {
      h1: ["Ecommerce stores", { t: "for Kuwait brands.", accent: true }],
      intro: ["From Instagram orders", "to a real online store."],
      get: ["What your online", { t: "store includes.", accent: true }],
      steps: ["How we build", { t: "your store.", accent: true }],
      pricing: ["How much does an online", "store cost in Kuwait?"],
      faq: ["Online stores in Kuwait,", { t: "answered.", accent: true }],
      closer: ["Let's move your orders", { t: "out of the DMs.", accent: true }],
    },
    intro: [
      "Many Kuwait brands start by taking orders in Instagram DMs and WhatsApp, then hit a limit: messages pile up, stock gets confused and payments are chased by hand. An online store fixes that, as long as it matches how Kuwait shops. That means KNET at checkout next to cards and Apple Pay, clear prices in Kuwaiti dinars, delivery times people can trust and a WhatsApp button for the questions buyers still want to ask.",
      "We build stores that do all of that. Most brands are best on Shopify, which is reliable and easy for your team; some need a custom build. Plan payments early: Shopify Payments is not offered to businesses in Kuwait, so stores connect a payment gateway that supports KNET and cards, and we check which providers your business qualifies for before building checkout. Kuwait has no VAT, which keeps pricing simple.",
      REMOTE,
    ],
    get: [
      { n: "Shopify or custom build", l: "Shopify for most brands; a custom build when your products or workflow need it. Either way, the store is yours." },
      { n: "KNET, cards and Apple Pay", l: "Checkout through a payment gateway that supports KNET and cards, Apple Pay where supported, and cash on delivery if you offer it." },
      { n: "Arabic and English store", l: "Product pages, checkout and order emails in both languages with proper right to left layout." },
      { n: "Delivery and WhatsApp", l: "Delivery areas, fees and times across the governorates, plus a WhatsApp button on product pages." },
      { n: "Tracking for ads", l: "Meta pixel and Conversions API, Snapchat and TikTok pixels, Google Analytics and Ads conversions, so ads learn from real orders." },
      { n: "Training and handover", l: "Your team learns to add products, handle orders and run offers, with every login in your name." },
    ],
    bizIntro:
      "We build stores for abaya and fashion labels, perfume and oud, sweets and home kitchens with delivery, jewellery, beauty, gifts and home businesses moving off Instagram. One example is mkatelier.club, our own brand.",
    pricing:
      "Our store packages are the same in every country, priced in US dollars, and depend on the size of your catalog. Shopify's monthly plan and payment gateway fees are paid by you directly. Choose the package that fits or ask us to recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in Kuwait and I'd like an online store. Can you tell me which package fits?",
    faq: [
      { q: "Can a Shopify store accept KNET?", a: "Yes, through a third-party payment gateway that supports KNET. Shopify Payments itself is not offered in Kuwait. We confirm which gateways your business can use and connect one before launch." },
      { q: "Should I offer cash on delivery in Kuwait?", a: "Many Kuwait stores do, especially for first orders. It can raise sales but adds failed deliveries. Confirming each cash order on WhatsApp before dispatch reduces that a lot, and we can set it up." },
      { q: "Do I need a licence to sell online in Kuwait?", a: "Selling as a business normally requires the right commercial licence, and payment gateways ask for your documents before approving you. Rules change, so confirm your case with the Ministry of Commerce and Industry. We build the store; licensing stays with you." },
      { q: "How long does it take to build an online store?", a: "A Shopify store with a moderate catalog usually takes three to five weeks once products, photos and payment approval are ready. Gateway approval can take longer than the build, so start it first." },
      OWN,
      { q: "Can you run ads for the store after launch?", a: "Yes. We run Meta, Snapchat, TikTok and Google ads for Kuwait stores, tracked to real orders, including orders confirmed in WhatsApp or DMs." },
    ],
    links: [
      { href: "/website-design-kuwait", n: "Website design in Kuwait", l: "Business websites without a store." },
      { href: "/blog/instagram-to-online-store-kuwait", n: "From Instagram orders to an online store in Kuwait", l: "When to move, KNET payments, delivery and keeping WhatsApp." },
      { href: "/whatsapp-marketing-kuwait", n: "WhatsApp marketing in Kuwait", l: "Confirm orders and answer shoppers on WhatsApp." },
      ...COMMON_LINKS,
      { href: "/services/shopify-development", n: "Shopify development", l: "How MK7 builds and launches Shopify stores." },
    ],
  },

  "whatsapp-marketing-kuwait": {
    path: "/whatsapp-marketing-kuwait",
    title: "WhatsApp Marketing in Kuwait: Business API & Chatbots",
    description:
      "WhatsApp marketing for Kuwait businesses: WhatsApp Business Platform, click-to-WhatsApp ads, Arabic and English chatbots and tracking of DM sales, by MK7 Media.",
    eyebrow: "WhatsApp marketing · Kuwait",
    lede: "In Kuwait, orders often close in a chat. We set up the official WhatsApp Business Platform, ads that open a conversation, Arabic and English chatbots and tracking that shows which ad brought each sale.",
    svcName: "WhatsApp marketing in Kuwait",
    svcType: "WhatsApp marketing and automation",
    h: {
      h1: ["WhatsApp marketing", { t: "for Kuwait businesses.", accent: true }],
      intro: ["The order is placed", "in the chat."],
      get: ["What WhatsApp", { t: "marketing includes.", accent: true }],
      steps: ["How we set up", { t: "your WhatsApp.", accent: true }],
      pricing: ["How much does WhatsApp", "marketing cost in Kuwait?"],
      faq: ["WhatsApp marketing in Kuwait,", { t: "answered.", accent: true }],
      closer: ["Let's make every chat", { t: "an order.", accent: true }],
    },
    intro: [
      "For many Kuwait businesses, WhatsApp and Instagram DMs are the real checkout. A customer sees a post or an ad, asks about size, flavour, price or delivery, and orders in the chat. When replies are slow or chats are split across staff phones, orders slip away. And because the sale happens in a chat, ad platforms never see it, so budgets get judged on clicks instead of orders.",
      "We fix both sides. We set up the official WhatsApp Business Platform with a verified profile, a shared inbox for your team, quick replies and an Arabic and English chatbot that answers common questions and hands buyers to a person. Click-to-WhatsApp ads on Instagram and Facebook bring new chats, and our Meta approved app reports chats that turn into sales back to Meta, so your ads learn who actually buys. Marketing messages go only to customers who opted in, as WhatsApp's rules and Kuwait's data privacy regulation expect.",
      REMOTE,
    ],
    get: [
      { n: "WhatsApp Business Platform", l: "Official API setup, business verification and display name approval, in your own Meta account." },
      { n: "Shared team inbox", l: "Several staff answer from one number, with chats assigned and labelled, never stuck on one phone." },
      { n: "Arabic and English chatbot", l: "Instant answers on prices, menus, branches, delivery and opening hours, then a handover to your team." },
      { n: "Click-to-WhatsApp ads", l: "Instagram and Facebook ads that open a chat with a ready message, aimed at likely buyers in Kuwait." },
      { n: "DM sales tracked", l: "Our Meta approved app sends confirmed chat sales back to Meta, so you see cost per order, not just cost per message." },
      { n: "Opt-in broadcasts", l: "Offers and reminders sent with approved templates only to customers who agreed to receive them." },
    ],
    bizIntro:
      "WhatsApp marketing fits any business that sells or books in chat: restaurants and home kitchens, clinics and salons, Instagram stores, real estate offices, car services and institutes.",
    pricing:
      "Setup and management are quoted after a short call, because the work depends on your team size, chat volume and whether you need a chatbot. Meta charges WhatsApp conversation fees separately, paid directly to Meta. Click-to-WhatsApp ads use our published monthly ads management fee.",
    faq: [
      { q: "What is the difference between the WhatsApp Business app and the Business Platform?", a: "The free app works on one phone and suits a very small team. The Business Platform (the API) lets several people answer from one number, connects chatbots and CRMs and sends approved template messages. Most growing Kuwait businesses need the Platform." },
      { q: "Can the chatbot answer in Arabic?", a: "Yes. It replies in Arabic or English depending on how the customer writes, and passes anything it cannot answer to your team." },
      { q: "Can I broadcast offers to all my customers?", a: "Only to customers who agreed to receive them. WhatsApp requires opt-in for marketing messages and restricts numbers that spam, and Kuwait's data privacy regulation expects consent for this kind of use. We set up opt-in collection properly." },
      { q: "How can I tell which ad brought a WhatsApp or DM order?", a: "Usually you cannot, because the sale happens inside the chat. Our Meta approved app links each chat to the ad that started it and reports confirmed sales back to Meta, so you can see which ads pay for themselves." },
      OWN,
      { q: "Will WhatsApp block my number?", a: "Numbers get restricted for spam, such as messaging people who never opted in or getting many blocks. Using approved templates and messaging only opted-in customers keeps your number safe." },
    ],
    links: [
      { href: "/meta-ads-agency-kuwait", n: "Meta ads agency for Kuwait brands", l: "Click-to-WhatsApp ads that bring buying chats." },
      { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales from Meta ads", l: "Which ad did each WhatsApp buyer come from?" },
      { href: "/marketing-agency/kuwait", n: "Marketing agency for Kuwait", l: "Everything MK7 does for businesses in Kuwait." },
      { href: "/services/whatsapp-automation", n: "WhatsApp automation", l: "How MK7 builds WhatsApp chatbots and flows." },
    ],
  },
};
