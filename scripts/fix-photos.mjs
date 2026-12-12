import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const data = JSON.parse(await fs.readFile(path.join(root,'src/data/fixed-photos.json'),'utf8'));
const dir = path.join(root,'public/images/fixed');
const manifest = path.join(root,'src/data/fixed-local-images.json');
const localOnly = process.argv.includes('--local-only');
await fs.mkdir(dir,{recursive:true});
function ext(b) {
  if(b.length<128) return null;
  if(b[0]===255 && b[1]===216 && b[2]===255 && b.lastIndexOf(Buffer.from([255,217]))>2) return 'jpg';
  if(b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])) && b.subarray(12,16).toString()==='IHDR' && b.includes(Buffer.from('IEND'))) return 'png';
  if(b.subarray(0,4).toString()==='RIFF' && b.subarray(8,12).toString()==='WEBP' && b.readUInt32LE(4)+8<=b.length) return 'webp';
  return null;
}
async function processPhoto([id,p]) {
  const files = await fs.readdir(dir);
  for(const f of files) {
    if(path.parse(f).name!==p.file) continue;
    const b=await fs.readFile(path.join(dir,f)); const e=ext(b);
    if(e) { const dest=`${p.file}.${e}`; if(dest!==f) await fs.writeFile(path.join(dir,dest),b); return [id,`/images/fixed/${dest}`]; }
  }
  if(!localOnly) for(const url of p.urls) {
    try {
      const res=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(15000),headers:{'User-Agent':'Mozilla/5.0','Accept':'image/png,image/jpeg,image/webp,image/*;q=0.8'}});
      if(!res.ok) throw Error(`HTTP ${res.status}`);
      const b=Buffer.from(await res.arrayBuffer()); const e=ext(b);
      if(!e) throw Error('Not a supported image (HTML rejected)');
      const dest=`${p.file}.${e}`;await fs.writeFile(path.join(dir,dest),b);return [id,`/images/fixed/${dest}`];
    } catch(e) { console.log(`${p.file}: ${e.message}`); }
  }
  console.log(`MISSING: ${p.file} — open fix-photos.html to save manually`);return [id,null];
}
const results=await Promise.all(Object.entries(data).map(processPhoto));
const valid=Object.fromEntries(results.filter(([,v])=>v));
await fs.writeFile(manifest,JSON.stringify(valid,null,2)+'\n');
console.log(`${Object.keys(valid).length}/${results.length} image files saved locally. ASUS shares the monitor photo.`);
if(Object.keys(valid).length!==results.length) process.exitCode=1;
