import Link from "next/link";
import { Globe } from "./globe";
import { RevealHeading, FadeUp } from "./reveal";

export function Based() {
  return (
    <section className="section overflow-hidden border-t border-line-soft" id="about">
      <div className="wrap grid items-center gap-4 md:grid-cols-2 md:gap-10">
        <div>
          <p className="eyebrow">Where we work</p>
          <RevealHeading className="h-section mt-4 max-w-[15ch]" parts={["Built in Beirut.", { t: "Working everywhere.", accent: true }]} />
          <FadeUp delay={0.15}>
            <p className="lede mt-6 max-w-[38ch]">
              Our team lives and works in Beirut. Our clients stretch from
              Toronto to Dubai to Sydney.
            </p>
            <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted">
              In Lebanon, we run a{" "}
              <Link href="/meta-ads-agency-lebanon" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">Meta ads agency</Link>,{" "}
              <Link href="/google-ads-agency-lebanon" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">Google Ads agency</Link>,{" "}
              <Link href="/social-media-marketing-lebanon" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">social media agency</Link>{" "}
              and{" "}
              <Link href="/geo-services-lebanon" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">GEO services in Lebanon</Link>{" "}
              for local businesses, as a{" "}
              <Link href="/marketing-agency-lebanon" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">digital marketing agency in Lebanon</Link>.
            </p>
            <dl className="mt-12 grid max-w-sm grid-cols-2 gap-y-6 border-t border-line pt-8 text-[14px]">
              <div>
                <dt className="text-muted">Home base</dt>
                <dd className="mt-1">Beirut</dd>
              </div>
              <div>
                <dt className="text-muted">Clients in</dt>
                <dd className="mt-1">9 countries</dd>
              </div>
              <div>
                <dt className="text-muted">Gulf</dt>
                <dd className="mt-1">UAE, Qatar, KSA</dd>
              </div>
              <div>
                <dt className="text-muted">Also</dt>
                <dd className="mt-1">US, Canada, Europe, Armenia, Australia</dd>
              </div>
            </dl>
          </FadeUp>
        </div>
        <FadeUp delay={0.1} className="relative order-first mx-auto w-full max-w-[420px] md:order-none md:max-w-[520px]">
          <Globe />
        </FadeUp>
      </div>
    </section>
  );
}
