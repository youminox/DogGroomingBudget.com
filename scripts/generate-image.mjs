#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for DogGroomingBudget.com
 *
 * STRICT SAFETY LOCKS:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CAP OF 20 IMAGES across the entire project: refuses any new API call once 20 .webp files exist.
 * 3. Calls Supabase Edge Function `doggroomingbudget-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes), 960x540 landscape WebP.
 * 5. Enforces anti-similarity tracking in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/doggroomingbudget-images";
const TOKEN = "dgb-img-2026";
const MAX_IMAGES_CAP = 20;
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level editorial framing across a clean home grooming station",
  "50mm shallow depth-of-field close-up showcasing stainless steel tool textures",
  "three-quarter elevated angle looking down over an organized pet care setup",
  "diagonal documentary side angle across a bright utility counter",
  "low-angle natural studio perspective emphasizing sturdy hardware construction",
  "40mm clean overhead-tilted flatlay with crisp alignment and breathable space",
  "85mm tight macro editorial shot highlighting precision grooming blades and pins",
  "wide-medium residential frame showing home grooming tools with soft warm background bokeh",
];

const LIGHTINGS = [
  "soft diffused morning daylight through a white linen-curtained window",
  "crisp neutral 5000K natural northern window light with gentle shadows",
  "warm late-afternoon sunbeams grazing pale wood and matte hardware",
  "bright airy overcast patio daylight with accurate natural color tones",
  "clean side-lit interior daylight accentuating brushed metal and soft fur textures",
  "gentle sunlit bathroom studio lighting with subtle ceramic tile reflection",
];

const SETTINGS = [
  "bright home mudroom dog grooming nook with butcher-block counter",
  "minimalist tiled modern home bathroom vanity with neat linen towels",
  "airy sunlit garage DIY pet grooming corner with clean concrete floor",
  "bright Scandinavian-style laundry room grooming station with sage shelving",
  "clean outdoor covered wooden patio washing space with potted greenery",
  "organized American suburban home utility bench with woven storage baskets",
];

const PALETTES = [
  "soft mint cream, deep forest green, warm natural oak, brushed stainless steel",
  "crisp ivory white, terracotta orange accent, slate charcoal, pale birch wood",
  "eucalyptus sage, warm honey beige, matte black hardware, clean ceramic white",
  "soft botanical green, warm biscuit tan, anodized silver, muted linen gray",
  "clean alabaster white, warm walnut wood, burnt coral accent, soft moss green",
  "light seafoam tint, matte forest green, natural cotton cream, polished steel",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function loadPlan() {
  return fs
    .readFileSync(SEO_PLAN_PATH, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));
}

function pickUniqueCombo(item, usedList) {
  const usedSignatures = new Set(usedList.map((u) => u.signature));
  for (let offset = 0; offset < 256; offset++) {
    const idx = item.id + offset;
    const camera = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
    const lighting = LIGHTINGS[(idx * 3 + 1) % LIGHTINGS.length];
    const setting = SETTINGS[(idx * 5 + 2) % SETTINGS.length];
    const palette = PALETTES[(idx * 7 + 3) % PALETTES.length];
    const signature = `${camera}|${lighting}|${setting}|${palette}`;
    if (!usedSignatures.has(signature)) {
      return { camera, lighting, setting, palette, signature };
    }
  }
  throw new Error(`Unable to find unique visual signature for ${item.slug}`);
}

async function compressUnder100KB(buffer, outPath) {
  let width = 960;
  let quality = 76;

  for (let attempt = 0; attempt < 12; attempt++) {
    const out = await sharp(buffer)
      .resize({
        width,
        height: Math.round((width * 9) / 16),
        fit: "cover",
        withoutEnlargement: true,
      })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (out.length < MAX_BYTES) {
      fs.writeFileSync(outPath, out);
      return out.length;
    }

    if (quality > 42) {
      quality -= 7;
    } else {
      width = Math.max(640, Math.round(width * 0.88));
      quality = Math.max(32, quality - 4);
    }
  }

  const finalBuf = await sharp(buffer)
    .resize({ width: 640, height: 360, fit: "cover", withoutEnlargement: true })
    .webp({ quality: 32, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, finalBuf);
  return finalBuf.length;
}

export async function generateImageForItem(item, { force = false } = {}) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: Refusing image generation for non-designated item: ${item?.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  const existingFiles = fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp"));

  if (
    !force &&
    fs.existsSync(outPath) &&
    fs.statSync(outPath).size < MAX_BYTES &&
    fs.statSync(outPath).size > 2000
  ) {
    return { slug: item.slug, skipped: true, bytes: fs.statSync(outPath).size };
  }

  if (!fs.existsSync(outPath) && existingFiles.length >= MAX_IMAGES_CAP) {
    throw new Error(
      `HARD CAP REACHED: Already generated ${existingFiles.length}/${MAX_IMAGES_CAP} images. Blocking call for ${item.slug}.`
    );
  }

  const used = loadUsedPrompts();
  if (!used.some((u) => u.slug === item.slug) && used.length >= MAX_IMAGES_CAP) {
    throw new Error(
      `HARD CAP REACHED in used-image-prompts.json (${used.length}/${MAX_IMAGES_CAP}). Blocking call for ${item.slug}.`
    );
  }

  const combo = pickUniqueCombo(item, used);
  const subject = item.uniqueVisualBrief || item.title;
  const prompt = `${subject}, photographed in a ${combo.setting}, ${combo.camera}, ${combo.lighting}, color palette of ${combo.palette}`;

  let resJson = null;
  let lastErr = null;

  for (let retry = 0; retry < 3; retry++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-dgb-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      resJson = await res.json();
      if (res.ok && resJson?.ok && resJson?.b64_json) {
        break;
      }
      lastErr = new Error(resJson?.error || `HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
    }
    await new Promise((r) => setTimeout(r, 1500 * (retry + 1)));
  }

  if (!resJson?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuffer = Buffer.from(resJson.b64_json, "base64");
  const finalBytes = await compressUnder100KB(rawBuffer, outPath);

  if (finalBytes >= MAX_BYTES) {
    throw new Error(`Image for ${item.slug} exceeded 100 KB (${finalBytes} bytes)`);
  }

  const latestUsed = loadUsedPrompts().filter((u) => u.slug !== item.slug);
  latestUsed.push({
    slug: item.slug,
    subject,
    setting: combo.setting,
    camera: combo.camera,
    lighting: combo.lighting,
    palette: combo.palette,
    signature: combo.signature,
    bytes: finalBytes,
    model: "gpt-image-2.5-flare",
    quality: "low",
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(latestUsed);

  return { slug: item.slug, skipped: false, bytes: finalBytes };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf("--slug");
  const allRequired = args.includes("--all-required");
  const force = args.includes("--force");
  const plan = loadPlan();

  if (slugIdx !== -1 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const item = plan.find((x) => x.slug === slug);
    if (!item) {
      console.error(`Slug not found in seo-plan.json: ${slug}`);
      process.exit(1);
    }
    const r = await generateImageForItem(item, { force });
    console.log(JSON.stringify(r));
  } else if (allRequired) {
    const targets = plan.filter((x) => x.requiresImage === true);
    if (targets.length !== MAX_IMAGES_CAP) {
      console.error(`Expected exactly ${MAX_IMAGES_CAP} requiresImage items, found ${targets.length}`);
      process.exit(1);
    }
    for (const item of targets) {
      const r = await generateImageForItem(item, { force });
      console.log(JSON.stringify(r));
    }
    console.log(`ALL ${targets.length} IMAGES VERIFIED (< 100 KB WebP).`);
  } else {
    console.error("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required [--force]");
    process.exit(1);
  }
}
