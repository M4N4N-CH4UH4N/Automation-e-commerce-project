'use strict';
/**
 * UI Test Suite — Airtel Home Page (https://www.airtel.in)
 * 5 additional UI test cases focusing on navigation & home page content
 * Tags: @smoke @regression @ui @homepage
 */

const { test, expect } = require('../fixtures/fixtures');
const { allure }       = require('allure-playwright');

test.describe('Airtel Home Page – UI Tests', () => {

  // ══════════════════════════════════════════════════════════════════════════
  // TC_UI_HP_001 — Home page loads with Airtel branding
  // ══════════════════════════════════════════════════════════════════════════
  test('@smoke TC_UI_HP_001 — Home page title contains "Airtel"', async ({ homePage }) => {
    allure.epic('Airtel Home Page');
    allure.feature('Page Load');
    allure.severity('blocker');

    await homePage.open();
    const title = await homePage.getTitle();
    expect(title.toLowerCase()).toContain('airtel');
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_UI_HP_002 — Logo visible
  // ══════════════════════════════════════════════════════════════════════════
  test('@smoke TC_UI_HP_002 — Airtel logo is visible on Home page', async ({ homePage }) => {
    allure.epic('Airtel Home Page');
    allure.feature('Header');
    allure.severity('critical');

    await homePage.open();
    expect(await homePage.isLogoVisible()).toBeTruthy();
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_UI_HP_003 — Navigation contains Postpaid link
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_UI_HP_003 — Nav contains a link pointing to Postpaid section', async ({ homePage, page }) => {
    allure.epic('Airtel Home Page');
    allure.feature('Navigation');
    allure.severity('normal');

    await homePage.open();

    const postpaidLink = page.locator('a[href*="postpaid"]').first();
    await postpaidLink.waitFor({ state: 'attached', timeout: 10_000 }).catch(() => {});
    const count = await postpaidLink.count();
    expect(count, 'Page should have at least one Postpaid link').toBeGreaterThan(0);
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_UI_HP_004 — Footer visible on Home page
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_UI_HP_004 — Footer is visible on Home page', async ({ homePage }) => {
    allure.epic('Airtel Home Page');
    allure.feature('Footer');
    allure.severity('minor');

    await homePage.open();
    expect(await homePage.isFooterVisible()).toBeTruthy();
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_UI_HP_005 — Navigate to Postpaid Bill Pay from Home page
  // ══════════════════════════════════════════════════════════════════════════
  test('@smoke @regression TC_UI_HP_005 — Can navigate to Postpaid Bill Pay from Home page', async ({ homePage }) => {
    allure.epic('Airtel Home Page');
    allure.feature('Navigation');
    allure.story('Cross-page navigation');
    allure.severity('critical');

    await homePage.open();
    await homePage.navigateToPostpaidBillPay();

    const url = await homePage.getURL();
    expect(url).toContain('postpaid');
  });

});
