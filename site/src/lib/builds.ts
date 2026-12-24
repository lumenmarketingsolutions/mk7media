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
];

export const getBuild = (slug: string) => BUILDS.find((b) => b.slug === slug);
