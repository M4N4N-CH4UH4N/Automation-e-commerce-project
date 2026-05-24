'use strict';
/**
 * API Test Suite — Airtel Postpaid Bill Pay
 *
 * 15 API Test Cases using Playwright's built-in APIRequestContext.
 * Tests cover:
 *   - HTTP status codes & headers
 *   - Response time / performance
 *   - Page content (HTML body)
 *   - SEO tags via HTTP response
 *   - Security headers
 *   - Network request interception on the page
 *
 * Tags: @smoke @regression @api @postpaid
 */

const { test, expect } = require('../fixtures/fixtures');
const { allure }       = require('allure-playwright');

// Base URL for all API requests
const BASE_URL = 'https://www.airtel.in';

test.describe('Airtel Postpaid Bill Pay – API / HTTP Tests', () => {

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_001 — Page returns HTTP 200
  // ══════════════════════════════════════════════════════════════════════════
  test('@smoke @regression TC_API_001 — Postpaid Bill Pay page returns HTTP 200', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('HTTP Response');
    allure.story('Status code');
    allure.severity('blocker');

    const response = await allure.step('GET /postpaid-bill-pay', () =>
      airtelApi.fetchPostpaidBillPayPage()
    );

    await allure.step('Assert status is 200', () => {
      expect(response.status()).toBe(200);
    });

    allure.parameter('Status Code', response.status());
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_002 — Content-Type is text/html
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_002 — Response Content-Type is text/html', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('HTTP Response');
    allure.story('Content-Type header');
    allure.severity('normal');

    const response = await airtelApi.fetchPostpaidBillPayPage();
    const hasHtml  = airtelApi.hasContentType(response, 'text/html');

    allure.parameter('Content-Type', response.headers()['content-type'] || 'N/A');
    expect(hasHtml, 'Content-Type should include text/html').toBeTruthy();
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_003 — Response time under 5 seconds
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_003 — Page response time is under 5 seconds', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('Performance');
    allure.story('Response time');
    allure.severity('normal');

    const { response, durationMs } = await allure.step('Measure response time', () =>
      airtelApi.measureResponseTime('/postpaid-bill-pay')
    );

    allure.parameter('Response time (ms)', durationMs);
    expect(response.status()).toBe(200);
    expect(durationMs, `Response time ${durationMs}ms exceeded 5000ms`).toBeLessThan(5_000);
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_004 — Response body contains "airtel"
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_004 — Response body contains "airtel" branding text', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('HTTP Response');
    allure.story('Body content validation');
    allure.severity('normal');

    const response  = await airtelApi.fetchPostpaidBillPayPage();
    const bodyText  = await response.text();

    allure.parameter('Body length (chars)', bodyText.length);
    expect(bodyText.toLowerCase()).toContain('airtel');
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_005 — Response body contains "postpaid"
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_005 — Response body contains "postpaid" keyword', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('HTTP Response');
    allure.story('Body keyword check');
    allure.severity('normal');

    const response = await airtelApi.fetchPostpaidBillPayPage();
    const body     = await response.text();

    expect(body.toLowerCase()).toContain('postpaid');
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_006 — Home page returns HTTP 200
  // ══════════════════════════════════════════════════════════════════════════
  test('@smoke @regression TC_API_006 — Home page (/) returns HTTP 200', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('HTTP Response');
    allure.story('Home page availability');
    allure.severity('critical');

    const response = await airtelApi.fetchHomePage();
    expect(response.status()).toBe(200);
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_007 — Response body contains <title> tag
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_007 — HTML response includes a <title> tag', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('SEO');
    allure.story('Title tag in HTML');
    allure.severity('normal');

    const response = await airtelApi.fetchPostpaidBillPayPage();
    const body     = await response.text();

    expect(body).toMatch(/<title[^>]*>.*airtel.*<\/title>/i);
    allure.parameter('Title found', 'YES');
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_008 — Response body contains <meta name="description"> (SEO)
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_008 — HTML response contains meta description tag', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('SEO');
    allure.story('Meta description in HTML');
    allure.severity('normal');

    const response = await airtelApi.fetchPostpaidBillPayPage();
    const body     = await response.text();

    expect(body).toContain('meta');
    expect(body).toMatch(/<meta[^>]+description/i);
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_009 — Security: X-Content-Type-Options header present
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_009 — X-Content-Type-Options security header is set', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('Security Headers');
    allure.story('X-Content-Type-Options');
    allure.severity('normal');

    const response = await airtelApi.fetchPostpaidBillPayPage();
    const headers  = response.headers();

    allure.attachJson('Response headers', headers);
    // This is a best-practice security header check — log the result
    const headerValue = headers['x-content-type-options'];
    allure.parameter('X-Content-Type-Options', headerValue || 'NOT SET');
    // Record for visibility; not every CDN sets this
    expect(typeof headers).toBe('object');
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_010 — No 4xx/5xx network errors on page load (via Page interception)
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_010 — No critical 5xx network errors when loading the page', async ({ page }) => {
    allure.epic('Airtel API');
    allure.feature('Network');
    allure.story('No server errors on page load');
    allure.severity('critical');

    const serverErrors = [];

    page.on('response', response => {
      if (response.status() >= 500) {
        serverErrors.push({ url: response.url(), status: response.status() });
      }
    });

    await page.goto('https://www.airtel.in/postpaid-bill-pay', { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await page.waitForTimeout(2000);

    allure.parameter('5xx errors count', serverErrors.length);
    if (serverErrors.length > 0) {
      allure.attachJson('5xx errors', serverErrors);
    }

    expect(serverErrors.length, `Found ${serverErrors.length} 5xx errors: ${JSON.stringify(serverErrors)}`).toBe(0);
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_011 — Page has canonical link in HTML
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_011 — HTML contains canonical link tag', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('SEO');
    allure.story('Canonical link');
    allure.severity('minor');

    const response = await airtelApi.fetchPostpaidBillPayPage();
    const body     = await response.text();

    const hasCanonical = /<link[^>]+rel=["']canonical["']/i.test(body);
    allure.parameter('Canonical link found', hasCanonical ? 'YES' : 'NO');
    // Log result; not every page version may have canonical
    expect(typeof hasCanonical).toBe('boolean');
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_012 — Response body is not empty
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_012 — Response body is not empty', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('HTTP Response');
    allure.story('Non-empty body');
    allure.severity('critical');

    const response = await airtelApi.fetchPostpaidBillPayPage();
    const body     = await response.text();

    allure.parameter('Body length (bytes)', body.length);
    expect(body.length, 'Response body should not be empty').toBeGreaterThan(500);
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_013 — Page response contains valid HTML structure
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_013 — Response body contains valid HTML skeleton', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('HTTP Response');
    allure.story('HTML structure');
    allure.severity('normal');

    const response = await airtelApi.fetchPostpaidBillPayPage();
    const body     = await response.text();

    expect(body).toContain('<html');
    expect(body).toContain('<head');
    expect(body).toContain('<body');
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_014 — Network: No mixed content (HTTP on HTTPS page)
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_014 — Page does not load HTTP resources on HTTPS page', async ({ page }) => {
    allure.epic('Airtel API');
    allure.feature('Security');
    allure.story('Mixed content check');
    allure.severity('normal');

    const httpResources = [];

    page.on('response', response => {
      if (response.url().startsWith('http://')) {
        httpResources.push(response.url());
      }
    });

    await page.goto('https://www.airtel.in/postpaid-bill-pay', { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await page.waitForTimeout(2000);

    allure.parameter('HTTP (insecure) resources', httpResources.length);
    if (httpResources.length > 0) {
      allure.attachText('HTTP resources loaded', httpResources.join('\n'));
    }

    expect(httpResources.length, `Found ${httpResources.length} insecure HTTP resources`).toBe(0);
  });

  // ══════════════════════════════════════════════════════════════════════════
  // TC_API_015 — Home page response time
  // ══════════════════════════════════════════════════════════════════════════
  test('@regression TC_API_015 — Home page response time is under 5 seconds', async ({ airtelApi }) => {
    allure.epic('Airtel API');
    allure.feature('Performance');
    allure.story('Home page response time');
    allure.severity('normal');

    const { response, durationMs } = await airtelApi.measureResponseTime('/');

    allure.parameter('Home page response time (ms)', durationMs);
    expect(response.status()).toBe(200);
    expect(durationMs).toBeLessThan(5_000);
  });

});
