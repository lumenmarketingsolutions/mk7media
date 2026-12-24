import { websitePlans, priceNotes, usdLabel } from "@/lib/prices";
import { FrLanding, frMetadata, type FrLandingData } from "../_components/fr-landing";

/* Page française pour « développeur Shopify Québec », « agence Shopify Montréal », « boutique Shopify bilingue ».
   Version française de /shopify-developer-canada (pas de version arabe). Vocabulaire québécois.
   MK7 n'a pas de bureau au Canada : l'équipe travaille à distance depuis Beyrouth. Prix publiés en dollars US (lib/prices.ts). */

const PATH = "/fr/shopify-developer-canada";
const EN = "/shopify-developer-canada";

export const metadata = frMetadata({
  title: "Développeur Shopify au Canada et au Québec | MK7",
  description:
    "Boutiques Shopify bilingues pour marques québécoises et canadiennes : TPS, TVQ et TVH, paiements, livraison et suivi des ventes.",
  path: PATH,
  enPath: EN,
  noAr: true,
  locale: "fr_CA",
});

const D: FrLandingData = {
  path: PATH,
  enPath: EN,
  area: "Canada",
  eyebrow: "Shopify · Canada et Québec, depuis Beyrouth",
  lede: "Des boutiques Shopify pour les marques québécoises et canadiennes, créées à distance par notre équipe à Beyrouth : vitrine en français et en anglais, modes de paiement attendus par les Canadiens, livraison et taxes claires, et un suivi qui compte chaque vente.",
  pricing:
    "Nos forfaits de boutique Shopify coûtent 300 $ US jusqu’à 200 produits, 500 $ US pour un catalogue plus grand et 1 000 $ US pour des produits illimités avec 3 mois de gestion de la boutique inclus. Ces prix sont les mêmes dans tous les pays où nous travaillons. L’abonnement Shopify et les applications payantes sont payés directement à Shopify.",
  plans: usdLabel(websitePlans("fr", { shopify: true })),
  priceNotes: priceNotes("fr", { which: true }),
  waText: "Bonjour MK7, je suis au Canada et j’aimerais une boutique Shopify. Quel forfait me convient ?",
  h: {
    h1: ["Développeur Shopify", { t: "au Canada et au Québec.", accent: true }],
    intro: ["Des boutiques Shopify pour le Canada,", "créées depuis Beyrouth."],
    get: ["Ce que notre équipe Shopify", { t: "construit pour vous.", accent: true }],
    steps: ["Comment se déroule", { t: "un projet Shopify.", accent: true }],
    pricing: ["Combien coûte une boutique Shopify", "au Canada ?"],
    faq: ["Shopify au Canada,", { t: "questions-réponses.", accent: true }],
    closer: ["Construisons une boutique", { t: "où les Canadiens achètent.", accent: true }],
  },
  intro: [
    "Shopify a été fondée à Ottawa et c’est l’une des façons les plus courantes de vendre en ligne au Canada. Bien la configurer pour le marché canadien demande plus qu’un thème : des prix en dollars canadiens, la TPS, la TVQ, la TVH et les taxes provinciales bien paramétrées, des tarifs et délais de livraison réalistes d’une province à l’autre et, pour la clientèle québécoise, une boutique en français.",
    "MK7 Media est une agence de marketing numérique basée à Beyrouth, au Liban. Nous n’avons pas de bureau au Canada et nous ne prétendons pas en avoir. Nous créons et améliorons des boutiques Shopify à distance, directement dans votre compte Shopify, et tout ce que nous construisons vous appartient.",
    "Nous construisons les boutiques comme notre équipe publicitaire en a besoin : des pages rapides, une information produit claire et un suivi configuré avant le lancement. Quand vos publicités Meta ou Google démarrent, chaque vente est comptée et les campagnes apprennent à partir de vrais achats.",
    "Montréal, Toronto et Ottawa ont sept heures de retard sur Beyrouth, et Vancouver dix. Nos appels ont donc lieu le matin chez vous et l’après-midi chez nous, à une heure fixe chaque semaine.",
  ],
  get: [
    { n: "Une vitrine en français et en anglais", l: "Shopify Markets ou une application de traduction configurés pour que la clientèle québécoise voie le français, avec des textes relus par une personne québécoise avant le lancement." },
    { n: "Des taxes bien configurées", l: "TPS, TVQ, TVH et taxes provinciales paramétrées dans Shopify, et des messages clairs sur les droits de douane pour les commandes qui traversent la frontière américaine. Votre comptable confirme la configuration finale." },
    { n: "Les paiements que les Canadiens attendent", l: "Cartes, Shop Pay, Apple Pay et Google Pay avec Shopify Payments, et le paiement différé lorsqu’il convient à vos produits." },
    { n: "Une livraison qui tient ses promesses", l: "Des tarifs et délais par province et pour les régions éloignées, pour que la caisse annonce ce que Postes Canada ou votre transporteur peut réellement livrer." },
    { n: "Le suivi avant le lancement", l: "Pixel Meta, Conversions API, Google Ads et GA4 configurés et testés, avec une bannière de consentement lorsque votre clientèle l’exige, comme le demande la loi 25 au Québec." },
    { n: "Une migration sans perte de ventes", l: "Produits, clients et historique de commandes transférés depuis WooCommerce, Wix ou une autre plateforme, avec des redirections pour conserver votre référencement Google." },
  ],
  steps: [
    { n: "Appel de découverte", l: "Vos produits, vos clients, votre boutique actuelle et ce dont vous avez besoin pour vendre au Canada." },
    { n: "Conception et construction", l: "Thème, pages, produits, taxes, livraison et paiements configurés dans votre compte Shopify, en français et en anglais." },
    { n: "Tests et lancement", l: "Commandes test, vérification du suivi et de la vitesse avant la mise en ligne." },
    { n: "Croissance après le lancement", l: "Publicité, référencement et optimisation des conversions en option, pour que la boutique continue de s’améliorer." },
  ],
  faq: [
    { q: "Combien coûte une boutique Shopify au Canada ?", a: "Nos forfaits Shopify coûtent 300 $ US jusqu’à 200 produits, 500 $ US pour un catalogue plus grand et 1 000 $ US pour des produits illimités avec 3 mois de gestion de la boutique inclus. L’abonnement Shopify est payé directement à Shopify." },
    { q: "Un développeur Shopify au Liban peut-il créer ma boutique québécoise ?", a: "Oui. Shopify est entièrement en ligne. Vous nous invitez comme collaborateur dans votre boutique, nous travaillons dans votre compte et vous restez propriétaire de la boutique, du thème et des données." },
    { q: "Ma boutique Shopify doit-elle être en français ?", a: "Si vous vendez à des Québécois, la loi linguistique du Québec s’attend en général à ce que le contenu commercial qui leur est destiné, y compris le site Web, soit offert en français. Nous configurons une version française complète. Validez votre situation avec un avocat québécois." },
    { q: "Configurez-vous la TPS, la TVQ et la TVH dans Shopify ?", a: "Oui. Nous paramétrons les taxes canadiennes dans Shopify selon les provinces où vous êtes inscrit. Votre comptable doit confirmer les inscriptions et les taux pour votre entreprise." },
    { q: "Pouvez-vous migrer ma boutique de WooCommerce ou Wix vers Shopify ?", a: "Oui. Nous transférons les produits, les clients et les commandes, et nous ajoutons des redirections pour que les anciens liens et votre référencement continuent de fonctionner." },
    { q: "Gérez-vous aussi la publicité de la boutique ?", a: "Oui. Notre équipe gère des publicités Meta et Google en français et en anglais, pour que la boutique et les campagnes soient planifiées ensemble." },
  ],
  svc: {
    name: "Développement Shopify pour les boutiques canadiennes",
    type: "Développement de boutique Shopify",
    description: "Boutiques Shopify bilingues pour les marques québécoises et canadiennes, avec taxes, paiements, livraison et suivi configurés, créées à distance depuis Beyrouth.",
    crumb: "Développeur Shopify au Canada",
  },
  links: [
    { href: "/fr/meta-ads-agency-canada", n: "Agence Meta Ads au Canada et au Québec", l: "Publicités Facebook et Instagram en français et en anglais." },
    { href: "/shopify-developer-canada", n: "Shopify developer for Canadian stores (English)", l: "La version anglaise de cette page." },
    { href: "/blog/quebec-french-language-rules-for-online-ads", n: "Quebec French rules for online ads", l: "Ce que la loi 96 change pour vos publicités et votre boutique (en anglais)." },
    { href: "/marketing-agency/canada", n: "Marketing agency for Canada", l: "Tout ce que MK7 fait pour les marques canadiennes." },
  ],
};

export default function Page() {
  return <FrLanding d={D} />;
}
