import { GOOGLE_REVIEWS } from "@/lib/site";

/* Small "5.0 on Google" badge linking to the real Google reviews. */
export function GoogleRating({ className = "" }: { className?: string }) {
  const { rating, count, url } = GOOGLE_REVIEWS;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center gap-2 text-[13.5px] text-muted transition-colors hover:text-text ${className}`}
      aria-label={`Rated ${rating} out of 5 on Google from ${count} reviews`}
    >
      <span aria-hidden className="tracking-[0.08em] text-[#f5b301]">★★★★★</span>
      <span>
        <span className="font-semibold text-text">{rating}</span> on Google · {count} reviews
      </span>
    </a>
  );
}
