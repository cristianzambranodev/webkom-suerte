// Integración: tras el build, agrega srcset/sizes a las <img> que tienen versión -sm (ver respimg.json).
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
export default function respimg() {
  return { name: 'respimg', hooks: { 'astro:build:done': ({ dir }) => {
    const root = fileURLToPath(new URL('.', import.meta.url));
    const man = JSON.parse(fs.readFileSync(path.join(root, 'respimg.json'), 'utf8'));
    const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
    for (const f of walk(fileURLToPath(dir))) {
      const html = fs.readFileSync(f, 'utf8');
      const out = html.replace(/<img\b[^>]*>/g, (tag) => {
        if (/\ssrcset=|\sdata-img\b/.test(tag)) return tag;
        const m = tag.match(/\ssrc="([^"]+)"/); const r = m && man[m[1]]; if (!r) return tag;
        const lazy = /loading="lazy"/.test(tag);
        const sizes = `${lazy ? 'auto, ' : ''}(max-width: 760px) 86vw, 420px`;
        return tag.replace(/\s*\/?>$/, ` srcset="${r.sm} ${r.smw}w, ${m[1]} ${r.w}w" sizes="${sizes}">`);
      });
      if (out !== html) fs.writeFileSync(f, out);
    }
  } } };
}
