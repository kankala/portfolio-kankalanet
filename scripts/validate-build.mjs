import { readFile, stat } from 'node:fs/promises'
import { resolve } from 'node:path'

const failures = []
const check = (condition, message) => {
  if (!condition) failures.push(message)
}

const html = await readFile(resolve('dist', 'index.html'), 'utf8')
const sitemap = await readFile(resolve('dist', 'sitemap.xml'), 'utf8')
check(!html.includes('<div id="root"></div>'), 'index.html was not prerendered.')
check((html.match(/<h1\b/g) ?? []).length === 1, 'index.html must contain exactly one h1.')
for (const marker of ['id="hero-title"', 'id="projects-title"', 'id="career-title"', 'kankala86@gmail.com', '개인정보·방문 통계 안내']) {
  check(html.includes(marker), `index.html is missing required content: ${marker}`)
}
check(html.includes('<link rel="canonical" href="https://portfolio.kankala.net/"'), 'Canonical URL is missing.')

const structuredData = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
check(structuredData.length === 1, 'index.html must contain exactly one structured-data block.')
for (const match of structuredData) {
  try {
    const schema = JSON.parse(match[1])
    check(schema['@type'] === 'ProfilePage', 'Structured data must describe a ProfilePage.')
    check(schema.url === 'https://portfolio.kankala.net/', 'Structured-data URL must match its canonical URL.')
    check(schema.mainEntity?.['@type'] === 'Person', 'ProfilePage mainEntity must be a Person.')
    check(schema.mainEntity?.name === '박민재', 'Person name must be 박민재.')
    check(schema.mainEntity?.jobTitle === '풀스택 개발자', `Person jobTitle is incorrect: ${schema.mainEntity?.jobTitle}`)
    check(schema.mainEntity?.url === 'https://kankala.net/', 'Person URL must be kankala.net.')
    check(schema.mainEntity?.sameAs?.includes('https://github.com/kankala'), 'Person sameAs must include GitHub.')
    check(/^\d{4}-\d{2}-\d{2}$/.test(schema.dateModified) && sitemap.includes(`<lastmod>${schema.dateModified}</lastmod>`), 'ProfilePage dateModified and sitemap lastmod must match.')
  } catch {
    failures.push('index.html structured data is not valid JSON.')
  }
}

for (const asset of ['favicon.svg', 'og-image.svg', 'robots.txt', 'sitemap.xml']) {
  try {
    check((await stat(resolve('dist', asset))).size > 0, `Asset is empty: ${asset}`)
  } catch {
    failures.push(`Referenced asset is missing: ${asset}`)
  }
}

const robots = await readFile(resolve('dist', 'robots.txt'), 'utf8')
check(robots.includes('Sitemap: https://portfolio.kankala.net/sitemap.xml'), 'robots.txt must declare the canonical sitemap.')
check(sitemap.includes('<loc>https://portfolio.kankala.net/</loc>'), 'sitemap.xml is missing the canonical URL.')

if (failures.length) throw new Error(`Build validation failed:\n- ${failures.join('\n- ')}`)
console.log('Validated prerendered portfolio, metadata, structured data, crawler files, and public assets.')
