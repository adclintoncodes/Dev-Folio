/** Prefix absolute public paths with GitHub Pages basePath when set. */
export function assetPath(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!path) return path;
  if (/^https?:\/\//.test(path) || path.startsWith("data:")) return path;
  if (!path.startsWith("/")) return `${base}/${path}`;
  return `${base}${path}`;
}
