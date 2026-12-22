/* All service page copy lives here. Voice rules: short, outcome first, no dashes, no AI words. */

export type Part = string | { t: string; accent?: boolean };

export type Block =
  | { type: "objectives"; eyebrow: string; title: Part[]; items: { key: string; name: string; headline: string; pay: string; best: string; where: string }[] }
  | { type: "list"; eyebrow: string; title: Part[]; note?: string; items: { name: string; line: string }[] }
  | { type: "flow"; eyebrow: string; title: Part[]; lede?: string; steps: { name: string; line: string }[] }
  | { type: "split"; eyebrow: string; title: Part[]; left: Side; right: Side }
  | { type: "statement"; big: string; line: string; tag?: string }
  | { type: "audiences"; eyebrow: string; title: Part[]; items: { name: string; line: string }[] }
  | { type: "examples"; eyebrow: string; title: Part[]; items: { from: string; to: string }[]; note?: string }
  | { type: "badge"; title: Part[]; line: string; label: string }
  | { type: "platforms"; eyebrow: string; title: Part[]; items: { icon: "meta" | "google" | "youtube" | "tiktok" | "shopify" | "whatsapp" | "highlevel" | "claude" | "instagram" | "web" | "seo"; name: string; line: string }[] }
  | { type: "compare"; eyebrow: string; title: Part[]; without: { name: string; points: string[] }; with: { name: string; points: string[] } };

type Side = { label: string; name: string; line: string; points: string[] };

export type ServiceDef = {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  title: Part[];
  lede: string;
  /* 40 to 60 word direct answer shown at the top of the page (for Google and AI answers). */
  answer: string;
  visual: "ads" | "ecom" | "whatsapp" | "web" | "automation" | "crm" | "seo" | "content";
  blocks: Block[];
  faqs: { q: string; a: string }[];
  closer: Part[];
};

export const SERVICE_DEFS: ServiceDef[] = [
  {
    slug: "paid-ads",
    name: "Paid Ads",
    seoTitle: "Paid Ads Management: Meta, Google, YouTube and TikTok",
    seoDescription:
      "MK7 runs Meta, Google, YouTube and TikTok ads for brands across the Middle East and beyond. Pixel, Conversions API and campaigns built for sales.",
    eyebrow: "Paid ads · Meta, Google, YouTube, TikTok",
    title: ["Ads that answer", { t: "to your sales.", accent: true }],
    lede: "You tell us the goal. We pick the right campaign, build it, run it and keep improving it until the numbers move.",
    answer: "Paid ads management means MK7 plans, builds and runs your ads on Meta, Google, YouTube and TikTok around one business goal, such as sales, leads or calls. We set up tracking before any budget goes out, judge every campaign by real sales instead of clicks, and report weekly in plain words. Meta and Google each have their own page below.",
    visual: "ads",
    blocks: [
      {
        type: "objectives",
        eyebrow: "Pick a goal",
        title: ["Every dollar", { t: "has a job.", accent: true }],
        items: [
          { key: "sales", name: "Sales", headline: "Turn scrollers into buyers.", pay: "Purchases", best: "Online stores and products", where: "Meta, Performance Max" },
          { key: "leads", name: "Leads", headline: "Fill your calendar.", pay: "Leads and booked calls", best: "Service businesses and B2B", where: "Meta lead forms, Google Search" },
          { key: "clicks", name: "Search", headline: "Catch people already looking.", pay: "Clicks from buyers searching", best: "High intent services", where: "Google Search" },
          { key: "awareness", name: "Awareness", headline: "Get seen by the right people.", pay: "Reach and views", best: "Launches and new markets", where: "Meta, YouTube, TikTok" },
        ],
      },
      {
        type: "list",
        eyebrow: "Under the hood",
        title: ["The part most agencies", { t: "skip.", accent: true }],
        note: "Meta certified team. We can build anything Ads Manager can do.",
        items: [
          { name: "Pixel and Conversions API", line: "Every sale reported back to Meta, including the ones browsers block." },
          { name: "Datasets and events", line: "Clean data so the algorithm learns who actually buys." },
          { name: "Custom audiences", line: "Visitors, buyers and lookalikes of your best customers." },
          { name: "Creative testing", line: "New angles every week. What loses gets cut fast." },
          { name: "Weekly reporting", line: "The numbers you care about, in plain words." },
        ],
      },
      { type: "statement", tag: "Service business · new market", big: "$290K", line: "in revenue from $7.4K in ad spend, in 82 days." },
      {
        type: "flow",
        eyebrow: "How it works",
        title: ["From first call", { t: "to first results.", accent: true }],
        steps: [
          { name: "Strategy call", line: "Your goal, your market, your numbers." },
          { name: "Tracking first", line: "Pixel, Conversions API and events checked before a dollar is spent." },
          { name: "Launch", line: "Campaigns, audiences and creative built around one objective." },
          { name: "Improve weekly", line: "Budget moves to what sells. Reports every week." },
        ],
      },
    ],
    faqs: [
      { q: "How much should we spend on ads?", a: "It depends on your goal and your market. We recommend a starting budget on the strategy call and scale it as results come in." },
      { q: "Can you work in our existing ad account?", a: "Yes. We usually keep your account so the history and data are not lost, then clean up the tracking and campaigns." },
      { q: "How fast will we see results?", a: "You see real data in the first week. Most campaigns settle after a few weeks of learning, and we report every week along the way." },
      { q: "Do you make the ad creative too?", a: "We can. Our content team shoots and edits ad creative, or we work with what you already have." },
    ],
    closer: ["Let's put your budget", { t: "to work.", accent: true }],
  },
  {
    slug: "whatsapp-automation",
    name: "WhatsApp Marketing",
    seoTitle: "WhatsApp Marketing: Click to WhatsApp Ads and Chatbots",
    seoDescription:
      "Click to WhatsApp ads, chatbots and opt in broadcasts on the WhatsApp Business Platform, with chat sales reported back to Meta by our approved app.",
    eyebrow: "WhatsApp automation",
    title: ["Every chat that sells,", { t: "counted.", accent: true }],
    lede: "Chatbots that sell around the clock, conversations that follow up on their own, and a platform that tells Meta every time a chat turns into a sale.",
    answer: "WhatsApp marketing means bringing customers into WhatsApp chats with click to WhatsApp ads, answering them fast with automated replies or an AI chatbot, and following up with opt in broadcasts. MK7 sets up the official WhatsApp Business Platform and reports which chats became sales back to Meta, so your ads learn to find more buyers.",
    visual: "whatsapp",
    blocks: [
      {
        type: "badge",
        label: "Approved Meta app",
        title: ["Built by us.", { t: "Approved by Meta.", accent: true }],
        line: "MK7 runs its own approved Meta app made for exactly this. Most businesses would spend months building it. You get it plugged in.",
      },
      {
        type: "flow",
        eyebrow: "What happens",
        title: ["Four steps.", { t: "Zero guessing.", accent: true }],
        steps: [
          { name: "Ad click", line: "Someone taps your ad and opens WhatsApp." },
          { name: "Conversation", line: "Your team or your bot chats with them." },
          { name: "Sale", line: "Our platform recognises the moment they buy." },
          { name: "Meta learns", line: "The sale goes back to your pixel. Ads find more buyers." },
        ],
      },
      {
        type: "examples",
        eyebrow: "Automated conversations",
        title: ["The follow ups", { t: "you never have to send.", accent: true }],
        items: [
          { from: "Someone asks about a product", to: "Instant answer with price, photos and how to order" },
          { from: "A chat goes quiet", to: "A friendly nudge a few hours later, so the sale isn't lost" },
          { from: "An order is placed", to: "Confirmation, delivery updates and a thank you" },
          { from: "A booking is made", to: "Reminders before the appointment, no shows drop" },
          { from: "A customer bought last month", to: "A new offer at the right time to bring them back" },
        ],
      },
      {
        type: "list",
        eyebrow: "Chatbots",
        title: ["A sales team that", { t: "never sleeps.", accent: true }],
        items: [
          { name: "Replies in seconds", line: "Day or night, every message gets an answer." },
          { name: "Speaks like you", line: "Arabic, English or both, in your brand's voice." },
          { name: "Takes the order", line: "Products, prices, delivery details, done." },
          { name: "Hands off when it matters", line: "Your team steps in on the chats worth their time." },
        ],
      },
    ],
    faqs: [
      { q: "Is this allowed by Meta?", a: "Yes. It runs through Meta's official WhatsApp platform, as an app Meta has approved." },
      { q: "Do we need to change our WhatsApp number?", a: "We look at how your number is set up today and tell you exactly what is needed on the strategy call." },
      { q: "Can we use the tracking without the chatbot?", a: "Yes. Many clients keep their own sales team on WhatsApp and use our platform only to report the sales to Meta." },
      { q: "Do you set up WhatsApp automation for businesses in Lebanon?", a: "Yes. MK7 Media, a digital marketing agency in Beirut, sets up WhatsApp chatbots, auto replies and sales tracking for businesses across Lebanon and the Gulf, in English and Arabic, through Meta's official WhatsApp Business Platform." },
      { q: "Can the chatbot reply in Arabic?", a: "Yes. Replies can be in Arabic, English or French, and we test the flows with the way your customers actually write, including Arabizi." },
      { q: "Does it work with cash on delivery orders?", a: "Yes. The flow can collect the order, confirm the address and delivery area, and pass it to your team or your store, which fits how many customers in Lebanon buy." },
    ],
    closer: ["Start counting", { t: "every sale.", accent: true }],
  },
  {
    slug: "ecommerce",
    name: "Ecommerce Growth",
    seoTitle: "Ecommerce Growth Agency: Get More Online Sales",
    seoDescription:
      "Grow an online store profitably: Meta, Google and TikTok ads, product page and checkout fixes, cash on delivery confirmation and WhatsApp follow up.",
    eyebrow: "Ecommerce · Shopify",
    title: ["A Shopify store,", { t: "and the buyers to fill it.", accent: true }],
    lede: "Custom coded Shopify themes, tracking that sees every order, and the ads that bring buyers in. One team from first product to thousandth order.",
    answer: "Ecommerce growth means getting more profitable sales from an online store you already run. MK7 works on the whole path to purchase: traffic from Meta, Google and TikTok ads, product pages, checkout, cash on delivery confirmation, and email and WhatsApp follow up. We fix the biggest leak first, then scale ad spend only while each sale stays profitable.",
    visual: "ecom",
    blocks: [
      {
        type: "audiences",
        eyebrow: "Wherever you are",
        title: ["Built for the stage", { t: "you're in.", accent: true }],
        items: [
          { name: "Launching", line: "Your first store, built right from day one, with ads ready to go." },
          { name: "Getting serious", line: "A store that already sells, rebuilt to sell more and tracked properly." },
          { name: "Going big", line: "New markets, bigger budgets and systems that keep up." },
        ],
      },
      {
        type: "list",
        eyebrow: "What you get",
        title: ["Everything between", { t: "a visit and a sale.", accent: true }],
        items: [
          { name: "Custom coded Shopify theme", line: "Your brand, not a template. Fast on every phone." },
          { name: "Checkout that converts", line: "Cards, cash on delivery and WhatsApp orders, made simple." },
          { name: "Every purchase tracked", line: "Pixel and Conversions API set up so ads learn from real orders." },
          { name: "Ads that scale what sells", line: "Meta and Performance Max campaigns built for purchases." },
        ],
      },
      { type: "statement", tag: "Product launch", big: "$1.19M", line: "in revenue during one launch campaign." },
    ],
    faqs: [
      { q: "Why Shopify?", a: "It is the most reliable way to run an online store. We custom code the theme so it looks and loads like your brand, not a template." },
      { q: "We already have a store. Can you take over?", a: "Yes. We audit the store, the tracking and the ads, then fix what holds sales back." },
      { q: "Do you handle the ads too?", a: "Yes. Most ecommerce clients have us build the store and run the ads, so one team owns the result." },
    ],
    closer: ["Let's build the store", { t: "and fill it.", accent: true }],
  },
  {
    slug: "websites",
    name: "Websites",
    seoTitle: "Website Development: Shopify, Custom Sites and Web Apps",
    seoDescription:
      "Fast websites that turn visitors into customers. Shopify for online stores, custom coded sites and web apps built and hosted by MK7.",
    eyebrow: "Websites",
    title: ["Websites that turn visitors", { t: "into customers.", accent: true }],
    lede: "Online stores on Shopify. Custom sites and web apps we build and host for you. Both made to load fast and sell.",
    answer: "Website design and development at MK7 means a fast, mobile first site built to turn visitors into calls, WhatsApp chats, bookings or orders. We plan the pages around what your customers ask, write or polish the copy, build on Shopify, a custom stack or a web app, and set up tracking and SEO before launch.",
    visual: "web",
    blocks: [
      {
        type: "split",
        eyebrow: "Two ways we build",
        title: ["The right build", { t: "for the job.", accent: true }],
        left: {
          label: "Selling products",
          name: "Shopify",
          line: "Every online store we build runs on Shopify, with a theme we custom code for your brand.",
          points: ["Custom coded theme", "Checkout and payments set up", "Tracking installed", "Easy for your team to update"],
        },
        right: {
          label: "Everything else",
          name: "Custom code",
          line: "When you need more than a store, our developers build it from scratch and we host it for you.",
          points: ["Service and B2B sites", "Web apps and booking systems", "Online software and portals", "Hosting and care included"],
        },
      },
      {
        type: "list",
        eyebrow: "Every site we ship",
        title: ["Quietly", { t: "doing its job.", accent: true }],
        items: [
          { name: "Fast", line: "Loads in a blink on a phone in Beirut or Riyadh." },
          { name: "Mobile first", line: "Designed for the thumb, then the desktop." },
          { name: "Ready for Google", line: "Clean structure, speed and schema from day one." },
          { name: "Tracked", line: "Pixel, analytics and conversions set up before launch." },
          { name: "Written to sell", line: "Short, clear copy that leads to one action." },
        ],
      },
    ],
    faqs: [
      { q: "How long does a website take?", a: "It depends on the size of the project. We give you a clear timeline on the strategy call before anything starts." },
      { q: "Do you host the site?", a: "For custom builds, yes, we host and look after it. Shopify stores are hosted by Shopify." },
      { q: "Can you redesign our current site?", a: "Yes. We keep what works for Google, so a redesign does not cost you the traffic you already have." },
    ],
    closer: ["Let's build something", { t: "that sells.", accent: true }],
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    seoTitle: "AI Automation for Businesses: Connect Your Tools",
    seoDescription:
      "MK7 connects your CRM, WhatsApp, store and inbox with AI automations, so leads, orders and follow ups move on their own.",
    eyebrow: "AI automation",
    title: ["Your tools,", { t: "talking to each other.", accent: true }],
    lede: "We connect the software you already use, so leads, orders and follow ups move on their own and your team does the work that matters.",
    answer: "AI automation means connecting the tools you already use, such as forms, your CRM, WhatsApp, Shopify, sheets and email, so routine work happens on its own. MK7 maps your process, builds the automations, adds AI only where it reads, sorts or writes better than a fixed rule, and monitors everything so nothing breaks silently.",
    visual: "automation",
    blocks: [
      {
        type: "examples",
        eyebrow: "What it looks like",
        title: ["When this happens,", { t: "that happens.", accent: true }],
        items: [
          { from: "A new lead fills your form", to: "Added to your CRM, welcomed on WhatsApp, call booked" },
          { from: "A new order comes in", to: "Sent to your shipping software, customer updated at every step" },
          { from: "A call gets missed", to: "An instant WhatsApp reply so the lead never goes cold" },
          { from: "A client signs", to: "Onboarding, invoice and project board created in minutes" },
          { from: "Friday afternoon", to: "This week's numbers summarised by AI, in your inbox" },
        ],
        note: "Need something that does not exist yet? Our developers build custom solutions.",
      },
      {
        type: "badge",
        label: "Built with the latest AI",
        title: ["We use AI every day,", { t: "so you don't have to.", accent: true }],
        line: "We build with the newest AI models daily. You get the time back without learning a single new tool.",
      },
    ],
    faqs: [
      { q: "Which tools can you connect?", a: "Most tools with an API, including CRMs, WhatsApp, Shopify, Google Sheets, email and shipping software. If it cannot be connected, we can usually build what is missing." },
      { q: "Do we need to replace our current software?", a: "Usually not. We start with what you already use and connect it." },
      { q: "Is AI safe to use with our customer data?", a: "We design every automation so data only goes where it needs to, and we keep a person in the loop for anything sensitive." },
      { q: "Do you build AI automations for businesses in Lebanon?", a: "Yes. MK7 Media is based in Beirut and builds AI automations for businesses across Lebanon, and remotely for clients in the Gulf and further abroad." },
      { q: "What do businesses in Lebanon usually automate first?", a: "Most start with answering repeated WhatsApp and Instagram questions, sending new leads into a CRM, order confirmations and delivery updates, and weekly reports that pull ads and sales numbers together." },
      { q: "Is AI automation worth it for a small business?", a: "When the same task is done by hand every day, usually yes. Our guide on when to automate your business explains how to spot the tasks worth automating first." },
    ],
    closer: ["Let's give your team", { t: "their time back.", accent: true }],
  },
  {
    slug: "crm",
    name: "CRM Development",
    seoTitle: "CRM Development and HighLevel Setup for Growing Teams",
    seoDescription:
      "HighLevel CRM builds and custom software for B2B and service businesses. Pipelines, automations and one inbox, set up by MK7.",
    eyebrow: "CRM systems · for B2B",
    title: ["No lead", { t: "left behind.", accent: true }],
    lede: "A CRM set up around how your business actually sells. Built on HighLevel, or custom software from our developers when nothing off the shelf fits.",
    answer: "CRM development at MK7 means setting up one system where every lead, chat and deal is recorded, followed up and reported. Most businesses get a HighLevel CRM built around their sales process, with WhatsApp, SMS and email in one inbox, pipelines, reminders and automations. We move your existing data over and train your team to use it.",
    visual: "crm",
    blocks: [
      {
        type: "split",
        eyebrow: "Two ways to build it",
        title: ["Ready made", { t: "or made for you.", accent: true }],
        left: {
          label: "Most businesses",
          name: "HighLevel",
          line: "An enterprise grade CRM, set up and automated around your sales process.",
          points: ["Pipelines for every deal", "WhatsApp, SMS and email in one inbox", "Calendars and reminders", "Reports your team will read"],
        },
        right: {
          label: "When nothing fits",
          name: "Custom software",
          line: "Our developers build the system your business needs, from client portals to internal tools.",
          points: ["Built around your workflow", "Connected to your tools", "Hosted and maintained", "Grows with the team"],
        },
      },
      {
        type: "audiences",
        eyebrow: "Who it's for",
        title: ["For teams that", { t: "sell for a living.", accent: true }],
        items: [
          { name: "Service businesses", line: "Clinics, studios, contractors and anyone who books calls." },
          { name: "B2B sales teams", line: "Long deals, many touchpoints, nothing forgotten." },
          { name: "Growing companies", line: "When spreadsheets and memory stop being enough." },
        ],
      },
    ],
    faqs: [
      { q: "What is HighLevel?", a: "An all in one CRM that handles your contacts, pipelines, messaging, calendars and automations in one place. We set it up so it fits your business." },
      { q: "Can you move us from our current CRM?", a: "Yes. We plan the move, bring your data over and train your team." },
      { q: "When does custom software make sense?", a: "When your process is unique enough that a standard CRM gets in the way. We tell you honestly on the strategy call which one you need." },
    ],
    closer: ["Let's make sure every lead", { t: "gets an answer.", accent: true }],
  },
  {
    slug: "seo",
    name: "SEO",
    seoTitle: "SEO Services: Google, Google Maps and AI Search (GEO)",
    seoDescription:
      "Get found on Google, Google Maps and in AI answers from ChatGPT and Perplexity. Technical SEO, local SEO and content that brings buyers.",
    eyebrow: "SEO",
    title: ["Found when buyers", { t: "go looking.", accent: true }],
    lede: "On Google, on Maps and in the answers people get from ChatGPT and Perplexity. Customers who find you on their own buy faster.",
    answer: "SEO and AI search visibility means making your business easy to find on Google, Google Maps and in answers from ChatGPT, Gemini and Perplexity. MK7 fixes technical issues, writes pages that answer what buyers actually ask, builds up your Google Business Profile and reviews, and earns mentions on the trusted sites AI tools read.",
    visual: "seo",
    blocks: [
      {
        type: "list",
        eyebrow: "Four ways to be found",
        title: ["Show up", { t: "everywhere they search.", accent: true }],
        items: [
          { name: "Technical SEO", line: "Speed, structure, sitemaps and schema so Google reads you right." },
          { name: "Google Business Profile", line: "Local rankings on Maps, reviews and the details buyers check first." },
          { name: "Content that ranks", line: "Articles that answer what your customers are asking." },
          { name: "AI search visibility", line: "Clear facts about your business that AI tools can find and quote." },
        ],
      },
      { type: "statement", tag: "Why it matters", big: "Free", line: "Every visitor from search is one you did not pay for." },
    ],
    faqs: [
      { q: "How long does SEO take?", a: "Technical fixes and Google Business Profile changes can help within weeks. Content usually takes a few months to build up." },
      { q: "What is AI search visibility?", a: "More people now ask ChatGPT, Perplexity and Google's AI for recommendations. We make sure your business has clear, consistent information those tools can find." },
      { q: "Do you write the content?", a: "Yes. We plan and write it around what your customers are actually searching." },
    ],
    closer: ["Let's get you", { t: "found.", accent: true }],
  },
  {
    slug: "content-social",
    name: "Content & Social",
    seoTitle: "Content Creation and Social Media Management",
    seoDescription:
      "Reels, ad creative and social media management from MK7. We shoot, edit and post content that stops the scroll and sells.",
    eyebrow: "Content & social",
    title: ["Content people", { t: "stop scrolling for.", accent: true }],
    lede: "We shoot it, edit it and post it. Ad creative that sells and organic content that builds the brand.",
    answer: "Content creation and social media management means planning, filming, editing and posting the Reels, posts and stories that build trust with your buyers, then turning the best of them into ads. MK7 handles the calendar, captions in English or Arabic, community replies and monthly reports, all judged by the messages and sales they bring.",
    visual: "content",
    blocks: [
      { type: "statement", tag: "Across client reels", big: "30M+", line: "views and counting." },
      {
        type: "list",
        eyebrow: "What we handle",
        title: ["From idea", { t: "to posted.", accent: true }],
        items: [
          { name: "Shoot", line: "Reels, product content and ads, planned around what performs." },
          { name: "Edit", line: "Hooks in the first second, pacing that holds attention." },
          { name: "Post", line: "A steady calendar so your page never goes quiet." },
          { name: "Manage", line: "Comments, messages and growth, handled." },
        ],
      },
    ],
    faqs: [
      { q: "Do you make ad creative or organic content?", a: "Both. Ad creative is built to sell, organic content is built to grow the brand, and each feeds the other." },
      { q: "Do we need to be on camera?", a: "Not always. We plan formats around your comfort and your product." },
    ],
    closer: ["Let's make something", { t: "worth watching.", accent: true }],
  },
  {
    "slug": "meta-ads",
    "name": "Meta Ads",
    "seoTitle": "Meta Ads Management: Facebook & Instagram Ads Agency",
    "seoDescription": "Facebook, Instagram and click to WhatsApp ads managed by MK7 Media: pixel and Conversions API first, tested creative and weekly reports on real sales.",
    "eyebrow": "Meta ads · Facebook, Instagram, WhatsApp",
    "title": [
      "Facebook and Instagram ads",
      {
        "t": "that sell.",
        "accent": true
      }
    ],
    "lede": "Ads on Facebook, Instagram, Messenger and WhatsApp, built around one goal and judged by the sales they bring, not the likes.",
    "answer": "Meta ads management means planning, running and improving your Facebook, Instagram, Messenger and click to WhatsApp ads so they bring sales, not just likes. MK7 sets up the pixel and Conversions API first, writes and tests the creative in English or Arabic, manages the budget inside your own ad account and reports results every week.",
    "visual": "ads",
    "blocks": [
      {
        "type": "audiences",
        "eyebrow": "Who it's for",
        "title": [
          "Built for businesses",
          {
            "t": "that sell to people.",
            "accent": true
          }
        ],
        "items": [
          {
            "name": "Online stores",
            "line": "Shopify and WooCommerce brands, including cash on delivery stores, that need steady, profitable orders."
          },
          {
            "name": "Businesses that sell on WhatsApp",
            "line": "Shops, clinics, real estate and services where the sale closes in a chat."
          },
          {
            "name": "Local and service brands",
            "line": "Restaurants, salons, schools and contractors that want bookings and visits."
          }
        ]
      },
      {
        "type": "compare",
        "eyebrow": "The problem",
        "title": [
          "Most Meta ads fail",
          {
            "t": "before they launch.",
            "accent": true
          }
        ],
        "without": {
          "name": "Boosted posts and guesswork",
          "points": [
            "Pixel missing or firing wrong",
            "Optimising for clicks, likes or messages",
            "One ad running for months",
            "Reports full of reach and impressions"
          ]
        },
        "with": {
          "name": "Meta ads run by MK7",
          "points": [
            "Pixel and Conversions API checked first",
            "Campaigns optimised for purchases or qualified leads",
            "New creative tested every month",
            "Weekly report on cost per sale"
          ]
        }
      },
      {
        "type": "list",
        "eyebrow": "What's included",
        "title": [
          "Everything your Meta ads",
          {
            "t": "need to work.",
            "accent": true
          }
        ],
        "items": [
          {
            "name": "Tracking setup",
            "line": "Pixel, Conversions API, events and domain checks, so Meta learns from real purchases and leads."
          },
          {
            "name": "Campaign structure",
            "line": "Sales, leads or click to WhatsApp campaigns, Advantage+ where it fits, with budgets set to your margins."
          },
          {
            "name": "Creative and copy",
            "line": "Hooks, scripts, statics and Reels in English or Arabic, tested against each other."
          },
          {
            "name": "WhatsApp sales tracking",
            "line": "Our own Meta approved app reports chats that became orders back to your pixel."
          },
          {
            "name": "Audiences",
            "line": "Broad, lookalike and retargeting audiences, with past buyers excluded where they should be."
          },
          {
            "name": "Weekly reporting",
            "line": "Spend, cost per result, sales and what we change next, in plain words."
          }
        ]
      },
      {
        "type": "flow",
        "eyebrow": "The process",
        "title": [
          "How we run",
          {
            "t": "your Meta ads.",
            "accent": true
          }
        ],
        "steps": [
          {
            "name": "Strategy call",
            "line": "Your offer, margins, customers and what a good result looks like."
          },
          {
            "name": "Audit and tracking",
            "line": "We review the account and fix tracking before spending."
          },
          {
            "name": "Launch",
            "line": "Campaigns and first creative go live in your own ad account."
          },
          {
            "name": "Improve weekly",
            "line": "Budget moves to what sells and new creative goes in."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is the difference between Meta ads and boosting a post?",
        "a": "Boosting is a shortcut that usually optimises for engagement. Ads Manager lets you choose a sales or leads goal, control audiences and placements, test creative and track purchases. That is where profitable campaigns are built."
      },
      {
        "q": "Do you work inside my ad account?",
        "a": "Yes. You add MK7 as a partner in your Business Manager. The ad account, pixel, audiences and history stay yours."
      },
      {
        "q": "Can you run ads in Arabic and English?",
        "a": "Yes. We write and test both, and let the results show which version each audience buys from."
      },
      {
        "q": "How long before Meta ads show results?",
        "a": "You see real data in the first week. Most campaigns need two to four weeks of testing and optimisation before results are stable enough to scale."
      }
    ],
    "closer": [
      "Let's make your Meta ads",
      {
        "t": "pay for themselves.",
        "accent": true
      }
    ]
  },
  {
    "slug": "google-ads",
    "name": "Google Ads",
    "seoTitle": "Google Ads Management: Search, Shopping & Performance Max",
    "seoDescription": "Google Ads managed by MK7 Media: Search, Shopping, Performance Max, YouTube and Maps campaigns with conversion tracking first and weekly search term cleanup.",
    "eyebrow": "Google Ads · Search, Shopping, PMax, YouTube",
    "title": [
      "Be there when",
      {
        "t": "they search.",
        "accent": true
      }
    ],
    "lede": "Google Ads for people already looking for what you sell, tracked to calls, leads and sales, and cleaned up every week.",
    "answer": "Google Ads management means running your Search, Performance Max, Shopping, YouTube and Maps campaigns so people already searching for what you sell find you and buy. MK7 sets up conversion tracking first, chooses keywords by buying intent, removes wasted searches every week and judges each campaign by the calls, leads and sales it brings.",
    "visual": "ads",
    "blocks": [
      {
        "type": "audiences",
        "eyebrow": "Who it's for",
        "title": [
          "For businesses people",
          {
            "t": "already search for.",
            "accent": true
          }
        ],
        "items": [
          {
            "name": "Service businesses",
            "line": "Clinics, contractors, home services, lawyers and schools that want calls and booked visits."
          },
          {
            "name": "Online stores",
            "line": "Shops that sell products people search for by name, type or brand."
          },
          {
            "name": "B2B companies",
            "line": "Firms where a buyer searches for a solution before asking for a quote."
          }
        ]
      },
      {
        "type": "compare",
        "eyebrow": "The problem",
        "title": [
          "Google spends fast",
          {
            "t": "when nobody watches.",
            "accent": true
          }
        ],
        "without": {
          "name": "Set and forget",
          "points": [
            "Broad keywords matching unrelated searches",
            "Conversions counted twice or not at all",
            "Performance Max with no product feed control",
            "Budget spent on research clicks"
          ]
        },
        "with": {
          "name": "Google Ads run by MK7",
          "points": [
            "Keywords chosen by buying intent",
            "Calls, forms and purchases tracked properly",
            "Feeds and asset groups built with care",
            "Search terms cleaned every week"
          ]
        }
      },
      {
        "type": "list",
        "eyebrow": "What's included",
        "title": [
          "What we manage",
          {
            "t": "in Google Ads.",
            "accent": true
          }
        ],
        "items": [
          {
            "name": "Conversion tracking",
            "line": "Google tag, enhanced conversions, call tracking and GA4 imports checked before launch."
          },
          {
            "name": "Search campaigns",
            "line": "Keyword research, match types, ad copy and extensions written for buyers."
          },
          {
            "name": "Shopping and Performance Max",
            "line": "Merchant Center feed, product titles and asset groups for stores."
          },
          {
            "name": "YouTube and Demand Gen",
            "line": "Video and image campaigns when you need reach on top of search."
          },
          {
            "name": "Google Maps and local",
            "line": "Location assets and Google Business Profile linked for local searches."
          },
          {
            "name": "Weekly cleanup and reports",
            "line": "Negative keywords, bids and budgets reviewed, with a plain report."
          }
        ]
      },
      {
        "type": "flow",
        "eyebrow": "The process",
        "title": [
          "How we run",
          {
            "t": "your Google Ads.",
            "accent": true
          }
        ],
        "steps": [
          {
            "name": "Strategy call",
            "line": "What you sell, where, to whom, and what a lead or sale is worth."
          },
          {
            "name": "Tracking and research",
            "line": "Conversions fixed, keywords and competitors researched."
          },
          {
            "name": "Build and launch",
            "line": "Campaigns, ads and assets built in your own Google Ads account."
          },
          {
            "name": "Clean and scale",
            "line": "Weekly search term cleanup, then more budget where it pays."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Google Ads or Meta ads: which should I start with?",
        "a": "If people already search for what you sell, Google Ads usually brings buyers faster. If you need to create demand for a product people do not search for yet, Meta ads often work better. Many businesses use both, with different jobs."
      },
      {
        "q": "Do I own the Google Ads account?",
        "a": "Yes. Campaigns run in your own account and you keep full access, history and data."
      },
      {
        "q": "What is Performance Max?",
        "a": "A Google campaign type that shows your ads across Search, Shopping, YouTube, Display, Gmail and Maps from one budget. It works well for stores with a clean product feed and good conversion tracking."
      },
      {
        "q": "How long does Google Ads take to work?",
        "a": "Search campaigns can bring leads in the first days. Expect two to six weeks of cleanup and bid learning before cost per lead or sale settles."
      }
    ],
    "closer": [
      "Let's put you in front of",
      {
        "t": "people ready to buy.",
        "accent": true
      }
    ]
  },
  {
    "slug": "shopify-development",
    "name": "Shopify Development",
    "seoTitle": "Shopify Development: Store Design, Setup and Custom Themes",
    "seoDescription": "Shopify stores built, customised and fixed by MK7 Media: fast themes, cash on delivery and WhatsApp ordering, Arabic setup, apps and tracking ready for ads.",
    "eyebrow": "Shopify development · build, customise, fix",
    "title": [
      "Shopify stores",
      {
        "t": "built to sell.",
        "accent": true
      }
    ],
    "lede": "New Shopify stores, redesigns and fixes, fast on phones, set up for how your customers really pay, and ready for ad traffic.",
    "answer": "Shopify development at MK7 means building, customising or fixing your Shopify store: theme design, custom sections, apps, payments, shipping, Arabic or multi language setup and tracking. We build stores that load fast on phones, support local habits like cash on delivery and WhatsApp ordering, and are ready to take ad traffic from day one.",
    "visual": "ecom",
    "blocks": [
      {
        "type": "audiences",
        "eyebrow": "Who it's for",
        "title": [
          "From first store",
          {
            "t": "to next version.",
            "accent": true
          }
        ],
        "items": [
          {
            "name": "New brands",
            "line": "You have products and need a store that looks right and works on day one."
          },
          {
            "name": "Stores that need a rebuild",
            "line": "Slow theme, too many apps, checkout problems or a design that no longer fits."
          },
          {
            "name": "Brands moving platform",
            "line": "Coming from WooCommerce, Wix, Salla, Zid or Instagram only selling."
          }
        ]
      },
      {
        "type": "list",
        "eyebrow": "What's included",
        "title": [
          "What we build",
          {
            "t": "in your store.",
            "accent": true
          }
        ],
        "items": [
          {
            "name": "Design and theme",
            "line": "A theme customised or coded for your brand, with product pages built to convert."
          },
          {
            "name": "Payments and checkout",
            "line": "Cards, cash on delivery, local wallets and buy now pay later where available."
          },
          {
            "name": "Shipping and delivery",
            "line": "Zones, rates and delivery company setup, including order confirmation on WhatsApp."
          },
          {
            "name": "Arabic and multi language",
            "line": "Right to left layouts and translations that read naturally."
          },
          {
            "name": "Apps and integrations",
            "line": "Only the apps you need, plus connections to your CRM, email and accounting."
          },
          {
            "name": "Tracking",
            "line": "Meta, Google, TikTok and GA4 tracking with server side events, ready for ads."
          }
        ]
      },
      {
        "type": "flow",
        "eyebrow": "The process",
        "title": [
          "How we build",
          {
            "t": "your store.",
            "accent": true
          }
        ],
        "steps": [
          {
            "name": "Scope",
            "line": "Products, payments, delivery, languages and the pages you need."
          },
          {
            "name": "Design",
            "line": "Home, collection and product page designs for your approval."
          },
          {
            "name": "Build and test",
            "line": "Store built, products loaded, test orders placed on every payment method."
          },
          {
            "name": "Launch and hand over",
            "line": "Go live, tracking checked, and a walkthrough so your team can run it."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can Shopify handle cash on delivery?",
        "a": "Yes. Shopify supports cash on delivery as a manual payment method, and we add order confirmation and delivery tracking so fewer orders get refused at the door."
      },
      {
        "q": "Will I own the store?",
        "a": "Yes. The store is on your own Shopify account. You keep the store, the theme, the products and all customer data."
      },
      {
        "q": "Can you fix my existing Shopify store instead of rebuilding it?",
        "a": "Yes. Often the fastest win is fixing speed, product pages, checkout or tracking on the store you already have. We tell you honestly which one you need."
      },
      {
        "q": "Can my store sell in Arabic and English?",
        "a": "Yes. We set up both languages with right to left layouts for Arabic and properly written copy, not raw machine translation."
      }
    ],
    "closer": [
      "Let's build a store",
      {
        "t": "people buy from.",
        "accent": true
      }
    ]
  },
  {
    "slug": "ai-agents",
    "name": "AI Agents",
    "seoTitle": "AI Agents for Business: WhatsApp, Sales and Support Agents",
    "seoDescription": "Custom AI agents built by MK7 Media: WhatsApp agents that answer and qualify leads, support and internal agents on Claude, with human handover and logs.",
    "eyebrow": "AI agents · built on Claude",
    "title": [
      "An AI teammate",
      {
        "t": "that never sleeps.",
        "accent": true
      }
    ],
    "lede": "AI agents that answer, qualify, book and follow up on WhatsApp and your other channels, with clear rules and a human ready to take over.",
    "answer": "An AI agent is software that reads a message or task, decides what to do and acts on it, for example answering a WhatsApp lead, asking qualifying questions and booking a call. MK7 builds AI agents on models like Claude, connected to your WhatsApp, CRM and data, with clear rules, a human handover and logs you can review.",
    "visual": "whatsapp",
    "blocks": [
      {
        "type": "audiences",
        "eyebrow": "Who it's for",
        "title": [
          "For teams with more chats",
          {
            "t": "than hands.",
            "accent": true
          }
        ],
        "items": [
          {
            "name": "Businesses selling on WhatsApp",
            "line": "Leads arrive day and night and wait too long for a reply."
          },
          {
            "name": "Service businesses",
            "line": "The same questions about prices, slots and locations, every day."
          },
          {
            "name": "Growing teams",
            "line": "Repeated research, data entry or reporting that eats hours each week."
          }
        ]
      },
      {
        "type": "compare",
        "eyebrow": "The problem",
        "title": [
          "Slow replies",
          {
            "t": "lose sales.",
            "accent": true
          }
        ],
        "without": {
          "name": "Without an agent",
          "points": [
            "Leads wait hours for an answer",
            "The same questions answered by hand",
            "No record of what was promised",
            "Nights and weekends missed"
          ]
        },
        "with": {
          "name": "With an MK7 AI agent",
          "points": [
            "Replies in seconds, in the customer's language",
            "Qualifying questions asked every time",
            "Every chat logged and searchable",
            "Hard cases handed to a person"
          ]
        }
      },
      {
        "type": "list",
        "eyebrow": "What's included",
        "title": [
          "What goes into",
          {
            "t": "your agent.",
            "accent": true
          }
        ],
        "items": [
          {
            "name": "Job description",
            "line": "What the agent may and may not do, written with you before anything is built."
          },
          {
            "name": "Knowledge",
            "line": "Your services, policies and answers, kept in one place you can update."
          },
          {
            "name": "Channels",
            "line": "WhatsApp through the official Business Platform, website chat, Instagram DMs or email."
          },
          {
            "name": "Connections",
            "line": "Your CRM, calendar, store or sheets, so the agent can book, look up and record."
          },
          {
            "name": "Human handover",
            "line": "Clear rules for when a person takes over, with the full chat attached."
          },
          {
            "name": "Logs and review",
            "line": "Every conversation saved, with regular reviews to improve answers."
          }
        ]
      },
      {
        "type": "flow",
        "eyebrow": "The process",
        "title": [
          "How we build",
          {
            "t": "an AI agent.",
            "accent": true
          }
        ],
        "steps": [
          {
            "name": "Map the job",
            "line": "Real chats and tasks reviewed to decide what the agent should handle."
          },
          {
            "name": "Build and connect",
            "line": "Agent written, knowledge loaded, tools connected."
          },
          {
            "name": "Test with real cases",
            "line": "Tested on past conversations and edge cases before going live."
          },
          {
            "name": "Launch and watch",
            "line": "Live with monitoring, then improved from real conversations."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is the difference between an AI agent and a chatbot?",
        "a": "A classic chatbot follows a fixed menu of buttons. An AI agent understands free text, decides the next step and can use tools, such as checking a calendar, creating a CRM contact or looking up an order."
      },
      {
        "q": "Which AI model do you use?",
        "a": "Mostly Claude by Anthropic, chosen for careful, reliable answers. The model is picked per job, and your data is only used to run your agent."
      },
      {
        "q": "Can the agent speak Arabic?",
        "a": "Yes. Agents can reply in Arabic, English, French and Arabizi, and switch to the customer's language."
      },
      {
        "q": "What if the agent does not know the answer?",
        "a": "It says so and hands the conversation to a person on your team, with the chat history attached. It is not allowed to invent prices or promises."
      }
    ],
    "closer": [
      "Let's give your team",
      {
        "t": "a tireless teammate.",
        "accent": true
      }
    ]
  },
  {
    "slug": "custom-software",
    "name": "Custom Software",
    "seoTitle": "Custom Software Development: Web Apps, Portals and SaaS",
    "seoDescription": "Custom web apps, client portals, dashboards and SaaS products designed, built, hosted and maintained by MK7 Media's developers for growing businesses.",
    "eyebrow": "Custom software · web apps and SaaS",
    "title": [
      "Software shaped",
      {
        "t": "around your business.",
        "accent": true
      }
    ],
    "lede": "Web apps, portals, dashboards and SaaS products for work that off the shelf tools do not fit, built, hosted and maintained by our developers.",
    "answer": "Custom software development means building a web app or internal tool for work that off the shelf software does not fit, such as a client portal, booking system, dashboard or SaaS product. MK7 scopes it with you, designs the screens, builds and hosts it, connects it to your other tools and keeps maintaining it after launch.",
    "visual": "crm",
    "blocks": [
      {
        "type": "audiences",
        "eyebrow": "Who it's for",
        "title": [
          "When nothing",
          {
            "t": "off the shelf fits.",
            "accent": true
          }
        ],
        "items": [
          {
            "name": "Operations stuck in spreadsheets",
            "line": "Orders, bookings or jobs tracked by hand across sheets and chats."
          },
          {
            "name": "Businesses serving clients online",
            "line": "Clients need a portal to see orders, files, results or invoices."
          },
          {
            "name": "Founders with a product idea",
            "line": "A SaaS or platform that needs to go from idea to paying users."
          }
        ]
      },
      {
        "type": "list",
        "eyebrow": "What's included",
        "title": [
          "From first sketch",
          {
            "t": "to live software.",
            "accent": true
          }
        ],
        "items": [
          {
            "name": "Scoping",
            "line": "Users, screens, data and the smallest version worth building first."
          },
          {
            "name": "Design",
            "line": "Clickable screens approved before development starts."
          },
          {
            "name": "Development",
            "line": "Modern web stack, accounts and roles, payments and integrations as needed."
          },
          {
            "name": "Hosting and security",
            "line": "Hosted, backed up and monitored, with access you control."
          },
          {
            "name": "Integrations",
            "line": "Connected to your CRM, WhatsApp, Stripe, Shopify or other tools."
          },
          {
            "name": "Maintenance",
            "line": "Fixes, updates and new features after launch."
          }
        ]
      },
      {
        "type": "flow",
        "eyebrow": "The process",
        "title": [
          "How we build",
          {
            "t": "your software.",
            "accent": true
          }
        ],
        "steps": [
          {
            "name": "Scope",
            "line": "We define the first version, the users and what success looks like."
          },
          {
            "name": "Design",
            "line": "Screens and flows designed and approved."
          },
          {
            "name": "Build in steps",
            "line": "Working software shown to you regularly, not only at the end."
          },
          {
            "name": "Launch and support",
            "line": "Go live, train your team and keep improving it."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who owns the code?",
        "a": "You do, once the project is paid. We agree ownership, hosting and access in writing before work starts."
      },
      {
        "q": "Should I build custom software or use an existing tool?",
        "a": "Use an existing tool when one fits well enough. Build when your process is a real advantage or the workarounds cost more than building. We tell you honestly on the first call."
      },
      {
        "q": "Can you add AI to the software?",
        "a": "Yes, where it helps: reading documents, sorting requests, drafting replies or answering questions from your data."
      },
      {
        "q": "Do you maintain the software after launch?",
        "a": "Yes. We can host, monitor and keep improving it, or hand it over to your own team with documentation."
      }
    ],
    "closer": [
      "Let's build the tool",
      {
        "t": "your team is missing.",
        "accent": true
      }
    ]
  },
];

/* Extra sections, inserted at a position in each page's flow. */
const EXTRA: Record<string, { at: number; block: Block }[]> = {
  "paid-ads": [
    {
      at: 1,
      block: {
        type: "platforms",
        eyebrow: "Where we run",
        title: ["Wherever your buyers", { t: "are scrolling.", accent: true }],
        items: [
          { icon: "meta", name: "Meta", line: "Facebook and Instagram. Our home turf, from first sale to scale." },
          { icon: "google", name: "Google", line: "Search and Performance Max for people already looking." },
          { icon: "youtube", name: "YouTube", line: "Video that builds demand before they search." },
          { icon: "tiktok", name: "TikTok", line: "Native content that reaches the next wave of buyers." },
        ],
      },
    },
    { at: 4, block: { type: "statement", tag: "Local service brand", big: "8.5x", line: "return on ad spend. 41% of leads became paying customers." } },
  ],
  "whatsapp-automation": [
    {
      at: 1,
      block: {
        type: "compare",
        eyebrow: "Why it matters",
        title: ["What Meta sees", { t: "changes everything.", accent: true }],
        without: { name: "Without our platform", points: ["Meta sees a chat started", "Ads find people who like to chat", "Sales happen, nobody gets credit", "Budget decisions are guesses"] },
        with: { name: "With MK7", points: ["Meta sees the actual sale", "Ads find people who buy", "Every sale matched to its ad", "Budget moves to what sells"] },
      },
    },
    {
      at: 99,
      block: {
        type: "flow",
        eyebrow: "Getting set up",
        title: ["Live in days,", { t: "not months.", accent: true }],
        steps: [
          { name: "Strategy call", line: "How you sell on WhatsApp today and what you want it to do." },
          { name: "Connect", line: "Your number joins our approved platform. Your team keeps chatting." },
          { name: "Train", line: "The bot learns your products, prices, tone and rules." },
          { name: "Go live", line: "Sales start flowing back to Meta. We watch every week." },
        ],
      },
    },
  ],
  ecommerce: [
    {
      at: 2,
      block: {
        type: "flow",
        eyebrow: "From idea to orders",
        title: ["How a store", { t: "comes to life.", accent: true }],
        steps: [
          { name: "Brand and plan", line: "Products, pricing, offer and the look of the store." },
          { name: "Build on Shopify", line: "Custom coded theme, product pages that sell, checkout set up." },
          { name: "Track everything", line: "Pixel, Conversions API and analytics before launch day." },
          { name: "Launch and scale", line: "Ads go live, winners get more budget, the store keeps improving." },
        ],
      },
    },
    {
      at: 3,
      block: {
        type: "examples",
        eyebrow: "Built in automations",
        title: ["The store that", { t: "follows up for you.", accent: true }],
        items: [
          { from: "A cart gets abandoned", to: "A WhatsApp reminder brings them back to checkout" },
          { from: "An order is placed", to: "Confirmation and delivery updates, automatically" },
          { from: "A package is delivered", to: "A review request at the right moment" },
          { from: "A customer buys once", to: "The right offer later, so they buy again" },
        ],
      },
    },
    {
      at: 99,
      block: {
        type: "list",
        eyebrow: "Inside every store",
        title: ["Small details,", { t: "big difference.", accent: true }],
        items: [
          { name: "Product pages that sell", line: "Photos, proof and answers placed where buyers look." },
          { name: "Bundles and upsells", line: "Bigger orders without bigger ad budgets." },
          { name: "Reviews", line: "Social proof collected and shown automatically." },
          { name: "More than one market", line: "Currencies, languages and delivery set up per country." },
          { name: "Speed", line: "Quick on every phone, because slow stores lose sales." },
        ],
      },
    },
    { at: 99, block: { type: "statement", tag: "New brand", big: "$30K", line: "in monthly revenue within 90 days of launch." } },
  ],
  websites: [
    {
      at: 99,
      block: {
        type: "flow",
        eyebrow: "How we build",
        title: ["Clear steps,", { t: "no surprises.", accent: true }],
        steps: [
          { name: "Plan", line: "Goals, pages and the one action every visitor should take." },
          { name: "Design", line: "A look that fits your brand, shown to you before we build." },
          { name: "Build", line: "Shopify or custom code, fast and mobile first." },
          { name: "Launch and care", line: "Tracking, SEO basics, hosting and updates handled." },
        ],
      },
    },
  ],
  "ai-automation": [
    {
      at: 1,
      block: {
        type: "platforms",
        eyebrow: "What we connect",
        title: ["The tools you use,", { t: "working as one.", accent: true }],
        items: [
          { icon: "highlevel", name: "CRM", line: "HighLevel and most CRMs with an API." },
          { icon: "whatsapp", name: "WhatsApp", line: "Messages, replies and follow ups." },
          { icon: "shopify", name: "Shopify", line: "Orders, customers and stock." },
          { icon: "claude", name: "AI models", line: "Writing, sorting and summarising, done for you." },
        ],
      },
    },
    {
      at: 99,
      block: {
        type: "flow",
        eyebrow: "How it starts",
        title: ["Find the time sinks.", { t: "Remove them.", accent: true }],
        steps: [
          { name: "Map", line: "We walk through how work moves through your business today." },
          { name: "Pick", line: "The automations that save the most hours, first." },
          { name: "Build", line: "Connected, tested and documented." },
          { name: "Improve", line: "We watch it run and keep adding." },
        ],
      },
    },
  ],
  crm: [
    {
      at: 1,
      block: {
        type: "list",
        eyebrow: "What's inside",
        title: ["One place for", { t: "every customer.", accent: true }],
        items: [
          { name: "Pipelines", line: "Every deal, every stage, visible at a glance." },
          { name: "One inbox", line: "WhatsApp, SMS, email and social messages together." },
          { name: "Automations", line: "Follow ups, reminders and tasks that run themselves." },
          { name: "Calendars", line: "Booking links, reminders and fewer no shows." },
          { name: "Reporting", line: "Where leads come from and which ones close." },
        ],
      },
    },
    {
      at: 99,
      block: {
        type: "flow",
        eyebrow: "How we roll it out",
        title: ["Set up once.", { t: "Used every day.", accent: true }],
        steps: [
          { name: "Map your sales", line: "How a lead becomes a client in your business." },
          { name: "Build", line: "Pipelines, automations and integrations to match." },
          { name: "Move your data", line: "Contacts and history brought over cleanly." },
          { name: "Train the team", line: "So it actually gets used, not just installed." },
        ],
      },
    },
  ],
  seo: [
    {
      at: 1,
      block: {
        type: "examples",
        eyebrow: "What buyers type",
        title: ["Be the answer", { t: "they find.", accent: true }],
        items: [
          { from: "\"best clinic near me\"", to: "Your Google Business Profile, top of the map" },
          { from: "\"how much does it cost to\"", to: "Your article, answering it clearly" },
          { from: "\"which agency should I use\"", to: "Your name in the AI answer" },
          { from: "\"your brand name\"", to: "Your site, reviews and socials, all consistent" },
        ],
      },
    },
    {
      at: 99,
      block: {
        type: "flow",
        eyebrow: "How it works",
        title: ["Fix, build,", { t: "then grow.", accent: true }],
        steps: [
          { name: "Audit", line: "What Google sees today and what is holding you back." },
          { name: "Fix", line: "Technical issues, speed and structure first." },
          { name: "Build", line: "Business profile, content and the facts AI tools rely on." },
          { name: "Grow", line: "New content every month and a report on what moved." },
        ],
      },
    },
  ],
  "content-social": [
    {
      at: 99,
      block: {
        type: "audiences",
        eyebrow: "Formats that work",
        title: ["Made for", { t: "the feed.", accent: true }],
        items: [
          { name: "Product content", line: "Your product, shown the way people actually use it." },
          { name: "Creator style", line: "Real people talking to camera, the format that sells." },
          { name: "Founder led", line: "Your story, told by you, built for trust." },
        ],
      },
    },
    {
      at: 99,
      block: {
        type: "flow",
        eyebrow: "Every month",
        title: ["A rhythm that", { t: "never misses.", accent: true }],
        steps: [
          { name: "Plan", line: "Ideas built from what is already working." },
          { name: "Shoot", line: "A shoot day that covers the whole month." },
          { name: "Edit", line: "Fast hooks, clean pacing, on brand." },
          { name: "Post and learn", line: "Published, measured and fed into the next month." },
        ],
      },
    },
  ],
};

for (const s of SERVICE_DEFS) {
  for (const e of [...(EXTRA[s.slug] ?? [])].sort((a, b) => b.at - a.at)) {
    s.blocks.splice(Math.min(e.at, s.blocks.length), 0, e.block);
  }
}

export const getService = (slug: string) => SERVICE_DEFS.find((s) => s.slug === slug);
