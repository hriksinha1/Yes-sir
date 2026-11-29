import { expect, test } from '@playwright/test'

test('homepage loads with one primary heading', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toHaveCount(1)
})
