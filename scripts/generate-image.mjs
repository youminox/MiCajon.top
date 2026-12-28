#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiCajon.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `micajon-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/micajon-images";
const TOKEN = process.env.MICAJON_IMG_TOKEN || "micajon-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level studio framing capturing the natural birch woodgrain frontplate and warm floor reflections",
  "50mm shallow depth-of-field close-up emphasizing wood veneer texture, corner tuning screws, and acoustic craft",
  "three-quarter elevated editorial perspective showing percussion instruments arranged on a warm hardwood stage",
  "45-degree diagonal studio composition highlighting depth, natural shadows, and tactile acoustic materials",
  "85mm tight editorial still life framing focusing on curved wooden shells, rawhide heads, and matte hardware",
  "low-angle dramatic stage perspective across polished timber planks with soft rim lighting",
  "horizontal editorial lifestyle view inside a sunlit acoustic rehearsal room in Madrid or Lima",
  "clean side-profile angle emphasizing ergonomic cabinet contours, rear sound port, and brushed metal details",
  "wide natural-light luthier workbench composition with percussion accessories and wooden craftsmanship",
  "angled top-down editorial view capturing percussion textures, woven gig bag fabric, and brushed steel",
];

const LIGHTINGS = [
  "soft diffused morning window daylight grazing natural birch and cedar woodgrain",
  "warm late-afternoon golden sunbeams casting gentle diagonal shadows across timber studio floorboards",
  "crisp overcast skylight highlighting rawhide drumhead texture and satin wood lacquer",
  "warm acoustic tablao tungsten stage light balanced with cool indirect window fill light",
  "bright Scandinavian natural studio daylight showcasing clean birch edges and dark ebony contrast",
  "clean neutral editorial softbox illumination with delicate specular highlights on brushed chrome hardware",
  "intimate evening recording studio rim light with warm amber glow and rich mahogany shadows",
];

const SETTINGS = [
  "sunlit acoustic rehearsal room with oak floorboards and terracotta plaster walls",
  "artisan percussion luthier workshop with warm walnut workbenches and wooden shavings",
  "intimate Spanish flamenco tablao timber stage with warm ambient spotlights",
  "contemporary home recording studio with acoustic wood slat diffusers and warm rugs",
  "bright Latin percussion practice loft in Lima with travertine accents and natural linen",
  "cozy unplugged live club corner with brick backdrop and dark wood platform",
  "clean modern conservatory music studio with pale birch paneling and soft daylight",
  "warm sunlit conservatory terrace with sandstone tiles and wooden percussion rack",
  "refined studio soundstage with matte charcoal acoustic foam and warm timber flooring",
  "minimalist Mediterranean music room with limewashed walls and handcrafted walnut stands",
];

const PALETTES = [
  "warm Baltic birch cream, matte obsidian black, deep crimson accent, brushed steel",
  "toasted Peruvian cedar, rich ochre amber, dark walnut, warm parchment neutral",
  "ebony stained oak, brushed brass hardware, ivory rawhide, warm terracotta",
  "natural maple wood, deep cobalt blue acoustic accent, charcoal slate, soft cream",
  "satin mahogany, antique bronze, warm sand beige, crisp natural shadow",
  "smoked walnut, matte black nylon fabric, warm honey birch, subtle copper",
  "pale European beechwood, dark espresso timber, muted burgundy, soft stone gray",
  "golden Siam oak, polished chrome rims, warm alabaster, deep espresso wood",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, indexOffset) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(`[SKIP] ${item.slug}.webp already exists (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
    return true;
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`);
  }

  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refusing image generation for non-required item: ${item.slug}`);
  }

  const used = loadUsedPrompts();
  const angle = CAMERA_ANGLES[indexOffset % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(indexOffset * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(indexOffset * 2 + 2) % SETTINGS.length];
  const palette = PALETTES[(indexOffset * 5 + 1) % PALETTES.length];

  const prompt = [
    item.uniqueVisualBrief || `Photorealistic editorial photo of ${item.primaryKeyword}`,
    `Setting: ${setting}`,
    `Lighting: ${lighting}`,
    `Camera angle: ${angle}`,
    `Color palette: ${palette}`,
    "Ultra-realistic commercial percussion photography, zero readable text, zero brand logos, zero watermarks.",
  ].join(". ");

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] Generating ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-micajon-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: ${JSON.stringify(data).slice(0, 300)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const comp = await compressUnderLimit(rawBuf, outPath);
  if (comp.bytes >= MAX_BYTES) {
    throw new Error(`Compressed image ${item.slug}.webp still >= 100 KB (${comp.bytes} bytes)`);
  }

  const nextUsed = used.filter((u) => u.slug !== item.slug);
  nextUsed.push({
    slug: item.slug,
    cluster: item.cluster,
    subject: item.uniqueVisualBrief,
    setting,
    lighting,
    cameraAngle: angle,
    palette,
    bytes: comp.bytes,
    dimensions: `${comp.width}x${comp.height}`,
    model: "gpt-image-2.5-flare",
    quality: "low",
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(nextUsed);

  console.log(
    `[OK] ${item.slug}.webp -> ${(comp.bytes / 1024).toFixed(1)} KB (${comp.width}x${comp.height}, q=${comp.quality})`
  );
  return true;
}

async function main() {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage);

  if (args.includes("--all-required")) {
    for (let i = 0; i < required.length; i++) {
      await generateOne(required[i], i);
    }
    console.log(`Done. Total WebP images: ${countExistingImages()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugIdx = args.indexOf("--slug");
  if (slugIdx >= 0 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const idx = required.findIndex((p) => p.slug === slug);
    if (idx < 0) {
      throw new Error(`Slug "${slug}" is not in the 20 requiresImage:true transactional list.`);
    }
    await generateOne(required[idx], idx);
    return;
  }

  console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
}

main().catch((err) => {
  console.error("IMAGE PIPELINE ERROR:", err.message);
  process.exit(1);
});
