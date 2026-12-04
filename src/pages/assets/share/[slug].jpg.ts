import { INSIGHTS } from '../../../lib/insights.mjs';
import { getSharp, slugOf, sourceOf, fileOf } from '../../../lib/share.mjs';
// One JPEG per Insights post, used as its link preview image. See src/lib/share.mjs.
export async function getStaticPaths() {
  if (!(await getSharp())) return [];
  return INSIGHTS.map((it) => ({ params: { slug: slugOf(it) }, props: { src: sourceOf(it) } }));
}
export async function GET({ props }) {
  const sharp = await getSharp();
  const buf = await sharp(fileOf(props.src)).flatten({ background: '#ffffff' }).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
  return new Response(buf, { headers: { 'Content-Type': 'image/jpeg' } });
}
