// Collects every icon the site uses into lib/icons.generated.ts, so pages draw them at once instead of
// fetching each from api.iconify.design in the visitor's browser. Run after using a new icon: npm run icons
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const files = [];
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|json)$/.test(n) && n !== "icons.generated.ts") files.push(p);
  }
};
["app", "components", "lib", "cms-seed"].forEach(walk);

const used = new Set();
for (const f of files) {
  for (const m of readFileSync(f, "utf8").matchAll(/["']((?:solar|ri|logos|simple-icons|skill-icons|lucide):[a-z0-9-]+)["']/g)) used.add(m[1]);
}

// Names used on the site (and stored in the CMS) that the icon set does not have, with the icon that was meant.
const MEANT = {
  "solar:arrow-up-right-linear": "arrow-right-up-linear",
  "solar:droplet-bold-duotone": "waterdrop-bold-duotone",
  "solar:hammer-bold-duotone": "sledgehammer-bold-duotone",
  "solar:medal-ribbons-bold-duotone": "medal-ribbons-star-bold-duotone",
  "solar:palet-bold-duotone": "pallete-2-bold-duotone",
  "solar:water-drops-bold-duotone": "waterdrops-bold-duotone",
};
// Detailed logos are saved as files the browser can cache, so they do not weigh down every page's script.
const LARGE = 2500;
rmSync("public/icons", { recursive: true, force: true });
mkdirSync("public/icons", { recursive: true });

const sets = {};
const out = {};
for (const name of [...used].sort()) {
  const [prefix, asked] = name.split(":");
  const icon = MEANT[name] ?? asked;
  const set = (sets[prefix] ??= require(`@iconify-json/${prefix}/icons.json`));
  const alias = set.aliases?.[icon];
  const data = set.icons[icon] ?? (alias && set.icons[alias.parent]);
  if (!data) {
    console.warn(`not found, will load from the network: ${name}`);
    continue;
  }
  const w = data.width ?? set.width ?? 16;
  const h = data.height ?? set.height ?? 16;
  const box = `${data.left ?? 0} ${data.top ?? 0} ${w} ${h}`;
  if (data.body.length > LARGE) {
    const file = `/icons/${prefix}-${icon}.svg`;
    writeFileSync(`public${file}`, `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="${box}">${data.body}</svg>`);
    out[name] = [file, data.body.includes("currentColor") ? "mono" : "colour"];
  } else out[name] = [box, data.body];
}
writeFileSync(
  "lib/icons.generated.ts",
  `// Made by scripts/build-icons.mjs. Do not edit by hand.\nexport const ICONS: Record<string, [viewBoxOrFile: string, bodyOrKind: string]> = ${JSON.stringify(out, null, 1)};\n`,
);
console.log(`${Object.keys(out).length} icons`);
