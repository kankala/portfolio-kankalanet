const baseUrl = (process.env.SMOKE_URL ?? 'http://127.0.0.1:3011/').replace(/\/?$/, '/')
const failures = []

const request = async (path) => {
  let response
  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      response = await fetch(new URL(path, baseUrl), { redirect: 'manual' })
      break
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250))
    }
  }
  if (!response) throw new Error(`Unable to reach ${baseUrl}`)
  return { response, body: await response.text() }
}

const home = await request('/')
if (home.response.status !== 200 || !home.body.includes('id="hero-title"')) failures.push('Home is unavailable or not prerendered.')
for (const header of ['x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy']) {
  if (!home.response.headers.has(header)) failures.push(`Home is missing ${header}.`)
}

const robots = await request('/robots.txt')
if (robots.response.status !== 200 || !robots.body.includes('portfolio.kankala.net/sitemap.xml')) failures.push('robots.txt is unavailable or invalid.')
const sitemap = await request('/sitemap.xml')
if (sitemap.response.status !== 200 || !sitemap.body.includes('<loc>https://portfolio.kankala.net/</loc>')) failures.push('sitemap.xml is unavailable or invalid.')
const favicon = await request('/favicon.svg')
if (favicon.response.status !== 200 || favicon.response.headers.get('content-type') !== 'image/svg+xml') failures.push('favicon.svg is unavailable or has the wrong type.')
const unknown = await request('/not-found-regression-check')
if (unknown.response.status !== 404) failures.push(`Unknown route returned ${unknown.response.status}, expected 404.`)

if (failures.length) throw new Error(`Server smoke test failed:\n- ${failures.join('\n- ')}`)
console.log('Server smoke test passed for prerendering, headers, crawler files, favicon, and real 404 responses.')
