import puppeteer from 'puppeteer-core'

const baseUrl = process.env.SMOKE_URL ?? 'http://127.0.0.1:3011/'
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})
const failures = []
const consoleErrors = []

try {
  for (const width of [320, 390, 768, 1440, 1920, 2560, 3840]) {
    const page = await browser.newPage()
    await page.setViewport({ width, height: width < 900 ? 844 : 1000, deviceScaleFactor: 1 })
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(`/ ${width}px console: ${message.text()}`)
    })
    page.on('pageerror', (error) => consoleErrors.push(`/ ${width}px page: ${error.message}`))
    await page.goto(new URL('/', baseUrl).href, { waitUntil: 'networkidle0' })

    const state = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      h1: document.querySelectorAll('h1').length,
      projects: document.querySelectorAll('.project-grid article').length,
      timelineCards: document.querySelectorAll('.timeline-card').length,
      headerHeight: document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0,
      rootFont: Number.parseFloat(getComputedStyle(document.documentElement).fontSize),
      headerWidth: document.querySelector('.site-header')?.getBoundingClientRect().width ?? 0,
      contactVisible: document.querySelector('.contact') ? true : false,
      privacyOpen: document.querySelector('.privacy-notice')?.hasAttribute('open') ?? false,
      skipLinkPresent: !!document.querySelector('.skip-link'),
      footerPresent: !!document.querySelector('.site-footer'),
      fragmentTarget: (() => {
        const el = document.querySelector('#projects')
        return el ? el.getBoundingClientRect().top : null
      })(),
    }))

    if (state.overflow > 1) failures.push(`/ ${width}px overflows by ${state.overflow}px.`)
    if (state.h1 !== 1) failures.push(`/ ${width}px rendered ${state.h1} h1 elements.`)
    if (state.projects !== 5) failures.push(`/ ${width}px rendered ${state.projects} project cards.`)
    if (state.timelineCards !== 9) failures.push(`/ ${width}px rendered ${state.timelineCards} timeline cards.`)
    if (width >= 1400 && state.rootFont < 16) failures.push(`/ ${width}px root font did not scale: ${state.rootFont}px.`)
    if (width >= 2000 && state.rootFont < 18) failures.push(`/ ${width}px ultra-wide root font did not scale: ${state.rootFont}px.`)
    if (width >= 2000 && state.headerWidth > 2281) failures.push(`/ ${width}px content cap exceeded: ${state.headerWidth}px.`)
    if (width <= 700 && state.fragmentTarget !== null && state.fragmentTarget < 80) failures.push(`/ ${width}px header may cover content: project section top is ${state.fragmentTarget}px with header ${state.headerHeight}px.`)
    if (!state.skipLinkPresent) failures.push(`/ ${width}px skip link is missing.`)
    if (!state.footerPresent) failures.push(`/ ${width}px footer is missing.`)
    if (!state.privacyOpen) {
      await page.click('.privacy-notice summary')
      const privacyState = await page.evaluate(() => ({
        open: document.querySelector('.privacy-notice')?.hasAttribute('open') ?? false,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      }))
      if (!privacyState.open) failures.push(`/ ${width}px privacy disclosure did not open.`)
      if (privacyState.overflow > 1) failures.push(`/ ${width}px privacy disclosure overflows by ${privacyState.overflow}px.`)
    }
    if (!state.contactVisible) failures.push(`/ ${width}px contact section is not visible.`)

    await page.close()
  }
} finally {
  await browser.close()
}

failures.push(...consoleErrors)
if (failures.length) throw new Error(`Browser smoke test failed:\n- ${failures.join('\n- ')}`)
console.log('Browser smoke test passed for the portfolio route at 320, 390, 768, 1440, 1920, 2560, and 3840px.')
