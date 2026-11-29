export type ChapterTranslations = { te: string; de: string }
type PageDef = ChapterTranslations & { path: string; label: string; n?: string }

export const pages: PageDef[] = [
  { path: '/', label: 'Home', te: 'హోమ్', de: 'Startseite', n: '01' },
  { path: '/about', label: 'About', te: 'నా గురించి', de: 'Über mich', n: '02' },
  { path: '/work', label: 'Work', te: 'పని', de: 'Werdegang', n: '03' },
  { path: '/research', label: 'Research', te: 'పరిశోధన', de: 'Forschung', n: '04' },
  { path: '/lab', label: 'Lab', te: 'ప్రయోగశాల', de: 'Labor', n: '05' },
  { path: '/repositories', label: 'Repositories', te: 'రిపోజిటరీలు', de: 'Repositorien' },
  { path: '/contact', label: 'Contact', te: 'సంప్రదించండి', de: 'Kontakt', n: '06' },
]

export const railPages = pages.filter((p) => p.n)

export function isActive(path: string, pathname: string) {
  if (path === '/') return pathname === '/'
  return pathname === path || pathname.startsWith(path + '/')
}

export function pageFor(pathname: string, exact = false) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return pages.find((page) => exact ? page.path === path : isActive(page.path, path))
}

/**
 * Six fixed column guides divide the viewport (six chapters, six columns).
 * On wide screens content starts on the first guide, leaving column 0 for the rail.
 */
export const wrap = 'w-full px-5 md:px-10 xl:pl-[calc(16.6667vw+28px)] xl:pr-[calc(8.333vw)]'
