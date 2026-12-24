import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, priceNotes } from "@/lib/prices";

/* US service pages (2026-12-24), English only, American spelling. Same template as the Gulf and Cyprus pages (components/site/dubai-service.tsx).
   Existing hand-built /industries/home-services-usa is kept and linked.
   Rules: MK7 has no office in the US (say so), no client names or numbers, published USD prices from lib/prices.ts only.
   Facts used (same as the vetted /marketing-agency/usa hub): sales tax varies by state (check with your accountant);
   CAN-SPAM for email; TCPA needs consent for marketing texts (get written consent, take legal advice); CCPA and CPRA in California;
   Shopify Payments is available; Google Local Services Ads exist for home services; Google Business Profile and reviews drive local leads;
   Meta and Google are the main paid channels. Beirut is 7 hours ahead of New York and 10 ahead of Los Angeles for most of the year. */

export const USA_PAGES = [
  { href: "/marketing-agency/usa", name: "Marketing agency in the US" },
  { href: "/industries/home-services-usa", name: "Marketing for US home service businesses" },
  { href: "/website-design-usa", name: "Website design in the US" },
  { href: "/seo-agency-usa", name: "SEO agency in the US" },
  { href: "/google-ads-agency-usa", name: "Google Ads agency in the US" },
  { href: "/meta-ads-agency-usa", name: "Meta ads agency in the US" },
  { href: "/crm-automation-usa", name: "CRM and lead follow-up automation in the US" },
];

export const USA_BUSINESSES = [
  "Home services: HVAC, plumbing, roofing and cleaning",
  "Contractors, landscapers and pest control",
  "Med spas, dentists and clinics",
  "Law firms and accounting practices",
  "Real estate agents and teams",
  "Salons, gyms and wellness studios",
  "Auto repair and detailing",
  "Ecommerce and Shopify brands",
  "Coaches, consultants and training providers",
  "Restaurants and local retail",
];

export const USA_AREA: ServiceArea = {
  city: "New York",
  country: "United States",
  hub: { href: "/marketing-agency/usa", name: "Marketing agency for the US" },
  pages: USA_PAGES,
  businesses: USA_BUSINESSES,
  inPlace: "in the US",
  langs: "English",
};

const REMOTE =
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We have no office in the US and we say so plainly. We work remotely with businesses in New York, Los Angeles, Miami, Austin, Chicago and across the country, inside accounts you own, on video calls, by email and on WhatsApp. Beirut is 7 hours ahead of New York and 10 hours ahead of Los Angeles for most of the year. Our mornings overlap with US East Coast business hours, and we schedule calls in your time zone. We do not offer 24/7 support, and on the West Coast we agree fixed call times and keep you updated in writing.";

const OWN = {
  q: "Can an agency based in Lebanon work for a business in the US?",
  a: "Yes. Websites, ads, SEO and CRM setup all run online, so the team does not need to be in your city. Accounts stay in your name, and we meet on video calls and reply by email or WhatsApp. Beirut is 7 hours ahead of New York and 10 hours ahead of Los Angeles for most of the year, so we schedule calls in your time zone and work asynchronously in between. We do not promise round the clock coverage.",
};

const COMMON_LINKS = [
  { href: "/marketing-agency/usa", n: "Marketing agency for the US", l: "Everything MK7 does for businesses in the US." },
  { href: "/industries/home-services-usa", n: "Marketing for US home service businesses", l: "Ads, Google and instant follow-up for the trades." },
  { href: "/blog/hiring-a-marketing-agency-usa", n: "How to choose a marketing agency for a US small business", l: "What to measure, account ownership, contracts and red flags." },
];

export const USA: Record<string, DubaiPage> = {
  "website-design-usa": {
    path: "/website-design-usa",
    title: "Website Design in the US: Sites That Turn Visits Into Calls",
    description:
      "Website design for US local service businesses and ecommerce brands: fast mobile sites with click to call, quote forms and tracking, by MK7 Media.",
    eyebrow: "Website design · US",
    lede: "Websites for US local service businesses and brands that load fast on a phone, make calling or booking the obvious next step, and show you which visits turned into leads.",
    svcName: "Website design in the US",
    svcType: "Website design and development",
    h: {
      h1: ["Website design", { t: "for US businesses.", accent: true }],
      intro: ["When someone needs you now,", "your site has seconds."],
      get: ["What your US", { t: "website includes.", accent: true }],
      steps: ["How we build", { t: "your site.", accent: true }],
      pricing: ["How much does a website", "cost in the US?"],
      faq: ["Website design in the US,", { t: "answered.", accent: true }],
      closer: ["Let's build a site", { t: "that books jobs.", accent: true }],
    },
    intro: [
      "Most people who need a plumber, a dentist or a lawyer search on a phone, tap two or three results and contact whoever makes it easiest. If your site is slow, buries the phone number or makes someone fill in a long form, they call the next business on the list. The site is often where a lead is won or lost.",
      "We build websites for small and mid-size US businesses around that moment: a tap to call button that follows the visitor, a short quote or booking form, reviews and service area shown up front, and fast pages. Every form and call is tracked, so you can see which ones bring leads. A privacy page and, where it applies, a California privacy notice (CCPA and CPRA) are included in the setup.",
      REMOTE,
    ],
    get: [
      { n: "Tap to call and short forms", l: "A call button that stays on screen on mobile and a quote or booking form with only the fields you need." },
      { n: "Fast on a phone", l: "Lightweight pages that load quickly, because most local searches start on a phone." },
      { n: "Reviews and trust up front", l: "Google reviews, licenses, service areas and before and after photos placed where visitors decide." },
      { n: "Lead tracking", l: "Calls, forms and texts counted in Google Analytics and your ad accounts, so you know what each source brings." },
      { n: "Google and AI search ready", l: "Titles, headings, schema markup and a sitemap, connected to Search Console, so Google and AI assistants understand your services and areas." },
      { n: "Yours to keep", l: "Domain, hosting and every login in your name, with a short training so your team can edit text and photos." },
    ],
    bizIntro:
      "We build sites for home service companies, contractors, med spas and clinics, law firms, real estate agents, local retail and ecommerce brands.",
    pricing:
      "Our website packages are published, priced in US dollars and the same in every country we work in. Because our team is in Beirut and we carry no New York or Los Angeles office, our fees are often lower than a local agency's. Choose the package that fits, or send us a message and we will recommend one.",
    plans: websitePlans(),
    priceNotes: priceNotes("en", { which: true }),
    waText: "Hi MK7, I'm in the US and I'd like a website. Can you tell me which package fits?",
    faq: [
      { q: "How much does a website cost in the US?", a: "Our packages are published above in US dollars and are the same in every country. The price depends on the number of pages and any booking or store features. Domain and hosting costs are paid by you directly." },
      { q: "Will the site help me get calls?", a: "That is the design goal. Click to call, short forms and fast pages all help, and we track calls and forms so you can see what works. We cannot promise a number of leads, because that also depends on your market and traffic." },
      { q: "Do I need a privacy policy?", a: "Yes, and businesses with California customers may need to follow CCPA and CPRA. We set up the privacy page and notice, but we are not lawyers, so have your own attorney check the wording." },
      { q: "How long does it take to build a website?", a: "A business website usually takes two to four weeks once we have your content and photos. Larger sites take longer, and we give you a timeline before we start." },
      OWN,
      { q: "Can you connect the site to my CRM?", a: "Yes. Forms and calls can feed straight into a CRM with instant follow-up, which is what our CRM automation work covers." },
    ],
    links: [
      { href: "/seo-agency-usa", n: "SEO agency in the US", l: "Get the new site found on Google." },
      { href: "/crm-automation-usa", n: "CRM and lead follow-up in the US", l: "Reply to every lead in minutes." },
      ...COMMON_LINKS,
      { href: "/services/websites", n: "Websites", l: "How MK7 designs and builds websites." },
    ],
  },
  "seo-agency-usa": {
    path: "/seo-agency-usa",
    title: "SEO Agency in the US: Local SEO, Google Maps & AI Search",
    description:
      "SEO for US local service businesses: Google Business Profile, reviews, city and service pages, technical fixes and AI search visibility, by MK7 Media.",
    eyebrow: "SEO · US",
    lede: "Local SEO for US service businesses and brands: show up in Google Maps and search when people nearby need what you do, with honest timelines and plain monthly reports.",
    svcName: "SEO in the US",
    svcType: "Search engine optimization",
    h: {
      h1: ["SEO agency", { t: "for US businesses.", accent: true }],
      intro: ["Be in the map pack", "when they search."],
      get: ["What SEO", { t: "work includes.", accent: true }],
      steps: ["How we grow", { t: "your search traffic.", accent: true }],
      pricing: ["How much does SEO", "cost in the US?"],
      faq: ["SEO in the US,", { t: "answered.", accent: true }],
      closer: ["Let's get you found", { t: "near you.", accent: true }],
    },
    intro: [
      "For most local businesses in the US, Google Business Profile and reviews drive more leads than the website itself. People search \"roof repair near me\" or \"med spa in Austin\", look at the map listings, compare star ratings and call. The business with a complete profile, fresh reviews and a site that backs it up usually gets the call.",
      "Our SEO work covers Google Business Profile setup and posting, a plan for earning more reviews the right way, city and service pages that match how people search, technical fixes, and guides for the questions buyers ask first. We also make your business easy for AI assistants like ChatGPT and Gemini to describe correctly. We do not promise a ranking or a number of leads.",
      REMOTE,
    ],
    get: [
      { n: "Google Business Profile", l: "Categories, services, service areas, photos, Q and A and posts set up properly for each location." },
      { n: "Review plan", l: "A simple way to ask happy customers for reviews and reply to every one. We never buy or fake reviews." },
      { n: "City and service pages", l: "Pages for each service and area you cover, written for real search terms rather than duplicated from town to town." },
      { n: "Technical SEO", l: "Speed, mobile layout, indexing, redirects, sitemaps and schema checked and fixed, with Search Console in your name." },
      { n: "AI search visibility", l: "Clear facts, FAQs and structured data that help AI assistants describe your business correctly." },
      { n: "Monthly report", l: "Map and search visibility, calls, form leads and what we do next, in plain words." },
    ],
    bizIntro:
      "SEO pays off most for businesses people search for by service and city: home services, contractors, med spas and clinics, law firms, real estate agents, and ecommerce stores with a real catalog.",
    pricing:
      "Our SEO pricing is published and the same in every country: a one-time setup and then a monthly fee, in US dollars. Our team is in Beirut, so we do not carry a big city office. SEO builds over months, so we agree what to expect before you start.",
    plans: seoPlans(),
    priceNotes: priceNotes(),
    waText: "Hi MK7, I'm in the US and I'd like help with SEO.",
    faq: [
      { q: "How long does local SEO take?", a: "Profile fixes can show an effect within weeks. Ranking new pages usually takes three to six months, longer in crowded cities and sectors. We never guarantee a position on Google." },
      { q: "Are reviews really that important?", a: "For local searches, yes. Review count, rating and recency influence both clicks and rankings. We help you ask for reviews in a way that follows Google's rules and reply to them properly." },
      { q: "Can SEO work in a big city?", a: "Yes, but it is competitive. We target narrower services and neighborhoods first, where a smaller business can win, and widen from there." },
      { q: "Should I use SEO or Google Local Services Ads?", a: "They do different jobs. Local Services Ads suit many home services and bring leads quickly while you pay, SEO builds slowly and keeps working. We help you split the budget." },
      OWN,
      { q: "Do you handle multiple locations?", a: "Yes. Each location gets its own profile, page and review plan, so none of them competes with another." },
    ],
    links: [
      { href: "/website-design-usa", n: "Website design in the US", l: "A fast site is the base for SEO." },
      { href: "/google-ads-agency-usa", n: "Google Ads agency in the US", l: "Paid search and Local Services Ads while SEO builds." },
      ...COMMON_LINKS,
      { href: "/services/seo", n: "SEO services", l: "How MK7 approaches SEO and AI search." },
    ],
  },
  "google-ads-agency-usa": {
    path: "/google-ads-agency-usa",
    title: "Google Ads Agency in the US: Search, LSA & Shopping",
    description:
      "Google Ads for US local service businesses and ecommerce brands: search, Local Services Ads and Shopping tracked to calls and booked jobs, by MK7 Media.",
    eyebrow: "Google Ads · US",
    lede: "Google Ads for US businesses that want booked jobs, not just clicks: campaigns built for people ready to call, with calls and forms tracked back to the ad.",
    svcName: "Google Ads management in the US",
    svcType: "Search engine marketing",
    h: {
      h1: ["Google Ads agency", { t: "for US businesses.", accent: true }],
      intro: ["The call goes to whoever", "shows up first."],
      get: ["What Google Ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your campaigns.", accent: true }],
      pricing: ["How much do Google Ads", "cost in the US?"],
      faq: ["Google Ads in the US,", { t: "answered.", accent: true }],
      closer: ["Let's turn searches", { t: "into booked jobs.", accent: true }],
    },
    intro: [
      "When a pipe bursts or a tooth hurts, people search, call the first business that looks credible and often do not call a second. Google Ads puts you at the top at that moment, but in the US it also sends a lot of money to the wrong clicks: searches for jobs, DIY tips and services you do not offer, or calls from outside your area.",
      "We build Google campaigns around high intent searches in your service area, add negative keywords from day one, and track calls and forms so the account learns from real leads. For home services we can also help set up Google Local Services Ads alongside search, and for ecommerce brands we run Shopping and Performance Max when the product feed supports it. We report cost per lead and per booked job, and we tell you when a keyword is not worth it.",
      REMOTE,
    ],
    get: [
      { n: "Search campaigns", l: "High intent keywords for your services and areas, with negative keywords that block wasted clicks and job seekers." },
      { n: "Call tracking and call ads", l: "Calls from ads counted and tied to the keyword that produced them, so you see which searches ring the phone." },
      { n: "Local Services Ads support", l: "Help with the setup and upkeep of Local Services Ads for home services where they are available, next to search." },
      { n: "Shopping and Performance Max", l: "Product campaigns for online stores, only when your feed and margins support them." },
      { n: "Lead and sale tracking", l: "Forms, calls and purchases tracked in accounts you own, so Google learns from real customers." },
      { n: "Monthly report", l: "Spend, calls, leads, cost per result and the search terms that worked, in plain words." },
    ],
    bizIntro:
      "Google Ads works best for services people search for in an emergency or with intent to book: home services, contractors, med spas and clinics, law firms, real estate teams and ecommerce brands.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. The ad budget is separate and paid directly to Google from your own account. Click prices can be high in trades and legal services, so we suggest a starting budget after checking your keywords and area.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Google" }),
    waText: "Hi MK7, I'm in the US and I'd like help with Google Ads.",
    faq: [
      { q: "How much should I spend on Google Ads in the US?", a: "You pay our monthly management fee, published above, plus your ad budget paid directly to Google. Click prices depend on the keyword and city, and can be high for roofing, legal and similar services. We estimate a starting budget after keyword research." },
      { q: "Should I run Google Ads or Local Services Ads?", a: "For many home services, both. Local Services Ads show at the top for eligible categories and are paid per lead, while search ads give you more control over keywords. We help decide what suits your trade and city." },
      { q: "How do you stop wasted spend?", a: "Negative keywords, a tight service area, ad schedules matched to when you can answer the phone, and a regular review of the search terms report." },
      { q: "How fast will I see results?", a: "Traffic starts within days, but it takes a few weeks of data to tune a campaign. We review at set points and tell you plainly if the numbers are not working." },
      OWN,
      { q: "Do I own the Google Ads account?", a: "Yes. The account, billing and data stay in your name, and we work inside it with access you can remove at any time." },
    ],
    links: [
      { href: "/blog/local-services-ads-vs-google-search-ads", n: "Local Services Ads vs Google Search Ads", l: "When home service businesses should use each." },
      { href: "/meta-ads-agency-usa", n: "Meta ads agency in the US", l: "Facebook and Instagram ads alongside search." },
      { href: "/crm-automation-usa", n: "CRM and lead follow-up in the US", l: "Answer every ad lead in minutes." },
      ...COMMON_LINKS,
      { href: "/services/google-ads", n: "Google Ads management", l: "How MK7 runs Google Ads." },
    ],
  },
  "meta-ads-agency-usa": {
    path: "/meta-ads-agency-usa",
    title: "Meta Ads Agency in the US: Facebook & Instagram Lead Ads",
    description:
      "Facebook and Instagram ads for US local businesses and ecommerce brands: lead ads, retargeting and sales tracking with instant follow-up, by MK7 Media.",
    eyebrow: "Meta ads · US",
    lede: "Facebook and Instagram ads for US local businesses and brands, built to produce leads and orders you can count, with a fast reply plan so those leads do not go cold.",
    svcName: "Meta ads management in the US",
    svcType: "Paid social advertising",
    h: {
      h1: ["Meta ads agency", { t: "for US businesses.", accent: true }],
      intro: ["Leads are only worth", "what happens next."],
      get: ["What Meta ads", { t: "management includes.", accent: true }],
      steps: ["How we run", { t: "your campaigns.", accent: true }],
      pricing: ["How much do Meta ads", "cost in the US?"],
      faq: ["Meta ads in the US,", { t: "answered.", accent: true }],
      closer: ["Let's turn scrolls", { t: "into booked calls.", accent: true }],
    },
    intro: [
      "Meta ads find people who were not searching yet: a homeowner who sees a roof offer, a client who sees a med spa promotion, a shopper who sees a product that fits. Meta and Google are the two main paid channels in the US, and they work differently. Google catches demand that already exists, Meta creates it, and the two work best together.",
      "We build Meta campaigns around one goal at a time, such as lead forms, calls, messages or purchases, with creative made for the feed: real photos and short video, plain offers and no gimmicks. Leads go straight to your CRM so someone can reply within minutes, and ecommerce sales are tracked with the Meta pixel and Conversions API. We follow Meta's ad policies and do not promise a lead cost, because it depends on your market.",
      REMOTE,
    ],
    get: [
      { n: "Lead and call campaigns", l: "Instant forms, website forms and call campaigns for local services, with questions that filter out poor leads." },
      { n: "Ecommerce campaigns", l: "Prospecting and retargeting for stores, with catalog ads when your feed is ready." },
      { n: "Creative made for the feed", l: "Photos, short video and copy built around one offer, tested against each other." },
      { n: "Fast lead handoff", l: "New leads sent to your CRM or inbox the moment they arrive, so follow-up is not waiting on someone to check." },
      { n: "Pixel and Conversions API", l: "Tracking set up in your accounts so Meta learns from real leads and orders, with consent handled where needed." },
      { n: "Monthly report", l: "Spend, leads or sales, cost per result and what we are changing, in plain words." },
    ],
    bizIntro:
      "Meta ads work well for home services, contractors, med spas and clinics, real estate teams, gyms and wellness studios, coaches and ecommerce brands.",
    pricing:
      "Our ads management fee is published and the same in every country, in US dollars per month. The ad budget is separate and paid directly to Meta from your own account. We suggest a realistic starting budget after a short look at your offer and area.",
    plans: adsPlans(),
    priceNotes: priceNotes("en", { platform: "Meta" }),
    waText: "Hi MK7, I'm in the US and I'd like help with Meta ads (Facebook and Instagram).",
    faq: [
      { q: "How much should I spend on Meta ads?", a: "You pay our monthly management fee, published above, plus your ad budget paid directly to Meta. The right budget depends on your market and goal, and we suggest a starting figure after a short call." },
      { q: "Why do some Meta leads never answer?", a: "Usually because the reply came too late or the form asked too little. We add qualifying questions and set up an instant reply so leads still remember who you are when you contact them." },
      { q: "Can I text people who fill in a lead form?", a: "Marketing texts need consent under the TCPA, so get written consent before marketing texts and take legal advice on your wording. We can build the consent line into your forms." },
      { q: "How fast will I see results?", a: "Ads can bring leads within days, but the first few weeks are for testing offers and creative. We review at set points and tell you plainly if the numbers are not working." },
      OWN,
      { q: "Do I own the ad account?", a: "Yes. The ad account, pixel and page stay in your name, and we work inside them with access you can remove at any time." },
    ],
    links: [
      { href: "/google-ads-agency-usa", n: "Google Ads agency in the US", l: "Catch people already searching." },
      { href: "/crm-automation-usa", n: "CRM and lead follow-up in the US", l: "Reply to every Meta lead in minutes." },
      ...COMMON_LINKS,
      { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales from Meta ads", l: "Tie chat sales back to the ad that started them." },
    ],
  },
  "crm-automation-usa": {
    path: "/crm-automation-usa",
    title: "CRM & Lead Follow-Up Automation in the US: GoHighLevel Setup",
    description:
      "GoHighLevel CRM setup for US local businesses: instant text and email follow-up, missed-call text back, pipelines and booking, by MK7 Media.",
    eyebrow: "CRM automation · US",
    lede: "A CRM that answers for you: GoHighLevel set up so every lead and missed call gets a text or email within a minute, and every follow-up lands on your pipeline.",
    svcName: "CRM and lead follow-up automation in the US",
    svcType: "CRM setup and marketing automation",
    h: {
      h1: ["CRM and lead follow-up", { t: "for US businesses.", accent: true }],
      intro: ["The first reply", "usually wins the job."],
      get: ["What your CRM", { t: "setup includes.", accent: true }],
      steps: ["How we set up", { t: "your CRM.", accent: true }],
      pricing: ["How much does CRM setup", "cost in the US?"],
      faq: ["CRM automation in the US,", { t: "answered.", accent: true }],
      closer: ["Let's stop losing leads", { t: "to voicemail.", accent: true }],
    },
    intro: [
      "A small service business spends money on ads and Google, then loses leads because the phone rang while the owner was on a roof or with a patient. The caller does not leave a message, they ring the next company. Slow follow-up to forms and missed calls is one of the most common ways local businesses waste marketing spend, and it costs nothing to fix compared with buying more leads.",
      "We set up GoHighLevel (also called HighLevel) as your CRM: a pipeline for every lead, a missed-call text back that opens a conversation within seconds, instant text and email replies to new forms, reminders for booked appointments, and follow-up sequences for quotes that have gone quiet. Texts and emails send only to people who gave consent. The TCPA requires consent for marketing texts, so get written consent before marketing texts and take legal advice, and email follows CAN-SPAM, with a clear unsubscribe link.",
      REMOTE,
    ],
    get: [
      { n: "Missed-call text back", l: "When a call goes unanswered, the caller gets a text from your business number within seconds asking how you can help." },
      { n: "Instant lead response", l: "Form fills and ad leads get a text and email straight away, so you reply while they are still looking." },
      { n: "Pipeline and booking", l: "Every lead on a pipeline from new to booked to won, with a booking calendar connected to your availability." },
      { n: "Follow-up sequences", l: "Quote reminders, appointment reminders and review requests that send themselves, with a stop when the customer replies." },
      { n: "Consent and opt-out built in", l: "Consent wording on forms, STOP handling for texts, and unsubscribe links on email, set up to match the rules your lawyer advises." },
      { n: "Training and handover", l: "Your team learns to use the CRM from a phone, with every login and the account in your name." },
    ],
    bizIntro:
      "CRM automation fits any business that books by phone or form: home services, contractors, med spas and clinics, law firms, real estate teams, gyms, and local retail.",
    pricing:
      "Setup is quoted after a short call, because the work depends on your pipeline, number of locations and how many automations you want. HighLevel's subscription and text and email usage fees are paid directly to the platform. We tell you what to expect before you commit.",
    waText: "Hi MK7, I'm in the US and I'd like help setting up a CRM with lead follow-up.",
    faq: [
      { q: "What is GoHighLevel?", a: "GoHighLevel, also called HighLevel, is a CRM and marketing automation platform. It combines a contact pipeline, texting, email, forms, booking calendars and automations in one place, which suits small service businesses." },
      { q: "What is a missed-call text back?", a: "If you miss a call, the system sends the caller a text from your number straight away, such as asking how you can help. It turns a lost call into a conversation you can finish when you are free." },
      { q: "Is texting leads legal?", a: "Marketing texts require consent under the TCPA. Get written consent before marketing texts, keep records of it, honor STOP replies, and take legal advice for your situation. We build the consent wording and opt-out handling, but we are not lawyers." },
      { q: "What about email rules?", a: "Marketing email in the US follows CAN-SPAM: accurate sender details, a clear unsubscribe link and prompt handling of opt-outs. We set these up in every email template." },
      OWN,
      { q: "Will this work with my ads and website?", a: "Yes. Forms on your site and lead ads from Meta and Google can feed straight into the CRM, so every lead gets the same fast reply and shows up on the pipeline." },
    ],
    links: [
      { href: "/blog/missed-call-text-back", n: "Missed call text back", l: "How US service businesses stop losing jobs to voicemail." },
      { href: "/meta-ads-agency-usa", n: "Meta ads agency in the US", l: "Ads that feed the pipeline." },
      { href: "/google-ads-agency-usa", n: "Google Ads agency in the US", l: "Search and Local Services leads that need fast follow-up." },
      ...COMMON_LINKS,
      { href: "/services/crm", n: "CRM setup", l: "How MK7 builds CRMs and pipelines." },
    ],
  },
};
