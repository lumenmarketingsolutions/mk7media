import Link from "next/link";
import { LangLinks } from "./lang-links";
import { Logo } from "./logo";
import { Cta } from "./cta";
import { GoogleRating } from "./google-rating";
import { SERVICES, SITE, CTA_HREF } from "@/lib/site";

const COLS = [
  { title: "Services", links: SERVICES.map((s) => ({ label: s.name, href: `/services/${s.slug}` })) },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Marketing agency in Lebanon", href: "/marketing-agency-lebanon" },
      { label: "Work", href: "/work" },
      { label: "White label for agencies", href: "/white-label" },
      { label: "Free website or ads audit", href: "/free-audit" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "In Lebanon",
    links: [
      { label: "SEO company", href: "/seo-agency-lebanon" },
      { label: "GEO / AI search", href: "/geo-services-lebanon" },
      { label: "Meta ads agency", href: "/meta-ads-agency-lebanon" },
      { label: "Google Ads agency", href: "/google-ads-agency-lebanon" },
      { label: "Website design", href: "/website-design-lebanon" },
      { label: "Ecommerce websites", href: "/ecommerce-website-lebanon" },
      { label: "Shopify developer", href: "/shopify-developer-lebanon" },
      { label: "Social media marketing", href: "/social-media-marketing-lebanon" },
      { label: "Email and SMS marketing", href: "/email-sms-marketing-lebanon" },
      { label: "Free marketing tools", href: "/tools" },
    ],
  },
  {
    title: "Worldwide",
    links: [
      { label: "UAE", href: "/marketing-agency/uae" },
      { label: "Saudi Arabia", href: "/marketing-agency/saudi-arabia" },
      { label: "Home services (US)", href: "/industries/home-services-usa" },
      { label: "Meta ads for UAE brands", href: "/meta-ads-agency-uae" },
      { label: "Shopify for UAE brands", href: "/shopify-developer-uae" },
      { label: "TikTok and Snapchat ads UAE", href: "/tiktok-snapchat-ads-uae" },
      { label: "WhatsApp marketing UAE", href: "/whatsapp-marketing-uae" },
      { label: "Dubai real estate ads", href: "/meta-ads-real-estate-dubai" },
      { label: "Website design Dubai", href: "/website-design-dubai" },
      { label: "SEO agency Dubai", href: "/seo-agency-dubai" },
      { label: "Social media Dubai", href: "/social-media-marketing-dubai" },
      { label: "Shopify for Saudi stores", href: "/shopify-developer-saudi-arabia" },
      { label: "Meta ads for Saudi brands", href: "/meta-ads-agency-saudi-arabia" },
      { label: "Snapchat ads for Saudi brands", href: "/snapchat-ads-saudi-arabia" },
      { label: "Qatar", href: "/marketing-agency/qatar" },
      { label: "Meta ads for Qatar brands", href: "/meta-ads-agency-qatar" },
      { label: "Kuwait", href: "/marketing-agency/kuwait" },
      { label: "Meta ads for Kuwait brands", href: "/meta-ads-agency-kuwait" },
      { label: "Jordan", href: "/marketing-agency/jordan" },
      { label: "Meta ads for Jordan brands", href: "/meta-ads-agency-jordan" },
      { label: "Iraq", href: "/marketing-agency/iraq" },
      { label: "Meta ads for Iraq brands", href: "/meta-ads-agency-iraq" },
      { label: "Oman", href: "/marketing-agency/oman" },
      { label: "Bahrain", href: "/marketing-agency/bahrain" },
      { label: "Cyprus", href: "/marketing-agency/cyprus" },
      { label: "Romania", href: "/marketing-agency/romania" },
      { label: "Meta ads for Romanian brands", href: "/meta-ads-agency-romania" },
      { label: "Meta ads for Cyprus brands", href: "/meta-ads-agency-cyprus" },
      { label: "United States", href: "/marketing-agency/usa" },
      { label: "United Kingdom", href: "/marketing-agency/uk" },
      { label: "Meta ads for UK brands", href: "/meta-ads-agency-uk" },
      { label: "Canada", href: "/marketing-agency/canada" },
      { label: "Meta ads for Canadian brands", href: "/meta-ads-agency-canada" },
      { label: "Shopify for Canadian stores", href: "/shopify-developer-canada" },
      { label: "Australia", href: "/marketing-agency/australia" },
      { label: "Meta ads for Australian brands", href: "/meta-ads-agency-australia" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "WhatsApp", href: `https://wa.me/${SITE.whatsapp}` },
      { label: "Instagram", href: `https://instagram.com/${SITE.instagram}` },
      { label: "Email", href: `mailto:${SITE.email}` },
      { label: "Strategy call", href: CTA_HREF },
    ],
  },
];

const PRODUCTS = [
  { label: "MK7 creator video posting", href: "https://mk7.io/" },
  { label: "AI receptionist", href: "https://mk7.io/ai-receptionist" },
  { label: "Unlimited graphic design", href: "https://mk7.io/design" },
  { label: "Website subscription", href: "https://mk7.io/websites" },
  { label: "DM automation", href: "https://mk7.io/dm-automation" },
  { label: "Google review software", href: "https://mk7.io/google-review-software" },
];

/* Final call to action + full sitemap. On desktop the content above lifts off it like a curtain. */
export function Footer() {
  return (
    <footer className="relative z-0 border-t border-line-soft bg-bg md:sticky md:bottom-0">
      <div className="relative overflow-hidden">
        <div aria-hidden className="grid-backdrop absolute inset-0" />
        <p
          aria-hidden
          className="pointer-events-none absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 text-[34vw] leading-none font-black tracking-[-0.06em] whitespace-nowrap select-none md:text-[22vw]"
          style={{
            color: "transparent",
            WebkitTextStroke: "1px rgba(255,255,255,0.05)",
            background: "linear-gradient(180deg, rgba(255,255,255,0.07), transparent 65%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          MK7
        </p>

        <div className="wrap relative pt-28 pb-14 md:pt-36">
          <div className="flex flex-col items-center gap-10 text-center md:flex-row md:items-end md:justify-between md:gap-8 md:text-left">
            <h2 className="h-section max-w-[14ch]">
              Your next customers are <span className="text-brand">out there.</span>
            </h2>
            <Cta href={CTA_HREF} size="lg" className="h-[58px] w-full max-w-[340px] text-[16px] md:h-[52px] md:w-auto md:max-w-none md:text-[15px]">
              Book a free strategy call
            </Cta>
          </div>

          <div className="mt-24 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line pt-12 md:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr_1fr]">
            <div className="col-span-2 md:col-span-1">
              <Logo />
              <p className="mt-4 max-w-[30ch] text-[14px] leading-relaxed text-muted">
                Ads, websites and automation for brands that want to grow. Based in Beirut.
              </p>
              <GoogleRating className="mt-4" />
            </div>
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="text-[13px] text-faint">{c.title}</p>
                <ul className="mt-4 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[14px] text-muted transition-colors hover:text-text">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-line pt-8">
            <p className="text-[13px] text-faint">Our products</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {PRODUCTS.map((p) => (
                <li key={p.label}>
                  <Link href={p.href} className="text-[14px] text-muted transition-colors hover:text-text">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12">
            <LangLinks />
          </div>
          <div className="mt-6 flex flex-col gap-3 text-[12px] text-faint md:flex-row md:justify-between">
            <p>© {new Date().getFullYear()} MK7 Media · Beirut, Lebanon</p>
            <p>Google Partner · Shopify Partner · Meta certified</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
