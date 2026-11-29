import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const widths = [1920, 1440, 1280, 1024, 980, 820, 768, 640, 390, 360]
const outputDir = 'docs/screenshots/current'

await mkdir(outputDir, { recursive: true })

const browser = await chromium.launch({ headless: true })

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  await page.screenshot({
    path: `${outputDir}/${width}.png`,
    fullPage: true,
  })
  console.log(`${width}px: ${height}px`)
  await page.close()
}

await browser.close()
