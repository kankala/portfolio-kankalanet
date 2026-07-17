import { readFile, stat } from 'node:fs/promises'
import { resolve } from 'node:path'

const failures = []
const check = (condition, message) => {
  if (!condition) failures.push(message)
}

const html = await readFile(resolve('dist', 'index.html'), 'utf8')
check(!html.includes('<div id="root"></div>'), 'index.html was not prerendered.')
check((html.match(/<h1\b/g) ?? []).length === 1, 'index.html must contain exactly one h1.')
for (const marker of ['id="hero-title"', 'id="projects-title"', 'id="career-title"', 'kankala86@gmail.com', '개인정보·방문 통계 안내']) {
  check(html.includes(marker), `index.html is missing required content: ${marker}`)
}
check(html.includes('<link rel="canonical" href="https://portfolio.kankala.net/"'), 'Canonical URL is missing.')
check(html.includes('"@type":"ProfilePage"'), 'ProfilePage structured data is missing.')

for (const asset of ['favicon.svg', 'og-image.svg', 'robots.txt', 'sitemap.xml']) {
  try {
    check((await stat(resolve('dist', asset))).size > 0, `Asset is empty: ${asset}`)
  } catch {
    failures.push(`Referenced asset is missing: ${asset}`)
  }
}

const robots = await readFile(resolve('dist', 'robots.txt'), 'utf8')
const sitemap = await readFile(resolve('dist', 'sitemap.xml'), 'utf8')
check(robots.includes('Sitemap: https://portfolio.kankala.net/sitemap.xml'), 'robots.txt must declare the canonical sitemap.')
check(sitemap.includes('<loc>https://portfolio.kankala.net/</loc>'), 'sitemap.xml is missing the canonical URL.')
check(sitemap.includes('<lastmod>2026-07-17</lastmod>'), 'sitemap.xml lastmod is missing or stale.')

if (failures.length) throw new Error(`Build validation failed:\n- ${failures.join('\n- ')}`)
console.log('Validated prerendered portfolio, metadata, crawler files, and public assets.')
