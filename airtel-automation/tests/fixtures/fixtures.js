'use strict';
const { test: base, expect } = require('@playwright/test');
const { AirtelHomePage }     = require('../../src/pages/AirtelHomePage');
const { PostpaidBillPage }   = require('../../src/pages/PostpaidBillPage');
const AirtelApiClient        = require('../../src/api/AirtelApiClient');
const DataHelper             = require('../../src/utils/DataHelper');
const AllureHelper           = require('../../src/utils/AllureHelper');
const logger                 = require('../../src/utils/Logger');

/**
 * Extended Playwright fixtures for the Airtel framework.
 *
 * Usage in tests:
 *   const { test, expect } = require('../fixtures/fixtures');
 *   test('my test', async ({ postpaidBillPage }) => { ... });
 */
const test = base.extend({
  // ── Page Object fixtures ──────────────────────────────────────────────────

  homePage: async ({ page }, use) => {
    const homePage = new AirtelHomePage(page);
    await use(homePage);
  },

  postpaidBillPage: async ({ page }, use) => {
    const postpaidBillPage = new PostpaidBillPage(page);
    await use(postpaidBillPage);
  },

  // ── API Client fixture ────────────────────────────────────────────────────

  airtelApi: async ({ request }, use) => {
    const client = new AirtelApiClient(request);
    await use(client);
  },

  // ── Test Data fixture ─────────────────────────────────────────────────────

  testData: async ({}, use) => {
    await use(DataHelper);
  },

  // ── Allure Helper fixture ─────────────────────────────────────────────────

  allure: async ({}, use) => {
    await use(AllureHelper);
  },

  // ── Auto-attach screenshot on failure ────────────────────────────────────

  autoScreenshot: [async ({ page }, use, testInfo) => {
    await use();
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshot = await page.screenshot({ fullPage: true });
      await testInfo.attach('failure-screenshot', {
        body:      screenshot,
        contentType: 'image/png',
      });
      logger.error(`Test FAILED: ${testInfo.title} — screenshot attached`);
    }
  }, { auto: true }],
});

module.exports = { test, expect };
