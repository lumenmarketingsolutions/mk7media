/* Live sites MK7 built (portfolio case studies at /work/<slug>). Facts only: what the brand is, what was built and why.
   No results numbers until MaryKate gives real ones. MK Atelier is MK7's own brand, so it is labelled in-house. */

export type Build = {
  slug: string;
  name: string;
  url: string;
  tag: string;
  platform: string;
  title: string;
  description: string;
  summary: string;
  challenge: string[];
  solution: string[];
  built: string[];
  /* Optional case study fields. Each section only renders when filled with real, client-approved data. */
  goal?: string;
  timeline?: string;
  results?: { value: string; label: string; note?: string }[];
  images?: { src: string; alt: string; caption?: string }[];
  quote?: { text: string; name: string; role: string };
};

export const BUILDS: Build[] = [
  {
    slug: "mk-atelier",
    name: "MK Atelier",
    url: "https://mkatelier.club",
    tag: "In-house brand · Luxury décor ecommerce",
    platform: "Shopify",
    title: "MK Atelier: a Shopify store for luxury sculpture and décor",
    description: "How MK7 built and runs MK Atelier, its own Shopify store for luxury sculptures and statement décor, shipped worldwide.",
    summary:
      "MK Atelier is MK7's own ecommerce brand: luxury sculptures, animal statues and statement décor for homes, offices and collectors, shipped worldwide. We use it as a live test bed for the store design, content and organic growth systems we build for clients.",
    challenge: [
      "High value décor is bought with the eyes first. Buyers need to trust a store they have never heard of before they pay for a sculpture shipped from abroad.",
      "The catalogue covers very different pieces, from abstract forms and busts to pedestals and wall sculpture, so customers need a clear way to browse by style.",
    ],
    solution: [
      "A clean, image led Shopify store with collections by form and material, so a visitor can find abstract pieces, figures, animal forms or wall sculpture in one tap.",
      "Trust built into the page: worldwide delivery terms shown up front, seasonal offers in a slim banner, and product pages that focus on the piece.",
      "Organic growth instead of paid ads: short form video, Instagram and search friendly product and collection pages.",
    ],
    built: ["Shopify store design and setup", "Collection structure and navigation", "Product page layout", "SEO for products and collections", "Short form video content"],
  },
  {
    slug: "silvaura",
    name: "Silvaura",
    url: "https://silvaura.org",
    tag: "Jewellery ecommerce · Custom build",
    platform: "Custom website (Next.js)",
    title: "Silvaura: a custom jewellery store built in Next.js",
    description: "How MK7 built Silvaura, a custom coded jewellery store with collections for moissanite, tennis and holiday pieces.",
    summary:
      "Silvaura sells fine jewellery: necklaces, earrings, moissanite rings, bracelets, bangles, charms and sets. MK7 built the store as a custom coded website rather than a template, so the brand controls every detail of how its collections look and load.",
    challenge: [
      "Jewellery shoppers compare a lot before they buy, so the store has to feel premium and load fast on a phone.",
      "Products sit in two overlapping structures, by collection (Moissanite, Tennis, Amour, Holiday) and by category (rings, necklaces, earrings), and both need to be easy to browse.",
    ],
    solution: [
      "A custom Next.js storefront with menus for both collections and categories, so a shopper can browse the way they think.",
      "Clean product pages and policies pages that answer delivery and return questions before they are asked.",
      "A structure that can grow with new collections without a redesign.",
    ],
    built: ["Custom website development (Next.js)", "Collection and category structure", "Product and policy pages", "Mobile first design"],
  },
  {
    slug: "nostalgia-fridge",
    name: "Nostalgia Fridge",
    url: "https://nostalgiafridge.com",
    tag: "Product launch · Shopify, Lebanon",
    platform: "Shopify",
    title: "Nostalgia Fridge: launching a retro fridge brand in Lebanon",
    description: "How MK7 built the Nostalgia Fridge Shopify store for Lebanon, with cash on delivery, free Beirut delivery and early bird launch pricing.",
    summary:
      "Nostalgia Fridge sells retro style fridges in Lebanon, with a 1950s look on the outside and modern cooling inside. MK7 built the Shopify store for the launch, set up for the way Lebanese customers actually buy.",
    challenge: [
      "A fridge is a considered purchase. A new brand has to earn trust quickly, especially when buyers in Lebanon prefer to pay when the product arrives.",
      "The launch needed a reason to buy early, without discounting the brand for good.",
    ],
    solution: [
      "Cash on delivery and free delivery in Beirut stated clearly on the store, removing the two biggest objections.",
      "An early bird pricing message for the launch period, shown across the site.",
      "A short, focused store (home, catalogue, contact) so the product, not the menu, gets the attention.",
    ],
    built: ["Shopify store design and setup", "Cash on delivery checkout", "Launch offer messaging", "Product pages"],
  },
  {
    slug: "links-beirut",
    name: "Links Beirut",
    url: "https://linksbeirut.com",
    tag: "Jewellery ecommerce · Shopify, Lebanon",
    platform: "Shopify",
    title: "Links Beirut: a Shopify jewellery store for Lebanon",
    description: "How MK7 built the Links Beirut Shopify store for waterproof, mirror finish jewellery, with free delivery across Lebanon and a lifetime warranty.",
    summary:
      "Links Beirut sells waterproof, mirror finish jewellery for men and women: bracelets, necklaces, rings and earrings. MK7 built the Shopify store around the two things that make the brand different, jewellery you can wear every day and a lifetime warranty on every order.",
    challenge: [
      "Online jewellery buyers in Lebanon worry about two things: will it tarnish, and what happens if something goes wrong. A new store has to answer both before anyone adds to cart.",
      "The range is wide, so shoppers need to find the right piece quickly on a phone, whether they browse by type or by style.",
    ],
    solution: [
      "The lifetime warranty, waterproof finish and free delivery all over Lebanon sit in the banner and on the home page, so the main objections are answered on the first screen.",
      "Clear category navigation for bracelets, necklaces, rings and earrings, plus collections by style, with a wishlist and customer accounts for repeat buyers.",
      "A slim seasonal offer banner for sales such as buy two, get one free, so promotions can change without redesigning the store.",
    ],
    built: ["Shopify store design and setup", "Category and collection structure", "Offer and trust banners", "Wishlist and customer accounts", "Mobile first product pages"],
  },
];

export const getBuild = (slug: string) => BUILDS.find((b) => b.slug === slug);
