import { FrLanding, frMetadata, type FrLandingData } from "../_components/fr-landing";

/* Page française pour « agence Meta Ads Canada », « agence publicité Facebook Québec », « agence publicité Instagram Montréal ».
   Version française de /meta-ads-agency-canada (pas de version arabe). Vocabulaire québécois (courriel, infolettre).
   MK7 n'a pas de bureau au Canada : l'équipe travaille à distance depuis Beyrouth, et le texte le dit. Aucun prix (règle de MaryKate). */

const PATH = "/fr/meta-ads-agency-canada";
const EN = "/meta-ads-agency-canada";

export const metadata = frMetadata({
  title: "Agence Meta Ads au Canada et au Québec | MK7 Media",
  description:
    "Publicités Facebook et Instagram en français et en anglais pour les marques canadiennes et québécoises, gérées à distance depuis Beyrouth, avec suivi Conversions API et règles LCAP et loi 96 intégrées.",
  path: PATH,
  enPath: EN,
  noAr: true,
  locale: "fr_CA",
});

const TZ =
  "Montréal, Toronto et Ottawa ont sept heures de retard sur Beyrouth, et Vancouver dix. Nos appels ont donc lieu le matin chez vous et l’après-midi chez nous, à une heure fixe chaque semaine.";

const D: FrLandingData = {
  path: PATH,
  enPath: EN,
  area: "Canada",
  eyebrow: "Publicité Meta · Canada et Québec, depuis Beyrouth",
  lede: "Publicités Facebook et Instagram pour les marques de Montréal, Québec, Toronto et partout au Canada, planifiées et gérées à distance par notre équipe certifiée Meta à Beyrouth, en français et en anglais, et mesurées sur les ventes qu’elles génèrent.",
  pricing:
    "Le coût des publicités Meta au Canada comporte deux parties : le budget que vous versez à Meta pour les annonces elles-mêmes, et le travail nécessaire pour bien les gérer. Notre partie dépend du nombre de produits ou de services annoncés, des créatifs en français et en anglais dont vous avez besoin, du nombre de provinces ou d’audiences visées et de l’état actuel de votre suivi. Nous ne publions pas un tarif unique pour tous. Lors d’un appel stratégique gratuit, nous regardons votre objectif et vos chiffres, nous proposons un budget de départ réaliste en dollars canadiens et nous vous remettons un devis clair avant de commencer.",
  h: {
    h1: ["Agence de publicités Meta", { t: "au Canada et au Québec.", accent: true }],
    intro: ["Publicités Meta au Canada,", "gérées depuis Beyrouth."],
    get: ["Ce que notre équipe fait", { t: "pour les marques canadiennes.", accent: true }],
    steps: ["Comment nous travaillons", { t: "à distance.", accent: true }],
    pricing: ["Combien coûtent les publicités Meta", "au Canada ?"],
    faq: ["Publicités Meta au Canada,", { t: "questions-réponses.", accent: true }],
    closer: ["Faisons en sorte que vos publicités", { t: "se rentabilisent.", accent: true }],
  },
  intro: [
    "Les publicités Meta sont les annonces payantes que l’on voit sur Facebook, Instagram et Messenger, ainsi que les annonces qui ouvrent une conversation WhatsApp. Au Canada, elles touchent plusieurs marchés à la fois : les acheteurs anglophones de l’Ontario, de la Colombie-Britannique, de l’Alberta et des Maritimes, et les acheteurs francophones du Québec et d’une partie du Nouveau-Brunswick et de l’Ontario. Une campagne qui traite le Canada comme une seule audience gaspille souvent de l’argent dans au moins un de ces marchés.",
    "MK7 Media est une agence de marketing numérique basée à Beyrouth, au Liban. Nous n’avons pas de bureau au Canada et nous ne prétendons pas en avoir. Nous travaillons à distance avec des marques canadiennes, comme beaucoup d’entreprises le font déjà avec des designers, des développeurs et des acheteurs média ailleurs dans le monde. Tout se passe dans votre propre compte publicitaire, en appel vidéo et dans des rapports partagés.",
    "Le Canada a aussi des règles qui encadrent la publicité et le suivi des prospects. La publicité destinée au Québec doit être offerte en français. La Loi canadienne anti-pourriel (LCAP) détermine quand vous pouvez envoyer des courriels, des textos et des messages directs aux prospects générés par vos annonces. La loi 25 du Québec demande un consentement avant d’activer les technologies qui profilent les personnes. Nous planifions les campagnes, les formulaires et le suivi en tenant compte de ces règles, et nous vous indiquons quand consulter un avocat.",
    TZ,
  ],
  get: [
    { n: "Des campagnes centrées sur un seul objectif", l: "Ventes, prospects ou rendez-vous. Chaque campagne a un seul rôle, le bon objectif dans le Gestionnaire de publicités et un budget en dollars canadiens adapté." },
    { n: "Des campagnes en français et en anglais", l: "Des annonces, des audiences et des pages d’atterrissage distinctes en français et en anglais, pour que le Québec voie le français en premier. Nous recommandons une relecture finale par une personne québécoise." },
    { n: "Pixel et Conversions API", l: "Le suivi est vérifié et corrigé avant de dépenser, avec une bannière de consentement lorsque votre audience l’exige. Les achats et les prospects sont aussi envoyés depuis votre serveur, pour que les événements bloqués par les navigateurs soient comptés." },
    { n: "Un suivi des prospects conforme à la LCAP", l: "Les formulaires recueillent un consentement clair pour les courriels et les textos, et chaque message identifie votre entreprise et offre un lien de désabonnement simple." },
    { n: "Ciblage par province et par audience", l: "Le Québec, l’Ontario, la Colombie-Britannique ou tout le Canada, plus les visiteurs de votre site, vos anciens clients, les personnes qui interagissent sur Instagram et des audiences similaires à vos meilleurs clients." },
    { n: "Des rapports hebdomadaires clairs", l: "Dépenses, coût par résultat, ventes et prochaines modifications, écrits pour un propriétaire d’entreprise et envoyés par courriel ou par le canal de votre choix." },
  ],
  steps: [
    { n: "Appel stratégique", l: "Votre offre, vos marges, vos clients au Canada et ce à quoi ressemble un bon résultat pour vous." },
    { n: "Suivi et consentement d’abord", l: "Pixel, Conversions API, événements et réglages de consentement vérifiés dans vos comptes avant toute dépense." },
    { n: "Lancement", l: "Campagnes, audiences et créatifs en français et en anglais configurés autour d’un objectif clair, dans votre propre compte publicitaire." },
    { n: "Amélioration chaque semaine", l: "Le budget va vers ce qui vend, de nouveaux créatifs sont ajoutés, et vous recevez un rapport chaque semaine." },
  ],
  faq: [
    { q: "Combien coûtent les publicités Meta au Canada ?", a: "Il n’y a pas de prix unique. Votre budget publicitaire dépend de votre objectif, de votre produit, de la concurrence dans votre catégorie et de la vitesse de croissance souhaitée, et nos honoraires dépendent de l’ampleur du travail. Réservez un appel gratuit et nous vous proposerons un budget de départ réaliste et un devis honnête." },
    { q: "Une agence au Liban peut-elle gérer les publicités d’une marque québécoise ?", a: "Oui. Les publicités Meta se gèrent en ligne. Vous nous ajoutez comme partenaire dans votre Business Manager, les annonces tournent dans votre propre compte publicitaire et vous restez propriétaire du compte, du pixel et des données." },
    { q: "Avez-vous un bureau à Montréal ou à Toronto ?", a: "Non. Notre équipe est à Beyrouth et travaille à distance avec les marques canadiennes. Montréal et Toronto ont sept heures de retard sur Beyrouth, donc nous nous rencontrons le matin chez vous à une heure fixe chaque semaine." },
    { q: "Mes publicités doivent-elles être en français au Québec ?", a: "Si vous faites de la publicité auprès des Québécois, la Charte de la langue française exige en général que votre publicité commerciale soit offerte en français, et une autre langue ne peut pas y être plus visible. Nous créons des campagnes françaises distinctes pour le Québec. Les règles ont changé avec la loi 96, alors validez votre situation avec un avocat québécois." },
    { q: "Puis-je envoyer des courriels ou des textos aux prospects de mes publicités ?", a: "Oui, avec consentement. Selon la LCAP, il faut un consentement exprès ou tacite avant d’envoyer des courriels, des textos ou des messages directs commerciaux, et chaque message doit vous identifier et offrir un moyen de se désabonner. Nous configurons les formulaires pour recueillir un consentement clair." },
    { q: "Qui est propriétaire du compte publicitaire et des données ?", a: "Vous. Nous travaillons dans votre Business Manager Meta en tant que partenaire. Si nous arrêtons de travailler ensemble, le compte, le pixel, les audiences et l’historique restent à vous." },
    { q: "Dans combien de temps verrai-je des résultats ?", a: "Vous voyez des données réelles dès la première semaine. La plupart des campagnes ont besoin de quelques semaines d’apprentissage avant de se stabiliser, et nous faisons un rapport chaque semaine." },
  ],
  svc: {
    name: "Gestion de publicités Meta pour les marques canadiennes",
    type: "Publicité Facebook et Instagram",
    description: "Campagnes Meta, Facebook et Instagram en français et en anglais pour les marques canadiennes et québécoises, gérées à distance depuis Beyrouth, avec pixel et Conversions API.",
    crumb: "Agence Meta Ads au Canada",
  },
  links: [
    { href: "/meta-ads-agency-canada", n: "Meta ads agency for Canadian brands (English)", l: "La version anglaise de cette page." },
    { href: "/shopify-developer-canada", n: "Shopify developer for Canadian stores", l: "Boutiques Shopify bilingues avec TPS/TVH, paiements et livraison au Canada." },
    { href: "/blog/quebec-french-language-rules-for-online-ads", n: "Quebec French rules for online ads", l: "Ce que la loi 96 change pour vos publicités (en anglais)." },
    { href: "/blog/casl-rules-for-email-sms-whatsapp-marketing", n: "CASL rules for email, SMS and WhatsApp", l: "Consentement et désabonnement selon la LCAP (en anglais)." },
    { href: "/marketing-agency/canada", n: "Marketing agency for Canada", l: "Tout ce que MK7 fait pour les marques canadiennes." },
  ],
};

export default function Page() {
  return <FrLanding d={D} />;
}
