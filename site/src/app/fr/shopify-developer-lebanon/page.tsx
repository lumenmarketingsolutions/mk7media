import { FrLanding, frMetadata, type FrLandingData } from "../_components/fr-landing";

/* Landing page française pour les recherches « développeur Shopify au Liban » et « boutique Shopify Liban ».
   Version française de /shopify-developer-lebanon. */

const PATH = "/fr/shopify-developer-lebanon";
const EN = "/shopify-developer-lebanon";

export const metadata = frMetadata({
  title: "Développeur Shopify au Liban : configuration | MK7 Media",
  description:
    "Développeur Shopify au Liban. MK7 Media crée des boutiques Shopify avec paiement à la livraison, commandes WhatsApp, en arabe et anglais, prêtes à vendre.",
  path: PATH,
  enPath: EN,
});

const D: FrLandingData = {
  path: PATH,
  enPath: EN,
  eyebrow: "Shopify · Beyrouth, Liban",
  lede: "Boutiques Shopify conçues au Liban pour les acheteurs libanais et du Golfe : rapides, faciles à gérer, et adaptées à la façon dont les gens paient et commandent ici.",
  pricing:
    "Il n’existe pas de forfait Shopify unique qui convienne à toutes les boutiques. Le prix dépend du nombre de produits, du design, des langues, ainsi que des applications et intégrations dont vous avez besoin. Lors d’un appel stratégique gratuit, nous étudions ce que vous vendez et votre façon de vendre, puis nous vous remettons un périmètre clair et un devis avant le début de tout travail.",
  h: {
    h1: ["Développeur Shopify", { t: "au Liban.", accent: true }],
    intro: ["Une boutique qui", "vend pendant que vous dormez."],
    get: ["Ce que nos boutiques", "Shopify", { t: "incluent.", accent: true }],
    steps: ["Comment nous", { t: "construisons.", accent: true }],
    pricing: ["Tarifs Shopify", "au Liban."],
    faq: ["Shopify au Liban,", { t: "expliqué.", accent: true }],
    closer: ["Construisons", { t: "votre boutique.", accent: true }],
  },
  intro: [
    "Vendre en ligne au Liban a ses propres règles. Beaucoup de clients paient à la livraison, posent leurs questions sur WhatsApp avant d’acheter, et passent de l’arabe à l’anglais. Une boutique conçue pour un autre marché passe à côté de tout cela.",
    "MK7 Media crée des boutiques Shopify à Beyrouth pour des marques du Liban et du Golfe. Nous concevons la boutique, configurons les produits, les options de livraison et de paiement, connectons WhatsApp et ajoutons le suivi de vos publicités, pour que la boutique soit prête à recevoir des commandes et à se développer avec le trafic payant.",
  ],
  get: [
    {
      n: "Conception de la boutique",
      l: "Un thème Shopify propre et rapide, configuré autour de votre marque et de vos produits, conçu d’abord pour mobile, car la plupart de vos acheteurs font leurs achats sur leur téléphone.",
    },
    {
      n: "Produits, livraison et paiements",
      l: "Produits, variantes, collections, zones et tarifs de livraison, ainsi que le paiement à la livraison et les options de paiement adaptées à votre marché.",
    },
    {
      n: "Commandes via WhatsApp",
      l: "Boutons WhatsApp et parcours de commande pour que les acheteurs puissent poser une question ou confirmer une commande dans l’application qu’ils utilisent déjà.",
    },
    {
      n: "Arabe et anglais",
      l: "Une boutique qui fonctionne dans les deux langues, pour que chaque client la lise dans celle qui lui convient.",
    },
    {
      n: "Suivi pour les publicités",
      l: "Pixel Meta, Conversions API et balises Google installés correctement, pour que vos publicités apprennent à partir de vrais achats dès le premier jour.",
    },
  ],
  steps: [
    { n: "Planification", l: "Nous convenons des produits, pages, langues, options de livraison et de paiement avant le début du design." },
    { n: "Conception et développement", l: "Nous construisons la boutique, importons vos produits et connectons les applications, WhatsApp et le suivi." },
    { n: "Tests", l: "Commandes, tarifs de livraison, paiements et e-mails sont testés de bout en bout sur téléphone et ordinateur." },
    { n: "Lancement et croissance", l: "La boutique est mise en ligne, nous vous montrons comment la gérer, et nous pouvons générer du trafic grâce aux publicités et au SEO." },
  ],
  faq: [
    {
      q: "Combien coûte une boutique Shopify au Liban ?",
      a: "Cela dépend du nombre de produits, du design et des fonctionnalités dont vous avez besoin. Shopify facture aussi son propre abonnement mensuel. Réservez un appel stratégique gratuit et nous définirons le périmètre avant que vous ne vous engagiez.",
    },
    {
      q: "Les boutiques Shopify au Liban peuvent-elles accepter le paiement à la livraison ?",
      a: "Oui. Le paiement à la livraison peut être configuré comme option de paiement, et de nombreuses boutiques libanaises s’appuient dessus. Nous le configurons avec vos zones et tarifs de livraison.",
    },
    {
      q: "Pouvez-vous transférer ma boutique vers Shopify depuis une autre plateforme ?",
      a: "Oui. Nous pouvons transférer les produits et le contenu depuis WooCommerce, les boutiques Instagram ou d’autres plateformes vers Shopify.",
    },
    {
      q: "Vais-je pouvoir gérer la boutique moi-même ?",
      a: "Oui. Shopify est conçu pour que les propriétaires ajoutent des produits, modifient les prix et traitent les commandes sans développeur, et nous vous montrons comment faire.",
    },
    {
      q: "Concevez-vous aussi des boutiques pour les acheteurs du Golfe ?",
      a: "Oui. Nous créons des boutiques qui vendent au Liban, aux Émirats arabes unis, en Arabie saoudite et dans d’autres marchés du Golfe, avec la bonne devise, la bonne langue et la bonne configuration de livraison.",
    },
    {
      q: "Pouvez-vous aussi diffuser des publicités pour la boutique ?",
      a: "Oui. MK7 gère les publicités Meta et Google, et nous configurons le suivi pendant la création pour que la boutique soit prête pour les publicités dès le premier jour.",
    },
  ],
  svc: {
    name: "Développement de boutiques Shopify au Liban",
    type: "Développement de sites e-commerce",
    description: "Conception et configuration de boutiques Shopify, commandes via WhatsApp, arabe et anglais, et suivi publicitaire pour les marques du Liban et du Golfe.",
    crumb: "Développeur Shopify au Liban",
  },
  links: [
    { href: "/fr/ecommerce-website-lebanon", n: "Site e-commerce au Liban", l: "Boutiques en ligne conçues pour vendre au Liban." },
    { href: "/blog/shopify-store-lebanon", n: "Boutique Shopify au Liban : guide (en anglais)", l: "Ce qu’il faut savoir avant d’ouvrir une boutique Shopify." },
    { href: "/services/ecommerce", n: "Services e-commerce (en anglais)", l: "Comment nous concevons et développons les boutiques en ligne." },
    { href: "/fr/meta-ads-agency-lebanon", n: "Agence Meta Ads au Liban", l: "Attirez des acheteurs vers votre nouvelle boutique." },
    { href: "/blog/whatsapp-marketing-lebanon", n: "Marketing WhatsApp au Liban (en anglais)", l: "Transformez les conversations en commandes." },
    { href: "/work", n: "Nos réalisations (en anglais)", l: "Boutiques et résultats des clients de MK7." },
  ],
};

export default function FrShopifyDeveloperLebanon() {
  return <FrLanding d={D} />;
}
