#!/usr/bin/env node
/**
 * Syncs status ("completed" | "pending") in data/seo-plan.json based on src/content/articles/*.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
let completed = 0;

for (const item of plan) {
  const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (fs.existsSync(fp)) {
    item.status = "completed";
    completed++;
  } else {
    item.status = "pending";
  }
}

const lines = ["[", ...plan.map((p, i) => JSON.stringify(p) + (i < plan.length - 1 ? "," : "")), "]"];
fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
console.log(`Synced data/seo-plan.json: ${completed}/${plan.length} completed, ${plan.length - completed} pending.`);
