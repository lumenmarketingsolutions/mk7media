import { crumbs } from "@/components/site/json-ld";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { SITE } from "@/lib/site";
import { ArShell } from "./_components/ar-shell";
import { ArCta, ArFaq, ArCloser, ArLinkList, arMetadata, type ArLink } from "./_components/ar-landing";

/* Arabic landing page for "شركة تسويق في لبنان" and "شركة تسويق الكتروني في بيروت" searches.
   Arabic version of /marketing-agency-lebanon. */

const PATH = "/ar";
const EN = "/marketing-agency-lebanon";

export const metadata = arMetadata({
  title: "شركة تسويق رقمي في لبنان: إعلانات ومواقع | MK7 Media",
  description:
    "MK7 Media شركة تسويق إلكتروني في بيروت، لبنان. إعلانات Meta وGoogle، متاجر Shopify، مواقع، أتمتة WhatsApp، CRM وSEO للعلامات اللبنانية التي تريد أن تنمو.",
  path: PATH,
  enPath: EN,
});

const WHY = [
  {
    n: "مبنيّ على طريقة الشراء في لبنان",
    l: "معظم المبيعات هنا تبدأ بمحادثة على WhatsApp أو رسالة على Instagram وتنتهي بالدفع عند الاستلام. نبني الإعلانات والمتابعة والتتبّع حول هذا الواقع، لا حول صفحة دفع لا يستخدمها أحد.",
  },
  {
    n: "مبيعات تراها إعلاناتك فعلاً",
    l: "نربط محادثات WhatsApp ببيكسل Meta، فتعرف Meta أي المحادثات تتحوّل إلى طلبات، فتصل إعلاناتك إلى مشترين أكثر لا إلى رسائل أكثر فقط.",
  },
  {
    n: "فريق واحد في بيروت",
    l: "الإعلانات والموقع والمحتوى والأنظمة يبنيها فريق واحد يعمل معاً في بيروت ويعرف السوق والمواسم والزبون.",
  },
  {
    n: "معايير عالمية، وسوق محلية",
    l: "ندير حملات لعلامات تجارية في الولايات المتحدة وكندا وأوروبا والخليج وأستراليا، ونقدّم الأنظمة نفسها للشركات اللبنانية.",
  },
];

/* Arabic landing pages where they exist, English service pages otherwise. */
const SERVICES_AR: ArLink[] = [
  { href: "/ar/meta-ads-agency-lebanon", n: "الإعلانات المدفوعة", l: "إعلانات Meta وGoogle وYouTube وTikTok مبنية حول المبيعات." },
  { href: "/ar/ecommerce-website-lebanon", n: "المتاجر الإلكترونية", l: "متاجر Shopify مبنية لتبيع، ومعها الزيارات." },
  { href: "/services/whatsapp-automation", n: "أتمتة WhatsApp (بالإنجليزية)", l: "محادثات تردّ تلقائياً، ومبيعات يراها البيكسل." },
  { href: "/ar/website-design-lebanon", n: "تصميم المواقع", l: "مواقع سريعة تحوّل الزوار إلى مكالمات وطلبات وعملاء محتملين." },
  { href: "/services/ai-automation", n: "أتمتة بالذكاء الاصطناعي (بالإنجليزية)", l: "أدواتك تتواصل مع بعضها، فيتوقف فريقك عن النسخ واللصق." },
  { href: "/services/crm", n: "أنظمة CRM (بالإنجليزية)", l: "إعداد HighLevel لا يضيع معه أي عميل محتمل." },
  { href: "/ar/social-media-marketing-lebanon", n: "المحتوى والسوشيال ميديا", l: "ريلز وإعلانات توقف الناس عن التمرير وتلفت انتباههم." },
  { href: "/ar/seo-agency-lebanon", n: "SEO وتحسين محركات البحث", l: "الظهور على Google وفي إجابات الذكاء الاصطناعي عندما يبحث المشترون." },
  { href: "/ar/google-ads-agency-lebanon", n: "إعلانات Google", l: "إعلانات البحث والتسوق وYouTube أمام من يبحث عمّا تبيعه." },
  { href: "/ar/shopify-developer-lebanon", n: "تطوير متاجر Shopify", l: "متاجر Shopify مع الدفع عند الاستلام وطلبات WhatsApp." },
  { href: "/ar/geo-services-lebanon", n: "GEO والظهور في ChatGPT", l: "اجعل أدوات الذكاء الاصطناعي توصي بنشاطك التجاري." },
  { href: "/ar/email-sms-marketing-lebanon", n: "التسويق عبر البريد والرسائل النصية", l: "متابعات وحملات عبر WhatsApp وSMS والبريد الإلكتروني تعيد زبائنك إلى متجرك." },
];

const FAQ_AR = [
  {
    q: "ماذا تقدّم شركة تسويق في لبنان لنشاطي التجاري؟",
    a: "نصل إلى زبائنك ونحوّلهم إلى مبيعات: إعلانات Meta وGoogle، موقع أو متجر Shopify يحقّق التحويل، متابعة عبر WhatsApp، والتتبّع الذي يوضح أي الإعلانات تبيع فعلاً.",
  },
  {
    q: "هل تعملون مع الأعمال الصغيرة في لبنان؟",
    a: "نعم. نعمل مع علامات ناشئة تبحث عن زبائنها الأوائل ومع شركات لبنانية راسخة مستعدة للتوسّع. في المكالمة الاستراتيجية المجانية نخبرك بصدق ما الذي سينجح ضمن ميزانيتك.",
  },
  {
    q: "هل يمكنكم تتبّع المبيعات التي تتم عبر WhatsApp أو بالدفع عند الاستلام؟",
    a: "نعم. نربط محادثات WhatsApp ببيكسل Meta وConversions API، فتُحتسب المحادثة التي تتحوّل إلى طلب كعملية بيع في إعلاناتك.",
  },
  {
    q: "أين يقع مقر MK7 Media؟",
    a: "فريقنا يعيش ويعمل في بيروت، لبنان. نعمل مع عملاء في جميع المناطق اللبنانية وفي تسعة بلدان حول العالم.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    crumbs([["MK7 Media بالعربية", "/ar"]]),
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
      name: "شركة تسويق رقمي في لبنان",
      description: "شركة تسويق رقمي في بيروت، لبنان: إعلانات Meta وGoogle، مواقع، متاجر Shopify، أتمتة WhatsApp، CRM وSEO.",
      inLanguage: "ar",
      about: { "@id": `${SITE.url}/#org` },
    },
    {
      "@type": "FAQPage",
      inLanguage: "ar",
      mainEntity: FAQ_AR.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function ArMarketingAgencyLebanon() {
  return (
    <ArShell enHref={EN}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">بيروت، لبنان</p>
          </FadeUp>
          <RevealHeading
            as="h1"
            onView={false}
            delay={0.1}
            className="h-display mt-5 max-w-[15ch]"
            parts={["شركة تسويق رقمي", { t: "في لبنان.", accent: true }]}
          />
          <FadeUp instant delay={0.4}>
            <p className="lede mt-6 max-w-[52ch]">
              MK7 Media هي شركة التسويق الأولى في لبنان للعلامات التي تبحث عن المبيعات لا الإعجابات. إعلانات ومواقع وWhatsApp والأنظمة التي
              تقف خلفها، يديرها فريق واحد في بيروت.
            </p>
          </FadeUp>
          <FadeUp instant delay={0.55} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <ArCta />
          </FadeUp>
        </div>
      </section>

      {/* WHY MK7 */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={["لماذا تختار العلامات اللبنانية", { t: "MK7.", accent: true }]} />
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
              خدمات التسويق الإلكتروني <span className="text-brand">في لبنان.</span>
            </h2>
            <p className="mt-6 max-w-[36ch] text-[15.5px] leading-loose text-muted">
              شركة تسويق إلكتروني في بيروت تغطي كل ما تحتاجه علامتك لتبيع عبر الإنترنت، من الإعلان الأول حتى متابعة الطلب.
            </p>
          </FadeUp>
          <ArLinkList items={SERVICES_AR} />
        </div>
      </section>

      <ArFaq title={["أسئلة عن", { t: "التسويق في لبنان.", accent: true }]} items={FAQ_AR} />

      <ArCloser title={["هل أنت مستعدّ لتنمية أعمالك", { t: "في لبنان؟", accent: true }]} />
    </ArShell>
  );
}
