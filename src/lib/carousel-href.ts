// Older entries store full production URLs. Keep project routes on the
// current host (including local review) and preserve unrelated external links.
export function carouselHref(link: string, category: string, portfolioSlug: string) {
  const raw = link?.trim()
  if (!raw || /[\\\x00-\x1f]/.test(raw)) return null
  let url: URL
  try {
    url = new URL(raw, 'https://portfolio.invalid')
  } catch {
    return null
  }
  if (!['http:', 'https:'].includes(url.protocol)) return null
  const path = url.pathname.replace(/^\/preview\//, '/')
  const parts = path.split('/').filter(Boolean)
  const label = category?.trim().toLowerCase().replace(/\s+/g, '-')
  const project = parts.length === 2 && parts[0].toLowerCase() === label
  if (url.hostname !== 'portfolio.invalid' && !project) return url.href
  if (path.startsWith('//')) return null
  const prefix = portfolioSlug ? `/${portfolioSlug}` : ''
  return prefix + path + url.search + url.hash
}
