import { crumbs } from "@/components/site/json-ld";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { SITE } from "@/lib/site";
import { FrShell } from "./_components/fr-shell";
import { FrCta, FrFaq, FrCloser, FrLinkList, frMetadata, type FrLink } from "./_components/fr-landing";

/* Page d’atterrissage en français pour les recherches « agence marketing au Liban » et « agence marketing digital à Beyrouth ».
   Version française de /marketing-agency-lebanon. */

const PATH = "/fr";
const EN = "/marketing-agency-lebanon";

export const metadata = frMetadata({
  title: "Agence marketing digital au Liban | MK7 Media",
  description:
    "MK7 Media est une agence de marketing à Beyrouth, au Liban : publicités Meta et Google, SEO, sites web, boutiques Shopify et suivi des ventes WhatsApp.",
  path: PATH,
  enPath: EN,
});

const WHY = [
  {
    n: "Conçu selon la façon dont le Liban achète",
    l: "La plupart des ventes ici commencent par une conversation WhatsApp ou un message Instagram et se terminent par un paiement à la livraison. Nous concevons les publicités, les relances et le suivi autour de cette réalité, et non autour d’une page de paiement que personne n’utilise.",
  },
  {
    n: "Des ventes que vos publicités peuvent voir",
    l: "Nous relions les conversations WhatsApp à votre pixel Meta, afin que les discussions qui se transforment en commandes soient remontées à Meta et que vos publicités trouvent davantage d’acheteurs, et non seulement davantage de messages.",
  },
  {
    n: "Une équipe unique à Beyrouth",
    l: "Publicités, site web, contenu et systèmes sont conçus par une seule équipe qui travaille ensemble à Beyrouth et connaît le marché, les saisons et le client.",
  },
  {
    n: "Standards internationaux, marché local",
    l: "Nous gérons des campagnes pour des marques aux États-Unis, au Canada, en Europe, dans le Golfe et en Australie, et nous apportons les mêmes systèmes aux entreprises libanaises.",
  },
];

const INTRO = [
  "Une agence de marketing digital au Liban a une seule mission : vous apporter plus de clients que ce qu’elle vous coûte. Cela semble évident, mais beaucoup d’entreprises ici paient pour des publications et des mentions « j’aime » sans jamais savoir ce que l’argent leur a rapporté. Les acheteurs libanais vous trouvent sur Instagram, consultent vos avis Google, puis envoient un message WhatsApp pour demander le prix. Si une étape de cette chaîne est faible, la vente part chez un concurrent.",
  "MK7 Media est une agence de marketing basée à Beyrouth. Nous construisons chaque étape de cette chaîne : les publicités qui vous font remarquer, le site web ou la boutique Shopify qui donne une image sérieuse, la présence sur Google et Google Maps que les gens consultent avant d’acheter, ainsi que le suivi WhatsApp et le suivi des ventes qui transforment les conversations en ventes mesurables. Nous travaillons avec des entreprises à Beyrouth, dans le Mont-Liban, au Nord, au Sud et dans la Bekaa, ainsi qu’avec des marques libanaises qui vendent dans le Golfe.",
];

/* Pages françaises lorsqu’elles existent, pages de services en anglais sinon. */
const SERVICES_FR: FrLink[] = [
  { href: "/fr/meta-ads-agency-lebanon", n: "Publicité payante", l: "Publicités Meta, Google, YouTube et TikTok conçues autour des ventes." },
  { href: "/fr/ecommerce-website-lebanon", n: "Boutiques en ligne", l: "Boutiques Shopify conçues pour vendre, avec les visites qui vont avec." },
  { href: "/services/whatsapp-automation", n: "Automatisation WhatsApp (en anglais)", l: "Des conversations qui se répondent d’elles-mêmes, et des ventes que le pixel peut voir." },
  { href: "/fr/website-design-lebanon", n: "Conception de sites web", l: "Des sites rapides qui transforment les visiteurs en demandes de contact, commandes et prospects." },
  { href: "/services/ai-automation", n: "Automatisation par IA (en anglais)", l: "Vos outils communiquent entre eux, et votre équipe arrête de copier-coller." },
  { href: "/services/crm", n: "Systèmes CRM (en anglais)", l: "Une configuration HighLevel où aucun prospect ne se perd." },
  { href: "/fr/social-media-marketing-lebanon", n: "Contenu et réseaux sociaux", l: "Reels et publicités qui font arrêter les gens de faire défiler l’écran." },
  { href: "/fr/seo-agency-lebanon", n: "SEO et référencement naturel", l: "Apparaître sur Google et dans les réponses de l’IA lorsque les acheteurs effectuent une recherche." },
  { href: "/fr/google-ads-agency-lebanon", n: "Publicité Google", l: "Annonces de recherche, shopping et YouTube auprès de ceux qui cherchent ce que vous vendez." },
  { href: "/fr/shopify-developer-lebanon", n: "Développement Shopify", l: "Boutiques Shopify avec paiement à la livraison et commandes WhatsApp." },
  { href: "/fr/geo-services-lebanon", n: "GEO et ChatGPT", l: "Faites recommander votre entreprise par les outils d’IA." },
  { href: "/fr/email-sms-marketing-lebanon", n: "Marketing par e-mail et SMS", l: "Relances et campagnes via WhatsApp, SMS et e-mail qui ramènent vos clients." },
];

const FAQ_FR = [
  {
    q: "Que fait une agence de marketing au Liban pour mon entreprise ?",
    a: "Nous trouvons vos clients et les transformons en ventes : publicités Meta et Google, site web ou boutique Shopify qui convertit, suivi WhatsApp, et suivi qui montre quelles publicités vendent réellement.",
  },
  {
    q: "Travaillez-vous avec de petites entreprises au Liban ?",
    a: "Oui. Nous travaillons avec de nouvelles marques qui cherchent leurs premiers clients et avec des entreprises libanaises établies, prêtes à aller plus loin. Lors de l’appel stratégique gratuit, nous vous disons honnêtement ce qui fonctionnerait avec votre budget.",
  },
  {
    q: "Pouvez-vous suivre les ventes réalisées via WhatsApp ou avec paiement à la livraison ?",
    a: "Oui. Nous relions vos conversations WhatsApp au pixel Meta et à l’API de conversions, ainsi une conversation qui devient une commande compte comme une vente dans vos publicités.",
  },
  {
    q: "Où se situe MK7 Media ?",
    a: "Notre équipe vit et travaille à Beyrouth, au Liban. Nous travaillons avec des clients dans tout le pays et dans neuf pays à travers le monde.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    crumbs([["MK7 Media en français", "/fr"]]),
    {
      "@type": "MarketingAgency",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      url: SITE.url,
      address: { "@type": "PostalAddress", addressLocality: "Beirut", addressCountry: "LB" },
      areaServed: { "@type": "Country", name: "Lebanon" },
      telephone: `+${SITE.whatsapp}`,
    },
    {
      "@type": "WebPage",
      "@id": `${SITE.url}${PATH}#webpage`,
      url: `${SITE.url}${PATH}`,
      name: "Agence marketing digital au Liban",
      description: "Agence de marketing digital à Beyrouth, au Liban : publicités Meta et Google, sites web, boutiques Shopify, automatisation WhatsApp, CRM et SEO.",
      inLanguage: "fr",
      about: { "@id": `${SITE.url}/#org` },
    },
    {
      "@type": "FAQPage",
      inLanguage: "fr",
      mainEntity: FAQ_FR.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function FrMarketingAgencyLebanon() {
  return (
    <FrShell enHref={EN}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">Beyrouth, Liban</p>
          </FadeUp>
          <RevealHeading
            as="h1"
            onView={false}
            delay={0.1}
            className="h-display mt-5 max-w-[15ch]"
            parts={["Agence de marketing digital", { t: "au Liban.", accent: true }]}
          />
          <FadeUp instant delay={0.4}>
            <p className="lede mt-6 max-w-[52ch]">
              MK7 Media est une agence de marketing au Liban pour les marques qui veulent des ventes, et non des « j’aime ». Publicités,
              sites web, WhatsApp et les systèmes qui les soutiennent, portés par une seule équipe à Beyrouth.
            </p>
          </FadeUp>
          <FadeUp instant delay={0.55} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <FrCta />
          </FadeUp>
        </div>
      </section>

      {/* WHY MK7 */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={["Pourquoi les marques libanaises", { t: "choisissent MK7.", accent: true }]} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 md:mt-20">
            {WHY.map((b, i) => (
              <FadeUp key={b.n} delay={i * 0.06} className="bg-bg">
                <div className="h-full p-7 md:p-10">
                  <p className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-10 text-[22px] font-semibold md:text-[26px]">{b.n}</h3>
                  <p className="mt-3 max-w-[46ch] text-[15px] leading-loose text-muted">{b.l}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              Services de marketing <span className="text-brand">au Liban.</span>
            </h2>
            <p className="mt-6 max-w-[36ch] text-[15.5px] leading-loose text-muted">
              Agence de marketing digital à Beyrouth couvrant tout ce dont votre marque a besoin pour vendre en ligne, de la première
              publicité jusqu’au suivi de la commande.
            </p>
          </FadeUp>
          <FrLinkList items={SERVICES_FR} />
        </div>
      </section>

      <FrFaq title={["Questions sur", { t: "le marketing au Liban.", accent: true }]} items={FAQ_FR} />

      <FrCloser title={["Prêt à vous développer", { t: "au Liban ?", accent: true }]} />
    </FrShell>
  );
}
