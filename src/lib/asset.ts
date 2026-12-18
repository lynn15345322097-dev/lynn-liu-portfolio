/**
 * Resolve a site-root image path (e.g. '/images/portrait.jpg') against the
 * build's base URL, so images work both on a custom domain ('/') and on a
 * GitHub Pages project sub-path ('/lynn-liu-portfolio/').
 */
export function asset(path: string): string {
  if (!path || /^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  const base = import.meta.env.BASE_URL
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}
