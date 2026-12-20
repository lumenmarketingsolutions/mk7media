import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { SERVICE_DEFS } from "@/lib/services";
import { FAQS } from "@/lib/faqs";
import { getPosts } from "@/lib/blog";

export const dynamic = "force-static";

/* /llms-full.txt: the short llms.txt plus every service page and blog guide as plain markdown, for AI crawlers. */
export function GET() {
  const base = fs.readFileSync(path.join(process.cwd(), "public", "llms.txt"), "utf8").trim();
  const out: string[] = [base, "", "---", "", "# Full content", ""];

  out.push("## Frequently asked questions about MK7 Media", "");
  for (const f of FAQS) out.push(`### ${f.q}`, f.a, "");

  out.push("## Services in detail", "");
  for (const s of SERVICE_DEFS) {
    out.push(`### ${s.name}`, `URL: https://mk7media.com/services/${s.slug}`, "", s.seoDescription, "", s.lede, "");
    for (const f of s.faqs) out.push(`**${f.q}** ${f.a}`, "");
  }

  out.push("## Guides (blog)", "");
  for (const p of getPosts()) {
    const { content } = matter(fs.readFileSync(path.join(process.cwd(), "content", "blog", `${p.slug}.md`), "utf8"));
    const body = content.replace(/^# .*\n/, "").replace(/\n{3,}/g, "\n\n").trim();
    out.push(`### ${p.title}`, `URL: https://mk7media.com/blog/${p.slug} · Published ${p.date} · By Marykate Ghazarian, founder of MK7 Media`, "", body, "");
  }

  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
