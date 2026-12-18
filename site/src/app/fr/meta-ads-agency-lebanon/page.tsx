import { FrLanding, frMetadata, type FrLandingData } from "../_components/fr-landing";

/* Page française pour les recherches « agence Meta Ads Liban », « agence Facebook Ads Liban » et « publicité Instagram Liban ».
   Version française de /meta-ads-agency-lebanon. */

const PATH = "/fr/meta-ads-agency-lebanon";
const EN = "/meta-ads-agency-lebanon";

export const metadata = frMetadata({
  title: "Agence Meta Ads au Liban : Facebook, Instagram | MK7 Media",
  description:
    "MK7 Media, agence Meta Ads à Beyrouth : annonces Facebook et Instagram pour marques libanaises, avec suivi du pixel, Conversions API et ventes WhatsApp.",
  path: PATH,
  enPath: EN,
});

const D: FrLandingData = {
  path: PATH,
  enPath: EN,
  eyebrow: "Publicité Meta · Beyrouth, Liban",
  lede: "Publicités Facebook et Instagram pour les entreprises au Liban, planifiées, créées et gérées par une équipe certifiée Meta à Beyrouth, et mesurées sur les ventes qu’elles génèrent.",
  pricing:
    "Deux éléments déterminent le coût des publicités Meta : le budget que vous consacrez à Meta lui-même, et le travail nécessaire pour les gérer correctement. Ce travail varie selon le nombre de produits ou de services que vous faites connaître, la quantité de créatifs dont vous avez besoin chaque mois et la façon dont votre suivi est configuré aujourd’hui. Nous ne publions pas un tarif unique pour tous. Lors d’un appel stratégique gratuit, nous examinons votre objectif et vos chiffres, nous recommandons un budget de départ et nous vous remettons un devis clair pour notre prestation.",
  h: {
    h1: ["Agence de publicités Meta", { t: "au Liban.", accent: true }],
    intro: ["Qu’est-ce que les", "publicités Meta ?"],
    get: ["Ce que vous obtenez de", { t: "notre équipe publicitaire.", accent: true }],
    steps: ["Comment une campagne", { t: "est construite.", accent: true }],
    pricing: ["Tarifs des publicités Meta", "au Liban."],
    faq: ["Publicités Facebook et Instagram,", { t: "questions-réponses.", accent: true }],
    closer: ["Faisons en sorte que vos publicités", { t: "se rentabilisent.", accent: true }],
  },
  intro: [
    "Les publicités Meta sont les annonces payantes que vous voyez sur Facebook, Instagram et Messenger. Elles sont toutes gérées depuis un même endroit, Meta Ads Manager, et vous choisissez qui les voit selon la localisation, l’âge, les centres d’intérêt et le comportement, ou selon les personnes qui ont déjà visité votre site ou écrit à votre page.",
    "Chaque publicité Meta repose sur trois niveaux. La campagne définit l’objectif, par exemple les ventes, les prospects ou les messages. L’ensemble de publicités détermine l’audience, le budget et les emplacements d’affichage. La publicité est ce que les gens voient réellement : une vidéo, une photo ou un carrousel avec une légende et un bouton. Le pixel et la Conversions API renvoient à Meta ce que les personnes ont fait après leur clic, afin que Meta apprenne à qui montrer vos publicités ensuite.",
    "Au Liban, cela compte davantage que dans la plupart des pays. Une grande part des ventes commence par un message privé sur Instagram ou une conversation WhatsApp et se termine par un paiement à la livraison. Une campagne qui ne compte que les clics passe donc à côté du véritable résultat. Nous configurons les publicités Meta pour que ce soit la vente elle-même qui soit mesurée et optimisée.",
  ],
  get: [
    {
      n: "Des campagnes centrées sur un seul objectif",
      l: "Ventes, prospects ou conversations WhatsApp. Chaque campagne a une mission unique, le bon objectif dans Ads Manager et un budget adapté.",
    },
    {
      n: "Pixel et Conversions API",
      l: "Suivi vérifié et corrigé avant de dépenser. Les achats et les prospects sont renvoyés à Meta, y compris ceux que bloquent les navigateurs et les téléphones.",
    },
    {
      n: "Suivi des ventes WhatsApp",
      l: "MK7 exploite sa propre application approuvée par Meta, qui indique à votre pixel quand une conversation WhatsApp se transforme en commande, afin que les publicités trouvent des acheteurs et pas seulement des personnes qui aiment discuter.",
    },
    {
      n: "Des audiences qui apprennent",
      l: "Visiteurs du site, anciens acheteurs, personnes ayant interagi sur Instagram et audiences similaires à vos meilleurs clients, maintenues propres pour que l’algorithme apprenne à partir des bonnes données.",
    },
    {
      n: "Test créatif chaque semaine",
      l: "De nouvelles accroches, de nouveaux angles et formats sont testés les uns contre les autres. Les moins performants sont rapidement coupés et les gagnants reçoivent davantage de budget. Notre équipe de contenu peut tourner et monter les créatifs.",
    },
    {
      n: "Rapports hebdomadaires en langage clair",
      l: "Dépenses, coût par résultat, ventes et modifications prévues, rédigés pour un chef d’entreprise et non pour un spécialiste de la publicité.",
    },
  ],
  steps: [
    { n: "Appel stratégique", l: "Votre offre, vos marges, votre marché et ce à quoi ressemble un bon résultat pour vous." },
    { n: "Le suivi d’abord", l: "Pixel, Conversions API, événements et suivi WhatsApp vérifiés avant qu’un seul dollar ne soit dépensé." },
    { n: "Lancement", l: "Campagnes, audiences et créatifs configurés autour d’un objectif clair, dans votre propre compte publicitaire." },
    { n: "Amélioration chaque semaine", l: "Le budget va vers ce qui se vend, de nouveaux créatifs sont ajoutés, et vous recevez un rapport sur les changements." },
  ],
  faq: [
    {
      q: "Combien coûtent les publicités Facebook et Instagram au Liban ?",
      a: "Il n’y a pas de prix unique. Votre budget publicitaire dépend de votre objectif, de votre produit et de la vitesse à laquelle vous voulez croître, et notre gestion dépend de l’étendue du travail. Réservez un appel stratégique gratuit : nous vous recommanderons un budget de départ réaliste et vous présenterons honnêtement notre devis.",
    },
    {
      q: "Quelle est la différence entre les publicités Facebook et les publicités Meta ?",
      a: "Il s’agit de la même chose. Meta est la société qui possède Facebook, Instagram, Messenger et WhatsApp, et une même campagne Meta peut diffuser sur l’ensemble de ces plateformes depuis Ads Manager.",
    },
    {
      q: "Faut-il faire de la publicité sur Instagram ou sur Facebook au Liban ?",
      a: "En général sur les deux. Nous laissons les emplacements de Meta montrer où se trouvent vos acheteurs. Certaines marques réussissent mieux sur Instagram, d’autres sur Facebook. Ce sont les données qui décident, pas l’habitude.",
    },
    {
      q: "Les publicités Meta peuvent-elles envoyer les clients directement sur WhatsApp ?",
      a: "Oui. Les publicités « Cliquer pour WhatsApp » ouvrent une conversation avec votre entreprise. Avec notre application approuvée, les conversations qui se transforment en ventes sont renvoyées à Meta, afin que la campagne optimise pour les acheteurs.",
    },
    {
      q: "Pouvez-vous reprendre mon compte publicitaire existant ?",
      a: "Oui. Nous conservons en général votre compte actuel afin que son historique et ses données ne soient pas perdus, puis nous nettoyons le suivi, les audiences et les campagnes.",
    },
    {
      q: "Dans combien de temps verrai-je des résultats avec les publicités Meta ?",
      a: "Vous voyez des données réelles dès la première semaine. La plupart des campagnes ont besoin de quelques semaines d’apprentissage avant de se stabiliser, et nous vous envoyons un rapport chaque semaine pendant ce temps.",
    },
    {
      q: "Gérez-vous aussi les publicités Google et TikTok ?",
      a: "Oui. Meta est notre terrain de prédilection, et nous gérons aussi Google Search, Performance Max, YouTube et TikTok lorsqu’ils correspondent à votre objectif.",
    },
  ],
  svc: {
    name: "Gestion des publicités Meta au Liban",
    type: "Publicité Facebook et Instagram",
    description: "Campagnes publicitaires Meta, Facebook et Instagram pour les entreprises au Liban, avec suivi du pixel, de la Conversions API et des ventes WhatsApp.",
    crumb: "Agence de publicités Meta au Liban",
  },
  links: [
    { href: "/fr/social-media-marketing-lebanon", n: "Marketing sur les réseaux sociaux au Liban", l: "Le contenu et les créatifs qui alimentent vos publicités." },
    { href: "/fr/ecommerce-website-lebanon", n: "Sites e-commerce au Liban", l: "Une boutique Shopify vers laquelle vos publicités envoient les acheteurs." },
    { href: "/fr", n: "Agence marketing digital au Liban", l: "Tout ce que fait MK7 pour les marques libanaises." },
    { href: "/blog/how-to-choose-a-meta-ads-agency-in-lebanon", n: "Comment choisir une agence Meta Ads au Liban (en anglais)", l: "Les questions à poser et les signaux d’alerte à surveiller." },
    { href: "/blog/meta-ads-lebanon-guide", n: "Comment faire de la publicité Meta au Liban qui vend vraiment (en anglais)", l: "Notre guide 2026 sur le suivi, les campagnes WhatsApp et les budgets." },
    { href: "/blog/track-whatsapp-sales-meta-ads", n: "Comment suivre les ventes WhatsApp issues de vos publicités Meta (en anglais)", l: "Identifiants de clic et Conversions API, expliqués simplement." },
    { href: "/work", n: "Nos réalisations (en anglais)", l: "Résultats des campagnes publicitaires MK7." },
  ],
};

export default function FrMetaAdsAgencyLebanon() {
  return <FrLanding d={D} />;
}
