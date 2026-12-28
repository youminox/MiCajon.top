#!/usr/bin/env node
/**
 * Rebuilds data/article-index.json (lightweight DTOs) from src/content/articles/*.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const OUT_FILE = path.join(ROOT, "data", "article-index.json");
const PUBLIC_DIR = path.join(ROOT, "public");

function countWords(a) {
  const parts = [];
  if (a.title) parts.push(a.title);
  if (a.directAnswer) parts.push(a.directAnswer);
  if (a.comparisonTable) {
    parts.push(...(a.comparisonTable.headers || []));
    for (const r of a.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of a.products || []) {
    parts.push(p.name, p.bestFor, p.analysis, ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || []));
  }
  for (const s of a.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label, s.callout.text);
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (a.buyersGuide) parts.push(a.buyersGuide.heading, ...(a.buyersGuide.paragraphs || []));
  for (const f of a.faqs || []) parts.push(f.question, f.answer);
  const txt = parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
  return txt ? txt.split(" ").length : 0;
}

if (!fs.existsSync(ARTICLES_DIR)) {
  fs.writeFileSync(OUT_FILE, "[]\n", "utf8");
  console.log("No articles directory yet; wrote empty data/article-index.json");
  process.exit(0);
}

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort();
const index = [];

for (const file of files) {
  const fp = path.join(ARTICLES_DIR, file);
  const art = JSON.parse(fs.readFileSync(fp, "utf8"));
  const wc = countWords(art);
  const readTime = `${Math.max(4, Math.ceil(wc / 210))} min de lectura`;
  let validImage = null;
  if (art.type === "transactional" && art.requiresImage && art.image) {
    const abs = path.join(PUBLIC_DIR, art.image.replace(/^\/+/, ""));
    if (fs.existsSync(abs) && fs.statSync(abs).size < 100 * 1024) {
      validImage = art.image;
    }
  }

  index.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.transactionalSubtype ?? null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: wc,
    requiresImage: Boolean(validImage),
    image: validImage,
    imageWidth: validImage ? art.imageWidth || 840 : null,
    imageHeight: validImage ? art.imageHeight || 560 : null,
    imageAlt: validImage ? art.imageAlt || art.title : null,
    readTime,
    seoStatus: art.seoStatus === "vault" ? "vault" : "indexed",
    releaseAt: art.releaseAt || art.publishedAt || "2026-12-28",
    publishedAt: art.publishedAt || art.releaseAt || "2026-12-28",
    updatedAt: art.updatedAt || art.releaseAt || "2026-12-28",
  });
}

fs.writeFileSync(OUT_FILE, JSON.stringify(index, null, 2) + "\n", "utf8");
console.log(`Rebuilt data/article-index.json with ${index.length} entries.`);
