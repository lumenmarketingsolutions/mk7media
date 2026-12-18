import { FrLanding, frMetadata, type FrLandingData } from "../_components/fr-landing";

/* Landing page française pour les recherches « création de site web au Liban » et « agence de création de sites web à Beyrouth ».
   Version française de /website-design-lebanon. */

const PATH = "/fr/website-design-lebanon";
const EN = "/website-design-lebanon";

export const metadata = frMetadata({
  title: "Création de site web au Liban, à Beyrouth | MK7 Media",
  description:
    "Création de site web au Liban par MK7 Media, agence à Beyrouth. Sites rapides pour mobile, boutiques Shopify et applications web conçues pour convertir.",
  path: PATH,
  enPath: EN,
});

const D: FrLandingData = {
  path: PATH,
  enPath: EN,
  eyebrow: "Création de sites web · Beyrouth, Liban",
  lede: "Création de sites web au Liban pour les entreprises qui veulent que leur site génère des appels, des réservations et des commandes. Conçu, développé et suivi par une seule équipe à Beyrouth.",
  pricing:
    "Chaque site web fait l’objet d’un devis selon son périmètre. Un site d’une seule page pour une clinique, un site d’entreprise avec dix pages de services et un système de réservation, et une application web complète sont des projets très différents. Le prix dépend du nombre de pages, des fonctionnalités nécessaires, du fait que nous rédigions ou non les contenus, et du niveau de suivi souhaité après la mise en ligne. Réservez un appel stratégique gratuit, expliquez-nous ce que le site doit accomplir, et nous vous enverrons un devis et un calendrier clairs avant le début de tout travail.",
  h: {
    h1: ["Création de site web", { t: "au Liban.", accent: true }],
    intro: ["Un site doit", "faire ses preuves."],
    get: ["Ce que comprend chaque site", { t: ".", accent: true }],
    steps: ["De la première discussion", { t: "au jour du lancement.", accent: true }],
    pricing: ["Tarifs de création de sites", "au Liban."],
    faq: ["Création de site web au Liban,", { t: "questions et réponses.", accent: true }],
    closer: ["Construisons un site", { t: "qui travaille pour vous.", accent: true }],
  },
  intro: [
    "De nombreuses entreprises au Liban possèdent un site qui a belle allure mais ne fait rien. Il se charge lentement sur téléphone, cache le bouton WhatsApp, et personne ne sait quels visiteurs sont devenus clients. Un bon site n’est pas une brochure numérique. C’est l’endroit où vos publicités, votre fiche Google et votre bio Instagram envoient les gens pour décider.",
    "MK7 Media est une agence de création de sites web à Beyrouth qui conçoit ses sites autour d’une seule question : que doit faire le visiteur ensuite ? Pour une clinique, c’est prendre rendez-vous. Pour un entrepreneur, c’est envoyer un message WhatsApp accompagné de photos du chantier. Pour une boutique, c’est finaliser un achat. Nous concevons la page autour de cette action, rédigeons des textes qui y mènent, et la mesurons pour que vous sachiez que le site remplit son rôle.",
    "Nous construisons de deux façons. Les boutiques en ligne fonctionnent sur Shopify, avec un thème que nous développons sur mesure pour votre marque. Les sites de services, les sites d’entreprise, les systèmes de réservation et les applications web sont codés sur mesure par nos développeurs et hébergés par nous.",
  ],
  get: [
    {
      n: "Un design qui correspond à votre marque",
      l: "Une identité pensée pour votre activité, que nous vous présentons avant de construire, et non un modèle sur lequel on pose simplement votre logo.",
    },
    {
      n: "Mobile d’abord et rapide",
      l: "Conçu pour le téléphone en premier, puis pour l’ordinateur, et qui se charge rapidement sur une connexion mobile à Beyrouth ou ailleurs.",
    },
    {
      n: "Des textes rédigés pour convertir",
      l: "Des mots courts et clairs qui expliquent ce que vous faites, répondent aux questions évidentes et mènent à une seule étape suivante.",
    },
    {
      n: "Prêt pour Google",
      l: "Structure propre, vitesse de chargement et balisage schema dès le premier jour, pour que les moteurs de recherche lisent correctement le site.",
    },
    {
      n: "Suivi avant la mise en ligne",
      l: "Analytics, pixel Meta et événements de conversion configurés pour que chaque formulaire, chaque appel et chaque clic sur WhatsApp soit comptabilisé.",
    },
    {
      n: "Hébergement et maintenance",
      l: "Pour les sites sur mesure, nous hébergeons le site et le tenons à jour. Les boutiques Shopify sont hébergées par Shopify, et nous restons disponibles pour toute modification.",
    },
  ],
  steps: [
    { n: "Planification", l: "Vos objectifs, les pages nécessaires et l’action unique que chaque visiteur doit accomplir." },
    { n: "Conception", l: "Un design qui correspond à votre marque, soumis à vos remarques avant l’écriture de tout code." },
    { n: "Développement", l: "Shopify ou code sur mesure, rapide, pensé mobile d’abord et testé sur de vrais téléphones." },
    { n: "Lancement et suivi", l: "Suivi, bases SEO, hébergement et mises à jour assurés, pour que le site continue de fonctionner après la mise en ligne." },
  ],
  faq: [
    {
      q: "Combien coûte un site web au Liban ?",
      a: "Cela dépend du périmètre : nombre de pages, fonctionnalités, personne qui rédige le contenu, et besoin d’une boutique ou d’une application web. Nous ne donnons pas de devis à l’aveugle. Réservez un appel stratégique gratuit et nous vous donnerons un prix clair pour exactement ce dont vous avez besoin.",
    },
    {
      q: "Combien de temps faut-il pour créer un site web ?",
      a: "Cela dépend de la taille du projet. Nous vous donnons un calendrier précis lors de l’appel stratégique, avant le début de tout travail.",
    },
    {
      q: "Créez-vous des sites sur WordPress ?",
      a: "Les boutiques en ligne sont créées sur Shopify avec un thème développé sur mesure. Pour le reste, nos développeurs codent sur mesure et nous hébergeons le site pour vous, afin que vous obteniez un site rapide sans extensions à maintenir.",
    },
    {
      q: "Pouvez-vous refaire mon site actuel ?",
      a: "Oui. Nous conservons ce qui fonctionne déjà pour Google, afin qu’une refonte ne vous fasse pas perdre le trafic de recherche que vous avez construit.",
    },
    {
      q: "Mon site aura-t-il un bouton WhatsApp ?",
      a: "Si WhatsApp est le moyen que vos clients préfèrent pour vous contacter, oui, et nous suivons ces clics. Nous pouvons aussi relier WhatsApp à vos publicités Meta afin que les conversations qui deviennent des ventes soient comptabilisées.",
    },
    {
      q: "Hébergez-vous le site ?",
      a: "Pour les sites sur mesure, oui, nous les hébergeons et en assurons le suivi. Les boutiques Shopify sont hébergées par Shopify.",
    },
    {
      q: "Pouvez-vous aussi amener du trafic sur le site ?",
      a: "Oui. La même équipe gère les publicités Meta et Google, le SEO et le contenu, afin que le site et le trafic soient planifiés ensemble.",
    },
  ],
  svc: {
    name: "Création de site web au Liban",
    type: "Conception et développement de sites web",
    description: "Sites web sur mesure, applications web et boutiques Shopify pour les entreprises au Liban, conçus mobile d’abord avec suivi et bases SEO inclus.",
    crumb: "Création de site web au Liban",
  },
  links: [
    { href: "/fr/ecommerce-website-lebanon", n: "Création de boutique en ligne au Liban", l: "Boutiques Shopify avec paiement à la livraison et commandes WhatsApp." },
    { href: "/fr/seo-agency-lebanon", n: "Agence SEO au Liban", l: "Faites trouver le nouveau site sur Google et dans les réponses de l’IA." },
    { href: "/fr/meta-ads-agency-lebanon", n: "Agence Meta Ads au Liban", l: "Envoyez les bonnes personnes vers votre nouveau site." },
    { href: "/fr", n: "Agence marketing digital au Liban", l: "Tout ce que MK7 fait pour les marques libanaises." },
    { href: "/blog/website-that-converts", n: "Ce qui transforme les visiteurs d’un site en clients (en anglais)", l: "Titres, vitesse, preuves et une étape suivante claire." },
    { href: "/services/websites", n: "Services de sites web (en anglais)", l: "Boutiques Shopify, sites sur mesure et applications web." },
    { href: "/work", n: "Nos réalisations (en anglais)", l: "Résultats des clients de MK7." },
  ],
};

export default function FrWebsiteDesignLebanon() {
  return <FrLanding d={D} />;
}
