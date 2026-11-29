import { chromium } from '@playwright/test'
const out = process.argv[2]
const browser = await chromium.launch()
const url = 'http://127.0.0.1:4173/'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// 1. Default motion
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  await page.addInitScript(() => {
    window.__cls = 0
    new PerformanceObserver((list) => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.__cls += e.value }).observe({ type: 'layout-shift', buffered: true })
  })
  await page.goto(url)
  await sleep(1500)
  const hidden = await page.evaluate(() => ({
    hiddenReveal: [...document.querySelectorAll('[data-reveal]')].filter((el) => el.style.opacity === '0' || [...el.children].some((c) => c.style.opacity === '0') || el.style.clipPath || el.style.transform).length,
    totalReveal: document.querySelectorAll('[data-reveal]').length,
    visibleInFoldHidden: [...document.querySelectorAll('[data-reveal], [data-reveal] > *')].filter((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && getComputedStyle(el).opacity === '0' }).length,
    count0: [...document.querySelectorAll('[data-count]')].map((e) => e.textContent),
    progress: getComputedStyle(document.querySelector('.scroll-progress')).transform,
    glide: document.querySelector('.service-list').classList.contains('service-list--glide'),
  }))
  console.log('at load', hidden)
  await page.screenshot({ path: `${out}/load.png` })
  // scroll to trust, capture mid-reveal and settled
  await page.evaluate(() => document.querySelector('#trust').scrollIntoView({ behavior: 'instant' }))
  await sleep(350)
  await page.screenshot({ path: `${out}/trust-mid.png` })
  await sleep(1800)
  await page.screenshot({ path: `${out}/trust-done.png` })
  console.log('counts after', await page.evaluate(() => [...document.querySelectorAll('[data-count]')].map((e) => e.textContent + '|' + e.style.minWidth)))
  // services glide
  await page.evaluate(() => document.querySelector('#services').scrollIntoView({ behavior: 'instant' }))
  await sleep(1200)
  const bar = () => page.evaluate(() => { const b = document.querySelector('.service-list__indicator').getBoundingClientRect(); const t = document.querySelector('.service-tab[data-state=active]').getBoundingClientRect(); return { bar: [Math.round(b.left), Math.round(b.top), Math.round(b.width)], tab: [Math.round(t.left), Math.round(t.bottom - 1), Math.round(t.width)] } })
  console.log('indicator initial', await bar())
  await page.locator('.service-tab').nth(3).click()
  await sleep(120)
  console.log('indicator mid-glide', await bar())
  await sleep(700)
  console.log('indicator settled', await bar())
  await page.screenshot({ path: `${out}/services.png` })
  // whole page scroll for CLS
  await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 300) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) } })
  await sleep(1500)
  console.log('progress at end', await page.evaluate(() => getComputedStyle(document.querySelector('.scroll-progress')).transform))
  console.log('CLS', await page.evaluate(() => window.__cls.toFixed(4)))
  console.log('leftover inline', await page.evaluate(() => [...document.querySelectorAll('[data-reveal], [data-reveal] > *')].filter((el) => el.style.opacity || el.style.clipPath || (el.style.transform && !el.classList.contains('service-list__indicator'))).map((e) => e.className).slice(0, 8)))
  // pricing select feedback
  await page.evaluate(() => document.querySelector('#pricing').scrollIntoView({ behavior: 'instant' }))
  await sleep(1200)
  await page.selectOption('#pricing-city', 'pune')
  await sleep(150)
  await page.screenshot({ path: `${out}/pricing-mid.png` })
  await sleep(800)
  await page.screenshot({ path: `${out}/pricing.png` })
  console.log('errors', errors)
  await page.close()
}
// 2. Reduced motion
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  await page.goto(url); await sleep(1500)
  console.log('reduced: hidden inline', await page.evaluate(() => [...document.querySelectorAll('[data-reveal], [data-reveal] > *, [data-count]')].filter((el) => el.style.opacity || el.style.clipPath || el.style.transform).length), 'count', await page.evaluate(() => document.querySelector('[data-count]').textContent))
  await page.close()
}
// 3. No JavaScript
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })
  const page = await ctx.newPage(); await page.goto(url)
  console.log('no-js: invisible revealed', await page.evaluate(() => [...document.querySelectorAll('[data-reveal], [data-reveal] > *')].filter((el) => getComputedStyle(el).opacity === '0').length), 'progress', await page.evaluate(() => getComputedStyle(document.querySelector('.scroll-progress')).transform))
  await ctx.close()
}
// 4. Mobile
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await page.goto(url); await sleep(1200)
  await page.evaluate(() => document.querySelector('#services').scrollIntoView({ behavior: 'instant' }))
  await sleep(1200)
  await page.locator('.service-tab').nth(3).tap()
  await sleep(800)
  console.log('mobile indicator', await page.evaluate(() => { const b = document.querySelector('.service-list__indicator').getBoundingClientRect(); const t = document.querySelector('.service-tab[data-state=active]').getBoundingClientRect(); return { bar: [Math.round(b.left), Math.round(b.top), Math.round(b.width)], tab: [Math.round(t.left), Math.round(t.bottom - 1), Math.round(t.width)] } }))
  await page.screenshot({ path: `${out}/mobile-services.png` })
  await page.close()
}
await browser.close()
