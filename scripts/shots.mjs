// Captures the first screen and the full page at every target viewport.
// Run against the production preview: npm run build && npm run preview, then npm run shots.
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const viewports = [
  [1920, 1080],
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [430, 932],
  [390, 844],
  [375, 812],
]
const baseUrl = process.env.SHOTS_URL ?? 'http://127.0.0.1:4173'
const outputDir = 'docs/screenshots/redesign'

await mkdir(outputDir, { recursive: true })
const browser = await chromium.launch({ headless: true })

// Captures wait for the hero entrance and the scroll reveals to finish. Scroll-linked animations
// (on a ScrollTimeline) never finish; they rest wherever the page is scrolled to.
async function settle(page) {
  await page.waitForTimeout(150)
  await page.waitForFunction(() =>
    document.getAnimations().every((animation) => animation.timeline !== document.timeline || animation.playState !== 'running'),
  )
}

for (const [width, height] of viewports) {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await settle(page)
  await page.screenshot({ path: `${outputDir}/${width}x${height}-fold.png` })

  // Walk the page so lazy photographs load before the full-page capture.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((resolve) => setTimeout(resolve, 50))
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await page.waitForLoadState('networkidle')
  await settle(page)

  const metrics = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }))
  await page.screenshot({ path: `${outputDir}/${width}x${height}-full.png`, fullPage: true })
  console.log(`${width}x${height}: ${metrics.height}px tall, horizontal overflow ${metrics.overflow}px`)
  await page.close()
}

await browser.close()
