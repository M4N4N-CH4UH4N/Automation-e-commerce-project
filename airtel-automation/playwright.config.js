// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const path = require('path');

// Load environment-specific config
require('dotenv').config({ path: path.resolve(__dirname, `config/env/${process.env.ENV || 'staging'}.env`) });

/**
 * Airtel Automation – Main Playwright Configuration
 * Supports: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
 * Reports:  Allure, HTML, JSON, JUnit
 */
module.exports = defineConfig({
  // ── Test discovery ────────────────────────────────────────────────────────
  testDir: './tests',
  testMatch: ['**/*.spec.js'],

  // ── Global timeouts ───────────────────────────────────────────────────────
  timeout:           60_000,   // 60s per test
  expect:            { timeout: 15_000 },
  globalTimeout:     30 * 60_000, // 30 min total suite cap

  // ── Execution ─────────────────────────────────────────────────────────────
  fullyParallel:     true,
  workers:           process.env.CI ? 2 : 4,
  retries:           process.env.CI ? 2 : 1,
  forbidOnly:        !!process.env.CI,

  // ── Reporter stack ────────────────────────────────────────────────────────
  reporter: [
    ['list'],
    ['allure-playwright', {
      detail:         true,
      outputFolder:   'allure-results',
      suiteTitle:     true,
      environmentInfo: {
        App:          'Airtel Postpaid Bill Pay',
        URL:          process.env.BASE_URL || 'https://www.airtel.in/postpaid-bill-pay',
        Environment:  process.env.ENV || 'staging',
        Node:         process.version,
        Browser:      'Multi-browser',
      },
    }],
    ['html',  { outputFolder: 'playwright-report', open: 'never' }],
    ['json',  { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit-results.xml' }],
  ],

  // ── Shared browser context settings ──────────────────────────────────────
  use: {
    baseURL:            process.env.BASE_URL || 'https://www.airtel.in',
    headless:           process.env.HEADLESS !== 'false',
    viewport:           { width: 1440, height: 900 },
    screenshot:         'only-on-failure',
    video:              'retain-on-failure',
    trace:              'retain-on-failure',
    actionTimeout:      15_000,
    navigationTimeout:  30_000,
    ignoreHTTPSErrors:  true,
    locale:             'en-IN',
    timezoneId:         'Asia/Kolkata',
    geolocation:        { latitude: 28.6139, longitude: 77.2090 }, // New Delhi
    extraHTTPHeaders: {
      'Accept-Language': 'en-IN,en;q=0.9',
    },
  },

  // ── Browser projects ──────────────────────────────────────────────────────
  projects: [
    // ─ Desktop browsers ─────────────────────────────────────────────────────
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: [
            '--disable-blink-features=AutomationControlled',
            '--disable-notifications',
            '--no-sandbox',
            '--disable-dev-shm-usage',
          ],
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

    // ─ Mobile browsers ──────────────────────────────────────────────────────
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 14 Pro'] },
    },

    // ─ API tests (no browser) ────────────────────────────────────────────────
    {
      name: 'api',
      testMatch: '**/api/**/*.spec.js',
      use: {
        baseURL: process.env.BASE_URL || 'https://www.airtel.in',
      },
    },
  ],

  // ── Global setup / teardown ───────────────────────────────────────────────
  // globalSetup:  './src/utils/globalSetup.js',
  // globalTeardown: './src/utils/globalTeardown.js',

  // ── Output directories ────────────────────────────────────────────────────
  outputDir: 'test-results/artifacts',
});
