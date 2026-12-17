import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const CSS_URL = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@500;600;700&family=Source+Sans+3:wght@400;500;600;700&display=swap';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const subsets = new Set(['latin', 'devanagari']);

const css = await (await fetch(CSS_URL, { headers: { 'User-Agent': UA } })).text();
const blocks = [...css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*\{([^}]+)\}/g)];
const groups = new Map();

for (const [, subset, body] of blocks) {
  if (!subsets.has(subset)) continue;
  const family = body.match(/font-family:\s*'([^']+)'/)?.[1];
  const weight = Number(body.match(/font-weight:\s*(\d+)/)?.[1]);
  const url = body.match(/src:\s*url\(([^)]+)\)/)?.[1];
  const range = body.match(/unicode-range:\s*([^;]+);/)?.[1]?.trim();
  if (!family || !weight || !url || !range) continue;
  const key = `${family}|${subset}|${url}`;
  if (!groups.has(key)) groups.set(key, { family, subset, url, range, weights: [] });
  groups.get(key).weights.push(weight);
}

await mkdir('public/fonts', { recursive: true });
const rules = [];
for (const group of groups.values()) {
  const weights = [...new Set(group.weights)].sort((a, b) => a - b);
  const weightValue = weights.length > 1 ? `${weights[0]} ${weights[weights.length - 1]}` : String(weights[0]);
  const slug = group.family.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const file = `${slug}-${group.subset}-${weightValue.replace(' ', '-')}.woff2`;
  const buffer = Buffer.from(await (await fetch(group.url, { headers: { 'User-Agent': UA } })).arrayBuffer());
  await writeFile(path.join('public/fonts', file), buffer);
  rules.push(`@font-face {\n  font-family: '${group.family}';\n  font-style: normal;\n  font-weight: ${weightValue};\n  font-display: swap;\n  src: url('/fonts/${file}') format('woff2');\n  unicode-range: ${group.range};\n}`);
  console.log(`${file}: ${Math.round(buffer.length / 1024)}KB`);
}

await writeFile('src/styles/fonts.css', `${rules.join('\n')}\n`);
console.log(`Wrote ${rules.length} font faces`);
