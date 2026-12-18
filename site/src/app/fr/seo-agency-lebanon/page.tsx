import { FrLanding, frMetadata, type FrLandingData } from "../_components/fr-landing";

/* Landing page française pour les recherches « agence SEO au Liban » et « services SEO au Liban ».
   Version française de /seo-agency-lebanon. */

const PATH = "/fr/seo-agency-lebanon";
const EN = "/seo-agency-lebanon";

export const metadata = frMetadata({
  title: "Agence SEO au Liban : référencement naturel | MK7 Media",
  description:
    "Agence SEO au Liban basée à Beyrouth : SEO technique, Google Business Profile, contenu performant et visibilité dans les réponses de l’IA (GEO).",
  path: PATH,
  enPath: EN,
});

const D: FrLandingData = {
  path: PATH,
  enPath: EN,
  eyebrow: "SEO · Beyrouth, Liban",
  lede: "Des services SEO au Liban qui font trouver votre entreprise sur Google, sur Google Maps et dans les réponses de l’IA, par les personnes qui cherchent déjà ce que vous vendez.",
  pricing:
    "Il n’existe pas de forfait SEO unique qui convienne à toutes les entreprises. Le prix dépend du nombre de pages de votre site, du nombre de concurrents qui visent les mêmes recherches, et de la nécessité d’un SEO local, de contenu, de corrections techniques ou des trois à la fois. Lors d’un appel stratégique gratuit, nous étudions votre site et votre marché, puis nous vous proposons un périmètre clair et un devis avant le début de tout travail.",
  h: {
    h1: ["Agence SEO", { t: "au Liban.", accent: true }],
    intro: ["C’est sur la recherche", "que l’achat commence."],
    get: ["Ce que comprennent", { t: "nos services SEO.", accent: true }],
    steps: ["Comment nous", { t: "travaillons.", accent: true }],
    pricing: ["Tarifs SEO", "au Liban."],
    faq: ["Le SEO au Liban,", { t: "expliqué.", accent: true }],
    closer: ["Faisons en sorte qu’on vous", { t: "trouve sur Google.", accent: true }],
  },
  intro: [
    "Quand quelqu’un au Liban cherche un dentiste à Jounieh, un traiteur à Beyrouth ou un fournisseur à Zahlé, il tape sa demande sur Google ou demande à ChatGPT. Les entreprises qui apparaissent dans ces premières réponses reçoivent l’appel. Les autres attendent la prochaine publicité.",
    "MK7 Media est une agence SEO basée à Beyrouth. Nous rendons votre site facile à lire pour Google, nous plaçons votre entreprise sur la carte là où les acheteurs locaux regardent, nous rédigeons les pages qui répondent à leurs questions et nous donnons aux outils d’IA des informations claires qu’ils peuvent reprendre à votre sujet. L’objectif est simple : plus de clients qui vous trouvent par eux-mêmes, sans payer pour chaque clic.",
  ],
  get: [
    {
      n: "Audit technique et corrections SEO",
      l: "Vitesse du site, structure des pages, plans du site (sitemaps), liens cassés et balisage schema. Nous corrigeons d’abord ce qui empêche Google d’explorer et de comprendre vos pages.",
    },
    {
      n: "Google Business Profile",
      l: "Votre fiche Google Maps correctement configurée : catégories, horaires, photos, services et un flux régulier d’avis, pour que vous apparaissiez quand les gens cherchent à proximité.",
    },
    {
      n: "Un contenu qui se positionne",
      l: "Pages de services et articles rédigés autour de ce que vos clients tapent réellement, des questions sur les prix aux comparatifs, pour que votre site réponde avant celui d’un concurrent.",
    },
    {
      n: "Visibilité dans la recherche IA",
      l: "De plus en plus d’acheteurs demandent à ChatGPT, Perplexity ou à l’IA de Google une recommandation. Nous rendons les informations de votre entreprise claires et cohérentes pour que ces outils puissent les trouver et les citer.",
    },
    {
      n: "Rapports mensuels en termes simples",
      l: "Les recherches où vous êtes positionné, le nombre de visiteurs venus de Google et les pages qui ont généré des demandes. Sans jargon, seulement ce qui a changé et la suite.",
    },
  ],
  steps: [
    { n: "Audit", l: "Nous analysons votre site, votre fiche Google et vos concurrents pour voir ce que Google perçoit aujourd’hui et ce qui vous freine." },
    { n: "Consolider les bases", l: "La vitesse, la structure, l’indexation et le schema passent en premier, car un contenu ne peut pas se positionner sur un site que Google peine à lire." },
    { n: "Gagner en visibilité", l: "Fiche d’entreprise, pages de services, articles et informations sur lesquelles s’appuient les outils d’IA, planifiés autour des recherches qui amènent des acheteurs." },
    { n: "Croître et rendre compte", l: "Du nouveau contenu chaque mois, des liens là où ils ont du sens, et un bref rapport sur le classement, le trafic et les prospects." },
  ],
  faq: [
    {
      q: "Combien coûte le SEO au Liban ?",
      a: "Cela dépend de la taille de votre site, de la concurrence sur vos recherches et de la quantité de contenu nécessaire. Une clinique locale et une boutique en ligne nationale n’ont pas du tout les mêmes besoins. Réservez un appel stratégique gratuit et nous définirons le périmètre honnêtement avant tout engagement.",
    },
    {
      q: "Combien de temps faut-il pour que le SEO donne des résultats ?",
      a: "Les corrections techniques et les modifications de la fiche Google Business Profile peuvent aider en quelques semaines. Le contenu prend de la valeur sur quelques mois. Le SEO est un travail de long terme, et nous vous indiquons dès le départ ce qu’il faut attendre à chaque étape.",
    },
    {
      q: "Quelle est la différence entre le SEO local et le SEO classique ?",
      a: "Le SEO local vise à apparaître dans les recherches proches d’un lieu, comme un magasin à Achrafieh ou une clinique à Jbeil, principalement via Google Maps et votre fiche d’entreprise. Le SEO classique consiste à faire ressortir les pages de votre site pour ce que les gens recherchent dans tout le pays ou au-delà. La plupart des entreprises libanaises ont besoin des deux.",
    },
    {
      q: "Pouvez-vous faire du SEO sur un site créé par une autre agence ?",
      a: "Oui. Nous auditons ce que vous avez et nous travaillons avec. Si le site lui-même pose problème, nous vous le dirons, et notre équipe web peut le refaire sans perdre les positions déjà acquises.",
    },
    {
      q: "Garantissez-vous la première place sur Google ?",
      a: "Non, et aucun prestataire honnête ne le peut. C’est Google qui décide du classement. Ce que nous garantissons, c’est le travail : un site que Google peut lire, un contenu qui répond à de vraies recherches et un rapport clair sur ce qui a changé.",
    },
    {
      q: "Faut-il commencer par le SEO ou par les publicités ?",
      a: "Les publicités apportent des clients dès cette semaine. Le SEO apporte des clients pour lesquels vous ne payez pas chaque mois, mais il faut du temps. Beaucoup d’entreprises lancent des publicités pour des ventes rapides pendant que le SEO se construit en parallèle. Nous vous aidons à trancher lors de l’appel stratégique.",
    },
    {
      q: "Est-ce vous qui rédigez le contenu ?",
      a: "Oui. Nous planifions et rédigeons les pages et les articles autour de ce que recherchent vos clients, puis nous les publions sur votre site.",
    },
  ],
  svc: {
    name: "Services SEO au Liban",
    type: "Optimisation pour les moteurs de recherche",
    description: "SEO technique, SEO local avec Google Business Profile, contenu et visibilité dans la recherche par IA pour les entreprises au Liban.",
    crumb: "Agence SEO au Liban",
  },
  links: [
    { href: "/fr/website-design-lebanon", n: "Création de site web au Liban", l: "Un site rapide avec le SEO intégré dès le premier jour." },
    { href: "/fr/meta-ads-agency-lebanon", n: "Publicité Facebook et Instagram au Liban", l: "Ventes rapides via Facebook et Instagram pendant que le SEO se développe." },
    { href: "/fr", n: "Agence marketing digital au Liban", l: "Tout ce que MK7 fait pour les marques libanaises." },
    { href: "/blog/how-much-does-seo-cost-in-lebanon", n: "Combien coûte le SEO au Liban ? (en anglais)", l: "Ce qui détermine le prix et les signaux d’alerte à éviter." },
    { href: "/services/seo", n: "Services SEO (en anglais)", l: "Comment notre travail SEO est organisé, étape par étape." },
    { href: "/work", n: "Nos réalisations (en anglais)", l: "Résultats des clients de MK7." },
  ],
};

export default function FrSeoAgencyLebanon() {
  return <FrLanding d={D} />;
}
