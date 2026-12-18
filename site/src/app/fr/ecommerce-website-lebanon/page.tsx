import { FrLanding, frMetadata, type FrLandingData } from "../_components/fr-landing";

/* Landing page française pour les recherches "conception de site e-commerce au Liban" et "boutique Shopify au Liban".
   Version française de /ecommerce-website-lebanon. */

const PATH = "/fr/ecommerce-website-lebanon";
const EN = "/ecommerce-website-lebanon";

export const metadata = frMetadata({
  title: "Site e-commerce au Liban : agence Shopify | MK7 Media",
  description:
    "Boutiques Shopify au Liban avec paiement à la livraison, commandes WhatsApp et suivi Meta. MK7 Media les construit puis gère les publicités qui vendent.",
  path: PATH,
  enPath: EN,
});

const D: FrLandingData = {
  path: PATH,
  enPath: EN,
  eyebrow: "Boutiques en ligne · Shopify · Liban",
  lede: "Des boutiques Shopify pensées pour la façon dont on achète réellement au Liban : paiement à la livraison, commandes WhatsApp et tout depuis le téléphone. Puis les publicités pour les remplir de commandes.",
  pricing:
    "Le coût d’un site e-commerce dépend de la taille de votre catalogue, du niveau de personnalisation du design, des options de paiement et de livraison dont vous avez besoin, et de la question de savoir si vous voulez que nous gérions les publicités après le lancement. Une marque qui lance dix produits et une boutique qui écoule des centaines d’articles sur plusieurs marchés ont besoin de travaux très différents. Réservez un appel stratégique gratuit : nous définirons le périmètre de la boutique avec vous et vous enverrons un devis clair, avec le coût de l’abonnement Shopify expliqué séparément.",
  h: {
    h1: ["Sites e-commerce", { t: "au Liban.", accent: true }],
    intro: ["Vendre en ligne", "à la libanaise."],
    get: ["Ce qui compose", { t: "chaque boutique.", accent: true }],
    steps: ["Comment votre boutique", { t: "prend forme.", accent: true }],
    pricing: ["Tarifs de boutique en ligne", "au Liban."],
    faq: ["Boutiques en ligne au Liban,", { t: "nos réponses.", accent: true }],
    closer: ["Construisons la boutique", { t: "et les ventes.", accent: true }],
  },
  intro: [
    "Une boutique en ligne au Liban doit gérer des choses auxquelles une boutique en Europe pense rarement. Beaucoup de clients préfèrent payer en espèces à la livraison. Beaucoup préfèrent envoyer un message WhatsApp plutôt que remplir un formulaire de paiement. Les frais de livraison varient selon la zone, et la plupart des visites viennent d’un téléphone, directement depuis une publicité Instagram.",
    "MK7 Media est une agence de sites e-commerce basée à Beyrouth. Nous construisons chaque boutique en ligne sur Shopify, car c’est la façon la plus fiable de la gérer, et nous programmons le thème sur mesure pour qu’il ressemble à votre marque et se charge comme elle. Le paiement est configuré pour les cartes, le paiement à la livraison et les commandes WhatsApp. Le pixel et la Conversions API sont installés avant le lancement, afin que chaque commande apprenne à vos publicités qui chercher ensuite.",
    "Ensuite, nous restons à vos côtés. La plupart de nos clients e-commerce nous confient aussi la gestion des campagnes Meta et Google, pour qu’une seule équipe soit responsable de la boutique et des ventes qui en découlent.",
  ],
  get: [
    {
      n: "Thème Shopify codé sur mesure",
      l: "Votre marque, pas un modèle standard. Pages produits, collections et panier conçus pour le pouce et rapides sur chaque téléphone.",
    },
    {
      n: "Paiement à la livraison et commandes WhatsApp",
      l: "Un paiement qui propose le paiement à la livraison, le paiement par carte et la possibilité de commander sur WhatsApp, rendu aussi simple que possible.",
    },
    {
      n: "Chaque commande suivie",
      l: "Pixel Meta, Conversions API et analyses configurés pour que vos publicités apprennent des achats réels, y compris les commandes à la livraison.",
    },
    {
      n: "Automatisations de suivi",
      l: "Rappels de paniers abandonnés sur WhatsApp, confirmations de commande, mises à jour de livraison et demandes d’avis, envoyés automatiquement.",
    },
    {
      n: "Des commandes plus importantes",
      l: "Lots, ventes incitatives et avis placés là où l’acheteur regarde, pour que chaque visiteur dépense davantage sans budget publicitaire plus élevé.",
    },
    {
      n: "Des publicités qui amplifient ce qui se vend",
      l: "Campagnes Meta et Performance Max conçues pour les achats une fois la boutique en ligne, avec le budget orienté vers les produits qui se vendent.",
    },
  ],
  steps: [
    { n: "La marque et le plan", l: "Vos produits, vos prix, votre offre, vos zones de livraison et le style de la boutique." },
    { n: "Construction sur Shopify", l: "Thème codé sur mesure, pages produits qui vendent, paiement et paiement à la livraison configurés." },
    { n: "Tout suivre", l: "Pixel, Conversions API et analyses vérifiés avant le jour du lancement." },
    { n: "Lancement et croissance", l: "Les publicités sont en ligne, les produits gagnants reçoivent plus de budget et la boutique continue de s’améliorer." },
  ],
  faq: [
    {
      q: "Combien coûte un site e-commerce au Liban ?",
      a: "Cela dépend de l’ampleur du projet : le nombre de produits, le niveau de personnalisation du design, la configuration du paiement et de la livraison, et le fait que nous gérions aussi les publicités. Réservez un appel stratégique gratuit et nous vous donnerons un devis clair pour votre boutique.",
    },
    {
      q: "Une boutique Shopify au Liban peut-elle accepter le paiement à la livraison ?",
      a: "Oui. Le paiement à la livraison peut être proposé au moment de la commande, et nous le configurons pour que les commandes à la livraison restent suivies et remontées à vos publicités.",
    },
    {
      q: "Les clients peuvent-ils commander via WhatsApp au lieu du panier ?",
      a: "Oui. Nous pouvons ajouter la commande WhatsApp à la boutique, et avec notre application Meta approuvée, les conversations qui se transforment en commandes sont comptées comme ventes dans vos publicités.",
    },
    {
      q: "Pourquoi Shopify et pas une autre plateforme ?",
      a: "C’est la façon la plus fiable de gérer une boutique en ligne. Nous programmons le thème par-dessus, ce qui vous donne la stabilité de Shopify avec une boutique qui ressemble à votre marque.",
    },
    {
      q: "J’ai déjà une boutique en ligne. Pouvez-vous l’améliorer ?",
      a: "Oui. Nous auditons la boutique, le suivi et les publicités, puis nous corrigeons ce qui freine les ventes.",
    },
    {
      q: "Puis-je vendre hors du Liban depuis la même boutique ?",
      a: "Oui. Shopify gère plusieurs marchés, et nous configurons les devises, les langues et la livraison pour chaque pays.",
    },
    {
      q: "Gérez-vous aussi les publicités de la boutique ?",
      a: "Oui. La plupart de nos clients e-commerce nous confient la création de la boutique et la gestion des publicités, pour qu’une seule équipe soit responsable du résultat.",
    },
  ],
  svc: {
    name: "Création de sites e-commerce au Liban",
    type: "Développement de boutiques Shopify",
    description: "Boutiques Shopify codées sur mesure pour les marques libanaises, avec paiement à la livraison, commandes WhatsApp, suivi des achats et publicités.",
    crumb: "Sites e-commerce au Liban",
  },
  links: [
    { href: "/fr/website-design-lebanon", n: "Création de sites au Liban", l: "Sites de services, sites d’entreprise et applications web." },
    { href: "/fr/meta-ads-agency-lebanon", n: "Publicités Facebook et Instagram au Liban", l: "Publicités Facebook et Instagram qui remplissent votre boutique de commandes." },
    { href: "/fr", n: "Agence de marketing digital au Liban", l: "Tout ce que MK7 propose aux marques libanaises." },
    { href: "/blog/shopify-store-lebanon", n: "Lancer une boutique Shopify au Liban (en anglais)", l: "Paiements, paiement à la livraison, zones de livraison et suivi." },
    { href: "/blog/track-whatsapp-sales-meta-ads", n: "Comment suivre les ventes WhatsApp depuis vos publicités Meta (en anglais)", l: "Comptez les commandes passées dans la conversation." },
    { href: "/services/ecommerce", n: "Services e-commerce (en anglais)", l: "Boutiques Shopify conçues pour vendre, avec le trafic qui les alimente." },
    { href: "/work", n: "Nos réalisations (en anglais)", l: "Résultats des clients MK7 en e-commerce et publicité." },
  ],
};

export default function FrEcommerceWebsiteLebanon() {
  return <FrLanding d={D} />;
}
