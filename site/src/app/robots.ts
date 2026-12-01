import type { MetadataRoute } from "next";
export const dynamic = "force-static";

/* The preview stays out of Google until launch. At launch set SITE_LIVE=1. */
const DISALLOW = ["/palettes", "/sampler", "/logos", "/admin"];
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Google-Extended", "Applebot-Extended", "Bingbot"];

export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_LIVE !== "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      // AI answer engines (ChatGPT, Perplexity, Claude, Gemini, Apple, Bing/Copilot): explicitly welcome
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: DISALLOW })),
    ],
    sitemap: "https://mk7media.com/sitemap.xml",
  };
}
