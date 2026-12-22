import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const DIR = path.join(process.cwd(), "content", "blog");

export type Post = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  date: string;
  category: string;
  readMinutes: number;
};

export function getPosts(): Post[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => {
      const { data } = matter(fs.readFileSync(path.join(DIR, f), "utf8"));
      return { slug: f.replace(/\.md$/, ""), ...(data as Omit<Post, "slug">) };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string) {
  const file = path.join(DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const html = marked.parse(content, { async: false }) as string;
  return { slug, ...(data as Omit<Post, "slug">), html, faq: extractFaq(content) };
}

/* Questions under a "## Frequently asked questions" heading (each "### Question" + answer), for FAQPage schema. */
function extractFaq(md: string): { q: string; a: string }[] {
  const m = md.match(/^## (?:Frequently asked questions|FAQs?|Quick answers[^\n]*)\s*$([\s\S]*?)(?=^## |(?![\s\S]))/im);
  if (!m) return [];
  return m[1]
    .split(/^### /m)
    .slice(1)
    .map((block) => {
      const [q, ...rest] = block.split("\n");
      const a = rest
        .join(" ")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[*_`>]/g, "")
        .replace(/\s+/g, " ")
        .trim();
      return { q: q.trim(), a };
    })
    .filter((f) => f.q && f.a);
}
