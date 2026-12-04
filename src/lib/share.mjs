// Share (link preview) images for Insights posts. Each post shares its own image instead of the
// site-wide one. The images on the site are WebP, which not every network accepts in a link
// preview, so a JPEG copy of each is made at build time (src/pages/assets/share/[slug].jpg.ts).
// By default a post shares its card image. To share something else, add to its entry in
// insights.mjs:  share: '/assets/photos/news/file.webp'  and  shareAlt: 'Description of it'.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { INSIGHTS } from './insights.mjs';

let sharpMod;
export async function getSharp() {
  if (sharpMod === undefined) {
    try { sharpMod = (await import('sharp')).default; } catch { sharpMod = null; }
  }
  return sharpMod;
}
export const slugOf = (it) => it.url.replace(/^\/insights\//, '').replace(/\/$/, '');
export const sourceOf = (it) => it.share || it.image;
export const fileOf = (src) => path.join(process.cwd(), 'public', src);

// Returns { path, width, height, alt, v } for an Insights post, or null for any other page.
export async function shareFor(pathname) {
  const p = pathname.endsWith('/') ? pathname : pathname + '/';
  const it = INSIGHTS.find((i) => i.url === p);
  if (!it) return null;
  const src = sourceOf(it);
  const file = fileOf(src);
  if (!fs.existsSync(file)) return null;
  const sharp = await getSharp();
  let width = 1200, height = 750;
  if (sharp) {
    try { const m = await sharp(file).metadata(); width = m.width || width; height = m.height || height; } catch {}
  }
  const v = crypto.createHash('md5').update(fs.readFileSync(file)).digest('hex').slice(0, 8);
  // Without sharp the JPEG copy cannot be made, so the post shares its WebP image directly.
  return { path: sharp ? '/assets/share/' + slugOf(it) + '.jpg' : src, width, height, alt: it.shareAlt || it.title, v };
}
