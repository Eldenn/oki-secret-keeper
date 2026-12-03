// End-to-end tests of the production build.
// The web server builds the site, then serves .output with the Nitro node server on a free port.
// Set E2E_SKIP_BUILD=1 to reuse an existing .output (CI builds once in the same job).
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { defineConfig, devices } from '@playwright/test'

// The config is evaluated in the runner and again in every worker: the runner picks the port and
// the workers inherit it through the environment.
if (!process.env.E2E_PORT) {
  const script = fileURLToPath(new URL('./tests/e2e/support/free-port.mjs', import.meta.url))
  process.env.E2E_PORT = execFileSync(process.execPath, [script]).toString().trim()
}
const port = Number(process.env.E2E_PORT)
const baseURL = `http://127.0.0.1:${port}`
const serve = 'node .output/server/index.mjs'

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  timeout: 60_000,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    locale: 'fr-FR',
    timezoneId: 'Europe/Paris',
  },
  projects: [
    // The site is opened on a phone first.
    { name: 'chromium', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: process.env.E2E_SKIP_BUILD ? serve : `pnpm build && ${serve}`,
    url: baseURL,
    // Fixed values, so the tests do not depend on src/content/secret.ts.
    env: {
      PORT: String(port),
      HOST: '127.0.0.1',
      KEEPER_PASSWORD: 'alohomora',
      KEEPER_PLACE: 'sous le tapis du salon.',
    },
    reuseExistingServer: false,
    timeout: 240_000,
    stdout: 'ignore',
    stderr: 'pipe',
  },
})
