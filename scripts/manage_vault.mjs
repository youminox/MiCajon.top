#!/usr/bin/env node
/**
 * Vault ISR CLI manager for MiCajon.top
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const cmd = process.argv[2] || "status";
const today = new Date().toISOString().slice(0, 10);

if (cmd === "status") {
  const indexed = plan.filter((p) => p.seoStatus === "indexed");
  const vault = plan.filter((p) => p.seoStatus === "vault");
  const activeNow = plan.filter(
    (p) => p.seoStatus === "indexed" || (p.seoStatus === "vault" && today >= p.releaseAt)
  );
  const byMonth = new Map();
  for (const v of vault) {
    const m = v.releaseAt.slice(0, 7);
    byMonth.set(m, (byMonth.get(m) || 0) + 1);
  }
  console.log("=== VAULT STATUS (MiCajon.top) ===");
  console.log(`Today: ${today}`);
  console.log(`Total planned: ${plan.length}`);
  console.log(`Day-1 indexed: ${indexed.length} (${((indexed.length / plan.length) * 100).toFixed(1)}%)`);
  console.log(`Scheduled vault: ${vault.length} (${((vault.length / plan.length) * 100).toFixed(1)}%)`);
  console.log(`Published as of today: ${activeNow.length}`);
  console.log("Monthly vault release calendar:");
  for (const [m, c] of [...byMonth.entries()].sort()) {
    console.log(`  ${m}: ${c} articles`);
  }
  process.exit(0);
}

if (cmd === "release") {
  const idx = process.argv.indexOf("--count");
  const count = idx >= 0 ? Math.max(1, parseInt(process.argv[idx + 1], 10) || 0) : 0;
  if (!count) {
    console.error("Usage: node scripts/manage_vault.mjs release --count N");
    process.exit(1);
  }
  const upcoming = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > today)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of upcoming) {
    item.seoStatus = "indexed";
    item.releaseAt = today;
    const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = today;
      art.publishedAt = today;
      art.updatedAt = today;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }
  const lines = ["[", ...plan.map((p, i) => JSON.stringify(p) + (i < plan.length - 1 ? "," : "")), "]"];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
  console.log(`Released ${upcoming.length} vault articles immediately to ${today}. Run rebuild-article-index.mjs next.`);
  process.exit(0);
}

console.log("Unknown command. Use: status | release --count N");
