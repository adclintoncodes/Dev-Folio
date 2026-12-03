/**
 * Prefix static image paths with the GitHub Pages basePath when set.
 * Required for `images.unoptimized` static exports under /Dev-Folio.
 */
export default function imageLoader({ src }: { src: string }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (/^https?:\/\//.test(src) || src.startsWith("data:")) return src;
  if (!src.startsWith("/")) return `${base}/${src}`;
  return `${base}${src}`;
}
