// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const path = require('path');

require('dotenv').config({ path: path.resolve(__dirname, 'config/env/production.env') });

/**
 * Airtel Automation – NIGHTLY Run Configuration
 * - Runs ALL projects (chromium, firefox, webkit, mobile)
 * - Higher retry count for flaky-test tolerance
 * - Full video + trace capture
 * - Generates full Allure + JUnit reports for Jenkins ingestion
 */
module.exports = defineConfig({
  testDir: './tests',
  testMatch: ['**/*.spec.js'],

  // ── Nightly tolerances ────────────────────────────────────────────────────
  timeout:         90_000,    // 90s – pages can be slower at night
  expect:          { timeout: 20_000 },
  globalTimeout:   90 * 60_000,  // 90 min hard cap
  fullyParallel:   true,
  workers:         3,
  retries:         3,           // more retries for nightly stability
  forbidOnly:      true,

  // ── Nightly reporter stack ────────────────────────────────────────────────
  reporter: [
    ['list', { printSteps: true }],
    ['allure-playwright', {
      detail:       true,
      outputFolder: 'allure-results',
      suiteTitle:   true,
      environmentInfo: {
        App:         'Airtel Postpaid Bill Pay',
        RunType:     'NIGHTLY',
        URL:         process.env.BASE_URL || 'https://www.airtel.in/postpaid-bill-pay',
        Environment: 'PRODUCTION',
        Node:        process.version,
        Schedule:    new Date().toISOString(),
      },
    }],
    ['html',  { outputFolder: 'playwright-report', open: 'never' }],
    ['json',  { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit-results.xml' }],
  ],

  use: {
    baseURL:           process.env.BASE_URL || 'https://www.airtel.in',
    headless:          true,
    viewport:          { width: 1440, height: 900 },
    screenshot:        'on',           // always capture for nightly
    video:             'on',           // always record
    trace:             'on',           // always trace
    actionTimeout:     20_000,
    navigationTimeout: 45_000,
    ignoreHTTPSErrors: true,
    locale:            'en-IN',
    timezoneId:        'Asia/Kolkata',
    extraHTTPHeaders: {
      'Accept-Language': 'en-IN,en;q=0.9',
    },
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--disable-blink-features=AutomationControlled', '--no-sandbox', '--disable-dev-shm-usage'],
        },
      },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'] },
    },
    {
      name: 'api',
      testMatch: '**/api/**/*.spec.js',
      use: { baseURL: process.env.BASE_URL || 'https://www.airtel.in' },
    },
  ],

  outputDir: 'test-results/artifacts',
});
