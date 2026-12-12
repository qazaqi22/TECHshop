import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('scripts/product-sources.json', root), 'utf8'));
const mapPath = new URL('src/data/verified-images.json', root);
const paths = JSON.parse(await readFile(mapPath, 'utf8'));
const output = new URL('public/images/verified/', root);
await mkdir(output, { recursive: true });
const headers = { 'User-Agent': 'Mozilla/5.0 (compatible; TECHZone catalogue image setup)', Accept: '*/*' };
const get = async (url) => {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw Error(`HTTP ${response.status}`);
  return response;
};
function imageExt(b) {
  if (b[0] === 255 && b[1] === 216 && b[2] === 255) return 'jpg';
  if (b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'png';
  if (b.toString('ascii',0,4) === 'RIFF' && b.toString('ascii',8,12) === 'WEBP') return 'webp';
  if (b.toString('ascii',4,12) === 'ftypavif') return 'avif';
  return null;
}
function decode(s) { return s.replace(/&amp;/g, '&').replace(/&#x2F;/gi,'/').replace(/&#39;/g,"'"); }
async function pageImages(url) {
  const html = await (await get(url)).text();
  const candidates = [];
  function add(v) {
    if (Array.isArray(v)) { v.forEach(add); return; }
    if (v && typeof v === 'object') { add(v.url || v.contentUrl); return; }
    if (typeof v !== 'string' || !v) return;
    try { const u = new URL(decode(v),url); if (u.protocol === 'https:' && !/\.svg(?:$|\?)/i.test(u.href)) candidates.push(u.href); } catch {}
  }
  function walk(v) {
    if (Array.isArray(v)) { v.forEach(walk); return; }
    if (!v || typeof v !== 'object') return;
    if ([v['@type']].flat().includes('Product')) add(v.image);
    Object.values(v).forEach(walk);
  }
  for (const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { walk(JSON.parse(m[1])); } catch {}
  }
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = Object.fromEntries([...m[0].matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/g)].map(a=>[a[1].toLowerCase(),a[3]]));
    if (['og:image','og:image:secure_url','twitter:image'].includes(attrs.property || attrs.name)) add(attrs.content);
  }
  return [...new Set(candidates)];
}
async function download(p) {
  const previous = paths[p.id];
  if (previous?.startsWith('/images/verified/')) {
    try { if (imageExt(await readFile(new URL('public'+previous,root)))) { console.log(`Already saved: ${p.name}`); return true; } } catch {}
  }
  async function save(url) {
    try {
      const b = Buffer.from(await (await get(url)).arrayBuffer());
      const ext = imageExt(b);
      if (!ext || b.length < 3000 || b.length > 25*1024*1024) return false;
      const name = `${p.id}.${ext}`;
      await writeFile(new URL(name, output),b);
      paths[p.id] = `/images/verified/${name}`;
      console.log(`Saved: ${p.name} -> ${name}`);
      return true;
    } catch { return false; }
  }
  if (p.photo && await save(p.photo)) return true;
  for (const page of [p.source,...(p.alternatePages || [])]) {
    try { for (const url of (await pageImages(page)).slice(0,4)) if (await save(url)) return true; } catch {}
  }
  console.warn(`Could not download: ${p.name} — ${p.source}`);
  return false;
}
let index = 0, count = 0;
await Promise.all(Array.from({length:4},async()=>{while(index < manifest.length){const p=manifest[index++]; if(await download(p)) count++;}}));
await writeFile(mapPath, JSON.stringify(paths,null,2)+'\n');
console.log(`${count}/${manifest.length} product images saved in ${fileURLToPath(output)}`);
if (count < manifest.length) process.exitCode = 1;
