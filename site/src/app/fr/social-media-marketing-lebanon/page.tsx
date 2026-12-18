import { FrLanding, frMetadata, type FrLandingData } from "../_components/fr-landing";

/* Landing page française pour les recherches « marketing réseaux sociaux au Liban » et « agence social media Beyrouth ».
   Version française de /social-media-marketing-lebanon. */

const PATH = "/fr/social-media-marketing-lebanon";
const EN = "/social-media-marketing-lebanon";

export const metadata = frMetadata({
  title: "Marketing réseaux sociaux au Liban | MK7 Media",
  description:
    "Marketing réseaux sociaux au Liban avec MK7 Media, agence social media à Beyrouth. Reels, pubs, publications et gestion de pages qui font vendre.",
  path: PATH,
  enPath: EN,
});

const D: FrLandingData = {
  path: PATH,
  enPath: EN,
  eyebrow: "Réseaux sociaux · Beyrouth, Liban",
  lede: "Un marketing réseaux sociaux au Liban qui fait plus que remplir un fil d’actualité. Nous filmons, montons et publions des contenus qui retiennent l’attention, et transformons les plus performants en publicités qui vendent.",
  pricing:
    "Le tarif de la gestion des réseaux sociaux dépend de ce dont vous avez besoin chaque mois : le nombre de Reels et de publications, le fait que nous tournions sur place ou travaillions avec vos propres images, la gestion ou non des commentaires et des messages, et l’inclusion ou non de créations publicitaires dans le forfait. Un café qui publie quelques fois par semaine et une marque qui lance une nouvelle collection chaque mois n’ont pas besoin du même dispositif. Réservez un appel stratégique gratuit et nous vous proposerons une formule adaptée à vos objectifs, avec un devis clair.",
  h: {
    h1: ["Marketing réseaux sociaux", { t: "au Liban.", accent: true }],
    intro: ["Les likes font plaisir.", "Les ventes font mieux."],
    get: ["Ce que gère", { t: "notre équipe sociale.", accent: true }],
    steps: ["Comment nous gérons", { t: "vos réseaux.", accent: true }],
    pricing: ["Tarifs des réseaux sociaux", "au Liban."],
    faq: ["Les réseaux sociaux au Liban,", { t: "expliqués.", accent: true }],
    closer: ["Créons des contenus", { t: "qui méritent d’être vus.", accent: true }],
  },
  intro: [
    "Au Liban, Instagram est la vitrine. Les gens découvrent une marque sur les Reels, vérifient la page pour s’assurer qu’elle est crédible, puis envoient un message privé ou un message WhatsApp pour commander. Si votre page est silencieuse ou si votre contenu ressemble à celui de tous les autres, ce client continue de faire défiler son fil.",
    "MK7 Media est une agence de réseaux sociaux à Beyrouth qui considère le contenu comme une partie du système de vente. Nous planifions les formats en fonction de ce qui fonctionne, tournons et montons des Reels accrocheurs dès la première seconde, tenons un calendrier de publication régulier et gérons les commentaires et les messages pour que personne n’attende une réponse. Sur les Reels de nos clients, notre contenu a dépassé les 30 millions de vues.",
    "Comme la même équipe gère aussi les publicités payantes, le contenu qui fonctionne en organique devient un visuel publicitaire, et ce que nous apprenons des publicités façonne la vague de publications suivante. Chaque élément nourrit l’autre.",
  ],
  get: [
    {
      n: "Planification du contenu",
      l: "Un plan mensuel construit autour de vos offres, de vos saisons et des formats qui fonctionnent dans votre secteur.",
    },
    {
      n: "Tournage",
      l: "Reels, contenus produits et visuels publicitaires, tournés autour de votre produit et de votre aisance devant la caméra.",
    },
    {
      n: "Montage qui retient l’attention",
      l: "Accroches dès la première seconde, rythme soutenu et sous-titres, montés pour la façon dont les gens regardent sur leur téléphone.",
    },
    {
      n: "Publication et gestion de page",
      l: "Un calendrier régulier pour que votre page ne soit jamais silencieuse, et des commentaires et messages traités au quotidien.",
    },
    {
      n: "Création publicitaire",
      l: "Les pièces les plus fortes sont découpées en publicités pour Meta et TikTok, conçues pour vendre et testées les unes contre les autres.",
    },
  ],
  steps: [
    { n: "Appel stratégique", l: "Votre marque, votre audience, vos objectifs et ce que vous êtes à l’aise de montrer à la caméra." },
    { n: "Plan", l: "Un calendrier éditorial avec formats, accroches et sujets, validé avec vous avant tout tournage." },
    { n: "Tournage et montage", l: "Contenus produits par lots, montés pour les Reels, les Stories et les publicités." },
    { n: "Publication et amélioration", l: "Les contenus sont publiés à l’heure prévue, et ce qui fonctionne oriente le plan du mois suivant." },
  ],
  faq: [
    {
      q: "Combien coûte la gestion des réseaux sociaux au Liban ?",
      a: "Cela dépend du volume de contenu dont vous avez besoin chaque mois, de la question de savoir si nous le tournons, et de l’inclusion ou non de la gestion de page et des créations publicitaires. Réservez un appel stratégique gratuit : nous vous recommanderons une formule et vous remettrons un devis honnête.",
    },
    {
      q: "Proposez-vous des forfaits de gestion des réseaux sociaux ?",
      a: "Oui. La gestion des réseaux sociaux peut couvrir la planification du contenu, les Reels et publications, la publication, les réponses aux commentaires et les créations publicitaires. Nous construisons le forfait selon la fréquence de publication souhaitée et les plateformes qui comptent pour votre activité, puis nous le chiffrons lors d’un appel stratégique gratuit.",
    },
    {
      q: "Réalisez-vous du contenu organique ou des visuels publicitaires ?",
      a: "Les deux. Le contenu organique construit la marque, et les visuels publicitaires sont conçus pour vendre. Chacun nourrit l’autre.",
    },
    {
      q: "Dois-je apparaître à l’écran ?",
      a: "Pas forcément. Nous planifions les formats selon votre aisance et votre produit, des contenus centrés sur le produit aux vidéos de style créateur, en passant par des récits portés par le fondateur.",
    },
    {
      q: "Quelles plateformes gérez-vous ?",
      a: "Notre travail se concentre sur Instagram et Facebook, avec les Reels au cœur de la stratégie. Nous produisons aussi des contenus pour TikTok et YouTube lorsque ces plateformes correspondent à votre audience.",
    },
    {
      q: "Répondez-vous aux commentaires et aux messages privés ?",
      a: "Oui, la gestion de page peut inclure les commentaires et les messages. Pour les marques qui reçoivent beaucoup de messages privés, nous pouvons aussi mettre en place une automatisation WhatsApp afin que les questions fréquentes reçoivent une réponse immédiate.",
    },
    {
      q: "Le marketing réseaux sociaux peut-il vraiment générer des ventes au Liban ?",
      a: "Oui, lorsque le contenu, les publicités et le suivi fonctionnent ensemble. Nous relions le contenu aux campagnes payantes et suivons les ventes qui arrivent par messages privés et WhatsApp, pour que vous voyiez ce que votre page rapporte.",
    },
  ],
  svc: {
    name: "Marketing réseaux sociaux au Liban",
    type: "Gestion des réseaux sociaux et création de contenu",
    description: "Planification de contenu, Reels, visuels publicitaires, publication et gestion de pages pour des marques au Liban, par une agence de réseaux sociaux à Beyrouth.",
    crumb: "Marketing réseaux sociaux au Liban",
  },
  links: [
    { href: "/fr/meta-ads-agency-lebanon", n: "Publicités Meta au Liban", l: "Transformez vos contenus les plus performants en publicités qui vendent." },
    { href: "/fr/ecommerce-website-lebanon", n: "Création de boutique en ligne au Liban", l: "Un magasin où vos abonnés peuvent acheter." },
    { href: "/fr", n: "Agence marketing digital au Liban", l: "Tout ce que fait MK7 pour les marques libanaises." },
    { href: "/blog/how-to-promote-your-business-online", n: "Comment promouvoir une nouvelle activité en ligne (en anglais)", l: "Contenu, avis et vos premiers dollars publicitaires." },
    { href: "/blog/meta-ads-lebanon-guide", n: "Comment mener des campagnes Meta qui vendent vraiment au Liban (en anglais)", l: "Création publicitaire, campagnes WhatsApp et les chiffres à surveiller." },
    { href: "/services/content-social", n: "Services de contenu et réseaux sociaux (en anglais)", l: "Des Reels et des publicités qui arrêtent le défilement." },
    { href: "/work", n: "Nos réalisations (en anglais)", l: "Résultats des clients de MK7." },
  ],
};

export default function FrSocialMediaMarketingLebanon() {
  return <FrLanding d={D} />;
}
