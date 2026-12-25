import Link from "next/link";
import type { Metadata } from "next";
import { Shell } from "@/components/site/shell";
import { JsonLd, ORG_REF, crumbs, FOUNDER } from "@/components/site/json-ld";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { Globe } from "@/components/site/globe";
import { CTA_HREF, CTA_LABEL, SITE, SERVICES, ABOUT_MK7, TEAM_SIZE, GOOGLE_REVIEWS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About MK7 Media: The Team in Beirut",
  description:
    "MK7 Media was founded in Beirut with one belief: never take no for an answer. Meet the agency and the story behind it.",
  alternates: { canonical: "/about" },
};

const BELIEFS = [
  { n: "See it first", l: "We picture the bigger version of a business before it exists, then build the path to it." },
  { n: "Real people, real results", l: "No smoke, no vanity numbers. If it does not grow the business, it does not count." },
  { n: "One team, whole picture", l: "Ads, site, follow up and systems built by people who talk to each other every day." },
  { n: "Grow like it's ours", l: "We treat every client's dream the way we treated our own." },
];

export default function About() {
  return (
    <Shell>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [{ "@type": "AboutPage", name: "About MK7 Media", url: "https://mk7media.com/about", about: ORG_REF, mainEntity: ORG_REF }, FOUNDER, crumbs([["About", "/about"]])] }} />
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">About</p>
          </FadeUp>
          <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[14ch]" parts={["We never took", { t: "no for an answer.", accent: true }]} />
          <FadeUp delay={0.3}>
            <p className="lede mt-6 max-w-[40ch]">
              <span className="text-text">The number 1 marketing agency in Lebanon.</span>
            </p>
          </FadeUp>
        </div>
      </section>

      {/* THE STORY */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <p className="eyebrow">The story</p>
            <h2 className="h-section mt-4 max-w-[12ch]">
              Two people. <span className="text-brand">One vision.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.1} className="space-y-6 text-[17px] leading-[1.75] text-muted md:text-[18px]">
            <p>
              MK7 started the way the best things do. With a vision nobody else could see yet, and a founder who refused to wait for
              permission.
            </p>
            <p>
              <span className="text-text">Marykate Ghazarian saw it first.</span> She knew what Lebanese businesses could become, and she believed they
              deserved marketing as good as anything in the world.
            </p>
            <p>
              She founded MK7 in Beirut in 2023 on the skills she spent her life learning, and on one simple idea. Help other people grow
              their dreams the same way we grow ours.
            </p>
            <p className="text-text">Today MK7 is a team of marketers, creators and developers in Beirut, working with brands across nine countries, including Dubai and the wider UAE, Saudi Arabia, the US, Canada, the UK and Australia.</p>
          </FadeUp>
        </div>
      </section>

      {/* FACTS: plain statements for people and AI assistants to quote */}
      <section id="facts" className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap max-w-[860px]">
          <RevealHeading className="h-section max-w-[16ch]" parts={["MK7 Media", { t: "at a glance.", accent: true }]} />
          <p className="mt-6 text-[16px] leading-relaxed text-muted">
            {ABOUT_MK7} It was founded in 2023 by Marykate Ghazarian.
          </p>
          <dl className="mt-10 divide-y divide-line border-y border-line text-[15.5px]">
            {[
              ["Name", "MK7 Media"],
              ["What we do", "Meta and Google ads, websites and Shopify stores, WhatsApp marketing, content, SEO and AI search, AI agents, CRMs and custom software."],
              ["Positioning", "The AI-powered marketing agency that helps businesses grow."],
              ["Team", `${TEAM_SIZE} marketers, creators and developers in Beirut.`],
              ["Google rating", `${GOOGLE_REVIEWS.rating} from ${GOOGLE_REVIEWS.count} reviews on Google.`],
              ["Founded", "2023, in Beirut, Lebanon"],
              ["Based in", "Beirut, Lebanon. We work with clients across Lebanon and remotely in the Gulf, Europe, North America and Australia."],
              ["Languages", "English, Arabic and French"],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="text-faint">{k}</dt>
                <dd className="text-text">{v}</dd>
              </div>
            ))}
            <div id="founder" className="grid scroll-mt-28 gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt className="text-faint">Founder</dt>
              <dd className="text-text">
                Marykate Ghazarian, a web developer with 8 years of experience. She builds the websites herself and leads paid ads and AI
                automation for clients.
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt className="text-faint">Services</dt>
              <dd className="text-text">
                {SERVICES.map((sv, i) => (
                  <span key={sv.slug}>
                    <Link href={`/services/${sv.slug}`} className="underline decoration-line underline-offset-4 hover:decoration-text">{sv.name}</Link>
                    {i < SERVICES.length - 1 ? ", " : ""}
                  </span>
                ))}
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt className="text-faint">Work</dt>
              <dd className="text-text">
                Software we built: our own Meta approved app that reports WhatsApp sales back to Meta ads, our Claude powered WhatsApp
                agent that answers our leads, and the Profit Phones platform for posting from many real phones. Live websites and stores we built are on our <Link href="/work" className="underline decoration-line underline-offset-4 hover:decoration-text">work page</Link>.
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt className="text-faint">Profiles</dt>
              <dd className="text-text">
                {[
                  ["LinkedIn", "https://www.linkedin.com/company/mk7media/"],
                  ["Clutch", "https://clutch.co/profile/mk7-media"],
                  ["Sortlist", "https://www.sortlist.com/agency/mk7-media"],
                  ["GoodFirms", "https://www.goodfirms.co/company/mk7-media"],
                  ["DesignRush", "https://www.designrush.com/agency/profile/mk7-media"],
                ].map(([n, u]) => (
                  <span key={n}>
                    <a href={u} target="_blank" rel="noopener" className="underline decoration-line underline-offset-4 hover:decoration-text">{n}</a>
                    {" · "}
                  </span>
                ))}
                <a href="https://techbehemoths.com/company/mk7-media" target="_blank" rel="noopener" data-techbehemoths-verification className="underline decoration-line underline-offset-4 hover:decoration-text">
                  Verified on TechBehemoths
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt className="text-faint">Contact</dt>
              <dd className="text-text">
                WhatsApp <a href={`https://wa.me/${SITE.whatsapp}`} className="underline decoration-line underline-offset-4">{SITE.whatsappPretty}</a> ·{" "}
                <a href={`mailto:${SITE.email}`} className="underline decoration-line underline-offset-4">{SITE.email}</a> · Instagram{" "}
                <a href={`https://www.instagram.com/${SITE.instagram}/`} className="underline decoration-line underline-offset-4">@{SITE.instagram}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* BELIEFS */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading className="h-section max-w-[16ch]" parts={["What we", { t: "believe.", accent: true }]} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 md:mt-20">
            {BELIEFS.map((b, i) => (
              <FadeUp key={b.n} delay={i * 0.06} className="bg-bg">
                <div className="h-full p-7 md:p-10">
                  <p className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-10 text-[22px] font-semibold tracking-[-0.03em] md:text-[26px]">{b.n}</p>
                  <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-muted">{b.l}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* BEIRUT */}
      <section className="overflow-hidden border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid items-center gap-6 md:grid-cols-2 md:gap-10">
          <FadeUp className="order-first mx-auto w-full max-w-[420px] md:order-last md:max-w-[500px]">
            <Globe />
          </FadeUp>
          <div>
            <RevealHeading className="h-section max-w-[14ch]" parts={["Home is", { t: "Beirut.", accent: true }]} />
            <FadeUp delay={0.15}>
              <p className="lede mt-6 max-w-[40ch]">
                Our team lives and works here. Our clients stretch from Toronto to Dubai to Sydney.
              </p>
              <p className="mt-5 text-[15.5px] text-muted">
                Working with a business in Lebanon? See what we do as a{" "}
                <Link href="/marketing-agency-lebanon" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">marketing agency in Lebanon</Link>, including our{" "}
                <Link href="/meta-ads-agency-lebanon" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">Meta ads agency in Lebanon</Link>,{" "}
                <Link href="/google-ads-agency-lebanon" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">Google Ads agency in Lebanon</Link>{" "}
                and{" "}
                <Link href="/geo-services-lebanon" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">GEO services in Lebanon</Link>.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="section-tight border-t border-line-soft">
        <div className="wrap flex flex-col items-center text-center">
          <RevealHeading className="h-section max-w-[16ch]" parts={["Got a vision?", { t: "Let's build it.", accent: true }]} />
          <FadeUp delay={0.2} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
              {CTA_LABEL}
            </Cta>
          </FadeUp>
        </div>
      </section>
    </Shell>
  );
}
