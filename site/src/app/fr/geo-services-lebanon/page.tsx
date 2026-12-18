import { FrLanding, frMetadata, type FrLandingData } from "../_components/fr-landing";

/* Page d’atterrissage en français pour les recherches « services GEO au Liban ».
   Version française de /geo-services-lebanon. */

const PATH = "/fr/geo-services-lebanon";
const EN = "/geo-services-lebanon";

export const metadata = frMetadata({
  title: "Services GEO au Liban : être cité par ChatGPT | MK7 Media",
  description:
    "Services GEO au Liban par MK7 Media : optimisation pour l’IA. Faites recommander votre entreprise par ChatGPT, Perplexity, Gemini et Google AI.",
  path: PATH,
  enPath: EN,
});

const D: FrLandingData = {
  path: PATH,
  enPath: EN,
  eyebrow: "GEO · recherche IA · Beyrouth, Liban",
  lede: "Des services GEO au Liban qui aident ChatGPT, Perplexity, Gemini et les réponses IA de Google à trouver votre entreprise, à la comprendre et à la recommander lorsque les acheteurs posent leurs questions.",
  pricing:
    "Il n’existe pas de forfait GEO fixe adapté à toutes les entreprises. Le travail dépend du nombre de services et de sites que vous avez, de la clarté de vos informations en ligne aujourd’hui et du volume de contenu dont vous avez besoin. Lors d’un appel stratégique gratuit, nous vérifions ce que disent les outils d’IA à votre sujet, puis nous vous proposons un périmètre clair et un devis avant le début de tout travail.",
  h: {
    h1: ["Services GEO", { t: "au Liban.", accent: true }],
    intro: ["Les acheteurs interrogent l’IA", "avant de chercher."],
    get: ["Ce que comprennent", { t: "nos services GEO.", accent: true }],
    steps: ["Comment nous", { t: "travaillons.", accent: true }],
    pricing: ["Tarifs GEO", "au Liban."],
    faq: ["Questions sur le GEO", { t: "au Liban.", accent: true }],
    closer: ["Faisons en sorte que l’IA", { t: "vous recommande.", accent: true }],
  },
  intro: [
    "GEO signifie optimisation pour les moteurs génératifs (generative engine optimisation). Il s’agit de rendre votre entreprise facile à trouver, à comprendre et à recommander pour les outils d’IA comme ChatGPT, Perplexity, Gemini et les Google AI Overviews. Lorsqu’une personne demande « quelle est une bonne clinique à Beyrouth » ou « quelle agence crée des boutiques Shopify au Liban », l’IA donne une courte réponse avec quelques noms. Le GEO vous permet d’en faire partie.",
    "MK7 Media est une agence de marketing digital à Beyrouth qui combine SEO et GEO. Nous rendons les informations de votre entreprise claires et cohérentes sur votre site web, votre fiche Google Business Profile et les annuaires, nous rédigeons des pages qui répondent aux questions que les acheteurs posent à l’IA, et nous ajoutons les données structurées que ces outils lisent.",
  ],
  get: [
    {
      n: "Vérification de votre visibilité dans l’IA",
      l: "Nous demandons à ChatGPT, Perplexity, Gemini et Google ce qu’ils disent aujourd’hui de votre entreprise et de vos concurrents, et nous vous montrons les lacunes.",
    },
    {
      n: "Informations claires sur votre entreprise",
      l: "Nom, services, implantations, coordonnées et preuves rédigés de la même façon partout, afin que les outils d’IA leur fassent confiance et les reprennent.",
    },
    {
      n: "Contenu qui répond d’emblée",
      l: "Des pages qui répondent exactement aux questions que les acheteurs posent à l’IA, en termes simples, avec les informations essentielles en tête pour que les outils puissent les citer.",
    },
    {
      n: "Données structurées et llms.txt",
      l: "Balisage schema pour votre entreprise, vos services et vos questions fréquentes, ainsi qu’un fichier llms.txt qui oriente les outils d’IA vers vos pages clés.",
    },
    {
      n: "Profils et mentions",
      l: "Google Business Profile, annuaires et fiches créés et tenus à jour de façon cohérente, car les outils d’IA vérifient bien plus que votre seul site web.",
    },
  ],
  steps: [
    { n: "Vérifier", l: "Nous testons ce que disent les outils d’IA à votre sujet et au sujet de vos concurrents, pour les questions que posent vos acheteurs." },
    { n: "Corriger les informations", l: "Votre site, vos profils et vos fiches reçoivent des informations d’entreprise exactes et cohérentes." },
    { n: "Publier les réponses", l: "Nous ajoutons du contenu et des données structurées qui répondent clairement aux questions des acheteurs." },
    { n: "Suivre et répéter", l: "Nous revérifions chaque mois les réponses de l’IA et vous indiquons ce qui a changé." },
  ],
  faq: [
    {
      q: "Qu’est-ce que le GEO ?",
      a: "Le GEO, ou optimisation pour les moteurs génératifs, consiste à faire trouver et recommander votre entreprise dans les réponses d’outils d’IA comme ChatGPT, Perplexity, Gemini et les Google AI Overviews.",
    },
    {
      q: "Le GEO est-il différent du SEO ?",
      a: "Les deux se recoupent. Le SEO aide vos pages à se classer dans les résultats de Google. Le GEO s’assure que les outils d’IA comprennent votre entreprise et l’intègrent dans leurs réponses. Un bon SEO aide le GEO, et nous faisons généralement les deux ensemble.",
    },
    {
      q: "Combien coûtent les services GEO au Liban ?",
      a: "Cela dépend de la taille de votre entreprise et de ce qui doit être corrigé. Réservez un appel stratégique gratuit : nous vous montrerons ce que disent les outils d’IA à votre sujet aujourd’hui et nous définirons le périmètre du travail.",
    },
    {
      q: "Pouvez-vous garantir que ChatGPT recommandera mon entreprise ?",
      a: "Non. Personne ne contrôle ce que répondent les outils d’IA. Ce que nous faisons, c’est rendre votre entreprise l’option la plus claire, la plus cohérente et la mieux documentée, sur laquelle ces outils s’appuient.",
    },
    {
      q: "Combien de temps prend le GEO ?",
      a: "Les corrections de vos informations et de vos profils peuvent se voir en quelques semaines, le temps que les outils actualisent leurs sources. Le contenu et les mentions se construisent sur quelques mois.",
    },
    {
      q: "Faites-vous aussi du GEO en arabe ?",
      a: "Oui. Nous pouvons publier vos informations clés et vos réponses en arabe et en anglais, pour que vous soyez présent quelle que soit la langue utilisée par les acheteurs.",
    },
  ],
  svc: {
    name: "Services GEO au Liban",
    type: "Optimisation pour les moteurs génératifs",
    description: "Visibilité dans la recherche IA pour les entreprises au Liban : ChatGPT, Perplexity, Gemini et Google AI Overviews.",
    crumb: "Services GEO au Liban",
  },
  links: [
    { href: "/fr/seo-agency-lebanon", n: "Agence SEO au Liban", l: "Se classer dans les résultats Google comme dans les réponses IA." },
    { href: "/services/seo", n: "Services SEO (en anglais)", l: "Comment nous mettons en place notre SEO et notre travail sur la recherche IA." },
    { href: "/blog/google-business-profile-lebanon", n: "Google Business Profile au Liban (en anglais)", l: "La fiche que les outils d’IA et Google Maps lisent tous les deux." },
    { href: "/fr", n: "Agence de marketing digital au Liban", l: "Tout ce que MK7 fait pour les marques libanaises." },
    { href: "/work", n: "Nos réalisations (en anglais)", l: "Résultats des clients de MK7." },
  ],
};

export default function FrGeoServicesLebanon() {
  return <FrLanding d={D} />;
}
