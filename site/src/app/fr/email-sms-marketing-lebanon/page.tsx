import { FrLanding, frMetadata, type FrLandingData } from "../_components/fr-landing";

/* Landing page française pour les recherches « marketing email et SMS au Liban ».
   Version française de /email-sms-marketing-lebanon. */

const PATH = "/fr/email-sms-marketing-lebanon";
const EN = "/email-sms-marketing-lebanon";

export const metadata = frMetadata({
  title: "Marketing email et SMS au Liban | MK7 Media",
  description:
    "Marketing email, SMS et WhatsApp au Liban par MK7 Media, Beyrouth : listes de clients, relances automatiques et campagnes qui font revenir les acheteurs.",
  path: PATH,
  enPath: EN,
});

const D: FrLandingData = {
  path: PATH,
  enPath: EN,
  eyebrow: "Email, SMS et WhatsApp · Beyrouth, Liban",
  lede: "Le marketing email et SMS au Liban qui fait revenir vos anciens clients et suit chaque nouveau prospect, avec WhatsApp dans le même système, car c’est là que répondent les clients libanais.",
  pricing:
    "Le coût dépend de la taille de votre liste, des canaux utilisés et de l’ampleur de notre travail : quelques relances automatiques, des campagnes régulières, ou un CRM complet où tous les messages sont réunis au même endroit. Les frais d’envoi SMS et WhatsApp sont facturés par message par les fournisseurs et sont distincts de notre prestation. Lors d’un appel stratégique gratuit, nous étudions vos clients et votre configuration, puis nous vous remettons un périmètre clair et un devis avant tout démarrage.",
  h: {
    h1: ["Marketing email et SMS", { t: "au Liban.", accent: true }],
    intro: ["Votre prochaine vente", "est déjà dans votre téléphone."],
    get: ["Ce que nous", { t: "mettons en place.", accent: true }],
    steps: ["Comment", { t: "nous travaillons.", accent: true }],
    pricing: ["Tarifs du marketing email et SMS", "au Liban."],
    faq: ["Marketing email et SMS,", { t: "nos réponses.", accent: true }],
    closer: ["Faisons revenir", { t: "vos clients.", accent: true }],
  },
  intro: [
    "La plupart des entreprises libanaises dépensent tout leur budget à trouver de nouveaux clients et presque rien pour ceux qu’elles ont déjà. Pourtant, un client qui a acheté une fois est bien plus facile à vendre à nouveau. Son numéro est déjà dans votre WhatsApp, son e-mail figure dans vos commandes, et il vous fait déjà confiance.",
    "MK7 Media met en place des campagnes email, SMS et WhatsApp qui fonctionnent d’elles-mêmes : messages de bienvenue pour les nouveaux prospects, rappels pour ceux qui ont demandé un prix puis disparu, offres pour les anciens acheteurs et campagnes pour vos périodes chargées. Tout est réuni dans un seul CRM : votre équipe voit chaque conversation, et vous voyez quels messages apportent des ventes.",
  ],
  get: [
    {
      n: "Une seule liste de clients",
      l: "Les contacts issus de WhatsApp, Instagram, de votre site et de votre boutique, rassemblés dans un CRM unique, avec des étiquettes indiquant ce que chaque personne a demandé ou acheté.",
    },
    {
      n: "Relances automatiques",
      l: "Des messages envoyés seuls : un message de bienvenue aux nouveaux prospects, un rappel après un devis, un suivi après la livraison, une demande d’avis Google.",
    },
    {
      n: "Campagnes email",
      l: "Newsletters et offres bien présentés sur téléphone, rédigés en anglais, en arabe ou dans les deux langues, et envoyés au bon segment plutôt qu’à tout le monde.",
    },
    {
      n: "Messages SMS et WhatsApp",
      l: "Des messages courts et opportuns pour les réservations, les rappels et les offres. Le marketing WhatsApp passe par la plateforme officielle WhatsApp Business, avec des contacts ayant donné leur accord, afin de protéger votre numéro.",
    },
    {
      n: "Suivi des ventes",
      l: "Les ouvertures et les clics sont utiles, mais nous suivons surtout les messages qui mènent à des réponses, des réservations et des commandes, pour savoir ce qui mérite d’être renvoyé.",
    },
  ],
  steps: [
    { n: "Rassembler vos contacts", l: "Nous récupérons les clients que vous avez déjà, à partir de WhatsApp, des commandes et des tableurs, nettoyons la liste et ne gardons que les personnes qui ont accepté de recevoir vos messages." },
    { n: "Mettre en place le CRM", l: "Pipelines, étiquettes et une boîte de réception où WhatsApp, SMS et e-mail cohabitent, pour que rien ne se perde entre les membres de votre équipe." },
    { n: "Rédiger et automatiser", l: "Nous rédigeons les messages, définissons le calendrier et connectons les déclencheurs, du nouveau prospect jusqu’à la commande finalisée." },
    { n: "Envoyer, mesurer, améliorer", l: "Campagnes pour vos saisons et vos offres, puis rapport mensuel sur ce qui a généré des ventes et ce qu’il faut modifier." },
  ],
  faq: [
    {
      q: "Le marketing email fonctionne-t-il au Liban ?",
      a: "Oui, surtout pour les boutiques en ligne, les entreprises B2B, les écoles et tous ceux qui vendent à des clients fidèles. Il fonctionne au mieux aux côtés de WhatsApp, que la plupart des clients libanais préfèrent pour les réponses rapides. Nous utilisons chaque canal pour ce qu’il fait le mieux.",
    },
    {
      q: "WhatsApp est-il préférable au SMS au Liban ?",
      a: "Pour les échanges, en général oui : les personnes au Liban répondent beaucoup plus sur WhatsApp que par SMS. Le SMS reste utile pour les rappels courts et pour ceux qui n’utilisent pas WhatsApp. Beaucoup d’entreprises utilisent les deux, avec l’e-mail pour les offres plus longues et les newsletters.",
    },
    {
      q: "Pouvez-vous envoyer des messages WhatsApp à toute ma liste de clients ?",
      a: "Uniquement aux personnes qui ont accepté de recevoir vos messages, et via la plateforme officielle WhatsApp Business. L’envoi de messages groupés depuis un numéro WhatsApp classique entraîne le blocage des numéros. Nous configurons le tout de manière sûre afin que votre numéro principal continue de fonctionner.",
    },
    {
      q: "Ai-je besoin d’un CRM pour cela ?",
      a: "Au-delà de quelques messages envoyés manuellement, oui. Un CRM regroupe vos contacts, vos conversations et vos automatisations en un seul endroit. Nous le mettons en place et formons votre équipe, afin qu’il fonctionne sans que nous ayons besoin de le surveiller chaque jour.",
    },
    {
      q: "Pouvez-vous rédiger les messages en arabe ?",
      a: "Oui. Nous rédigeons en anglais, en arabe ou dans les deux langues, selon le profil de vos clients.",
    },
    {
      q: "Combien coûte le marketing email et SMS au Liban ?",
      a: "Cela dépend de la taille de votre liste, de vos canaux et de l’ampleur de notre travail. Les frais d’envoi des fournisseurs sont distincts. Réservez un appel stratégique gratuit et nous vous remettrons un périmètre clair avant tout engagement.",
    },
  ],
  svc: {
    name: "Marketing email et SMS au Liban",
    type: "Marketing email, SMS et WhatsApp",
    description: "Listes de clients, relances automatiques et campagnes email, SMS et WhatsApp pour les entreprises au Liban, gérées depuis un seul CRM.",
    crumb: "Marketing email et SMS au Liban",
  },
  links: [
    { href: "/blog/whatsapp-marketing-lebanon", n: "Marketing WhatsApp au Liban (en anglais)", l: "Comment les entreprises libanaises vendent via WhatsApp." },
    { href: "/services/crm", n: "Mise en place d’un CRM (en anglais)", l: "Chaque prospect, message et transaction au même endroit." },
    { href: "/services/whatsapp-automation", n: "Automatisation WhatsApp (en anglais)", l: "Chatbots, relances et suivi des ventes sur WhatsApp." },
    { href: "/blog/track-whatsapp-sales-meta-ads", n: "Suivre les ventes WhatsApp depuis les publicités Meta (en anglais)", l: "Voyez quelle publicité a amené chaque acheteur." },
    { href: "/fr/meta-ads-agency-lebanon", n: "Agence Meta Ads au Liban", l: "Attirez de nouveaux clients, puis fidélisez-les par e-mail et SMS." },
    { href: "/fr", n: "Agence de marketing digital au Liban", l: "Tout ce que fait MK7 pour les marques libanaises." },
  ],
};

export default function FrEmailSmsMarketingLebanon() {
  return <FrLanding d={D} />;
}
