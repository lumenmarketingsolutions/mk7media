import { FrLanding, frMetadata, type FrLandingData } from "../_components/fr-landing";

/* French landing page for "agence Google Ads au Liban" and "gestion Google Ads au Liban" searches.
   French version of /google-ads-agency-lebanon. */

const PATH = "/fr/google-ads-agency-lebanon";
const EN = "/google-ads-agency-lebanon";

export const metadata = frMetadata({
  title: "Agence Google Ads au Liban : campagnes PPC | MK7 Media",
  description:
    "Gestion Google Ads et PPC au Liban par MK7 Media, Beyrouth : campagnes Search, Shopping, Performance Max et YouTube suivies jusqu’aux ventes.",
  path: PATH,
  enPath: EN,
});

const D: FrLandingData = {
  path: PATH,
  enPath: EN,
  eyebrow: "Google Ads · Beyrouth, Liban",
  lede: "Gestion Google Ads au Liban pour les entreprises qui veulent apparaître dès qu’une personne cherche ce qu’elles vendent, et ne payer que les clics susceptibles de devenir des clients.",
  pricing:
    "Il n’existe pas de forfait Google Ads fixe adapté à toutes les entreprises. Le budget publicitaire est versé à Google, et nos honoraires de gestion dépendent du nombre de campagnes, de produits et de marchés que vous gérez. Lors d’un appel stratégique gratuit, nous étudions votre compte ou vos projets, puis nous vous proposons un périmètre clair et un devis avant le début de toute prestation.",
  h: {
    h1: ["Agence Google Ads", { t: "au Liban.", accent: true }],
    intro: ["Les gens cherchent.", "Vous apparaissez."],
    get: ["Ce que comprend", "notre gestion", { t: "Google Ads.", accent: true }],
    steps: ["Comment", { t: "nous travaillons.", accent: true }],
    pricing: ["Tarifs Google Ads", "au Liban."],
    faq: ["Questions sur Google Ads", { t: "au Liban.", accent: true }],
    closer: ["Placez-vous", { t: "devant les acheteurs.", accent: true }],
  },
  intro: [
    "Une personne au Liban qui tape « magasin de meubles Beyrouth » ou « dentiste Jounieh » sur Google est prête à agir. Google Ads place votre activité en tête de cette page, sur YouTube et dans Google Shopping, au moment précis où l’acheteur cherche.",
    "MK7 Media est une agence de marketing digital à Beyrouth qui gère Google Ads en fonction des ventes, et non des clics. Nous commençons par configurer le suivi des conversions, nous construisons les campagnes autour des recherches qui amènent des acheteurs, et nous rendons compte de ce que chaque campagne a rapporté, afin que chaque dollar confié à Google ait une mission.",
  ],
  get: [
    {
      n: "Campagnes de recherche",
      l: "Annonces sur la page de résultats Google pour les recherches exactes utilisées par vos acheteurs, avec recherche de mots-clés, mots-clés négatifs et textes publicitaires qui correspondent à ce que les gens recherchent.",
    },
    {
      n: "Shopping et Performance Max",
      l: "Pour les boutiques en ligne : vos produits avec photos et prix sur Google Shopping, YouTube et l’ensemble de Google, alimentés par votre catalogue produits.",
    },
    {
      n: "Annonces YouTube",
      l: "Annonces vidéo devant le public adapté au Liban et au Golfe, pour les lancements, la notoriété de la marque et le reciblage des personnes ayant visité votre site.",
    },
    {
      n: "Suivi des conversions",
      l: "Balises Google et événements de conversion correctement configurés, y compris les clics sur WhatsApp, les appels et les achats, pour que Google optimise pour de vrais clients.",
    },
    {
      n: "Rapports mensuels en termes simples",
      l: "Ce que vous avez dépensé, ce que cela a rapporté et ce que nous modifions ensuite. Sans jargon, uniquement les chiffres qui comptent pour votre activité.",
    },
  ],
  steps: [
    { n: "Audit", l: "Nous étudions votre compte ou vos projets, vos concurrents et les recherches qui amènent des acheteurs sur votre marché." },
    { n: "Suivi d’abord", l: "Le suivi des conversions est mis en place avant toute dépense, afin que chaque campagne soit jugée sur ses résultats." },
    { n: "Lancement et tests", l: "Les campagnes sont lancées avec des budgets clairs, et nous testons mots-clés, annonces et pages de destination pour trouver ce qui convertit." },
    { n: "Développement et rapports", l: "Nous déplaçons le budget vers ce qui fonctionne, coupons ce qui ne fonctionne pas, et envoyons un court rapport chaque mois." },
  ],
  faq: [
    {
      q: "Combien coûte Google Ads au Liban ?",
      a: "Vous fixez le budget publicitaire, versé directement à Google, et vous pouvez commencer petit. Nos honoraires de gestion dépendent de la taille du compte. Réservez un appel stratégique gratuit et nous définirons le périmètre avant tout engagement.",
    },
    {
      q: "Google Ads ou Meta Ads : lequel choisir ?",
      a: "Google Ads touche les personnes qui cherchent déjà ce que vous vendez. Les publicités Meta sur Facebook et Instagram créent la demande en montrant votre produit à des personnes qui ressemblent à vos acheteurs. Beaucoup d’entreprises utilisent les deux, et nous vous aidons à décider par où commencer.",
    },
    {
      q: "En combien de temps Google Ads donne-t-il des résultats ?",
      a: "Les annonces peuvent générer des visites et des demandes de renseignements dès les premiers jours. Les premières semaines servent à identifier les recherches et les annonces qui convertissent, puis les résultats s’améliorent au fur et à mesure de l’optimisation.",
    },
    {
      q: "Gérez-vous des campagnes pour des clients hors du Liban ?",
      a: "Oui. Nous gérons des campagnes pour le Liban, le Golfe et d’autres marchés, en anglais, en arabe ou en français.",
    },
    {
      q: "Ai-je besoin d’un nouveau site web pour Google Ads ?",
      a: "Pas toujours. La page sur laquelle arrivent les internautes doit se charger rapidement et faciliter l’achat ou le contact. Si ce n’est pas le cas, nous pouvons créer une page de destination qui convertit.",
    },
    {
      q: "Pouvez-vous reprendre un compte Google Ads existant ?",
      a: "Oui. Nous auditons ce qui tourne, conservons ce qui fonctionne, corrigeons le suivi et restructurons ce qui gaspille le budget.",
    },
  ],
  svc: {
    name: "Gestion Google Ads au Liban",
    type: "Publicité au coût par clic (PPC)",
    description: "Annonces Google Search, Shopping, Performance Max et YouTube avec suivi des conversions pour les entreprises au Liban.",
    crumb: "Agence Google Ads au Liban",
  },
  links: [
    { href: "/fr/meta-ads-agency-lebanon", n: "Agence Meta Ads au Liban", l: "Annonces Facebook et Instagram qui créent la demande." },
    { href: "/services/paid-ads", n: "Publicités payantes (en anglais)", l: "Comment nous gérons les annonces Meta, Google, YouTube et TikTok." },
    { href: "/tools/roas-calculator", n: "Calculateur ROAS (en anglais)", l: "Calculez votre seuil de rentabilité ROAS avant de dépenser." },
    { href: "/fr/seo-agency-lebanon", n: "Agence SEO au Liban", l: "Apparaissez sur Google sans payer chaque clic." },
    { href: "/fr/website-design-lebanon", n: "Création de site web au Liban", l: "Pages de destination qui transforment les clics en clients." },
    { href: "/work", n: "Nos réalisations (en anglais)", l: "Résultats obtenus avec les clients de MK7." },
  ],
};

export default function FrGoogleAdsAgencyLebanon() {
  return <FrLanding d={D} />;
}
