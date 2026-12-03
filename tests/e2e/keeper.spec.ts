import { expect, test, type Page } from '@playwright/test'

const PLACE = 'sous le tapis du salon.'

/** Goes through the cat's introduction, up to the riddle and its answer field. */
async function reachRiddle(page: Page) {
  await page.goto('/')
  const next = page.getByRole('button', { name: 'Continuer' })
  for (let step = 0; step < 4; step += 1) await next.click()
  await expect(page.getByLabel('Murmure le mot de passe à Dame Oki')).toBeVisible()
}

test('the page is prerendered with the title and the first line', async ({ request }) => {
  const html = await (await request.get('/')).text()
  expect(html).toContain('La Gardienne des Secrets')
  expect(html).toContain('Je t’attendais.')
})

test('the hiding place is not in the page before the right answer', async ({ page, request }) => {
  const html = await (await request.get('/')).text()
  expect(html).not.toContain(PLACE)
  await reachRiddle(page)
  await expect(page.locator('body')).not.toContainText(PLACE)
})

test('a wrong answer is refused, then the right one reveals the place', async ({ page }) => {
  await reachRiddle(page)
  const field = page.getByLabel('Murmure le mot de passe à Dame Oki')

  await field.fill('lumos')
  await page.getByRole('button', { name: 'Prononcer' }).click()
  await expect(page.locator('.bubble')).toContainText('Même une souris aurait trouvé.')
  await expect(page.getByTestId('place')).toHaveCount(0)

  await page.getByLabel('Murmure le mot de passe à Dame Oki').fill('  Alohomora ! ')
  await page.getByLabel('Murmure le mot de passe à Dame Oki').press('Enter')
  await expect(page.getByTestId('place')).toHaveText(PLACE, { timeout: 10_000 })
})

test('robots.txt keeps search engines out', async ({ request }) => {
  const body = await (await request.get('/robots.txt')).text()
  expect(body).toContain('Disallow: /')
})
