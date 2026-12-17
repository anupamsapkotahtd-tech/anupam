import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve('public/images');
const extensions = new Set(['.jpg', '.jpeg', '.jfif']);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (extensions.has(path.extname(entry.name).toLowerCase())) yield full;
  }
}

let saved = 0;
for await (const file of walk(root)) {
  const before = (await stat(file)).size;
  const buffer = await readFile(file);
  const output = await sharp(buffer)
    .rotate()
    .resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true, progressive: true })
    .toBuffer();
  await writeFile(file, output);
  const after = output.length;
  saved += before - after;
  console.log(`${path.relative(root, file)}: ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB`);
}

const svg = await readFile(path.join(root, 'og-cover.svg'));
const og = await sharp(svg).resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
await writeFile(path.join(root, 'og-cover.jpg'), og);
console.log(`og-cover.jpg: ${Math.round(og.length / 1024)}KB`);
console.log(`Total saved: ${Math.round(saved / 1024)}KB`);
