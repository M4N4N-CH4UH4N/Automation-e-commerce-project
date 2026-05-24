'use strict';
const logger = require('../utils/Logger');

/**
 * AirtelApiClient – Playwright APIRequestContext wrapper.
 * All API calls go through this client for consistent logging and error handling.
 *
 * @param {import('@playwright/test').APIRequestContext} request
 */
class AirtelApiClient {
  constructor(request) {
    this.request = request;
    this.baseUrl  = 'https://www.airtel.in';
  }

  // ── HTTP helpers ──────────────────────────────────────────────────────────

  async get(path, options = {}) {
    const url = `${this.baseUrl}${path}`;
    logger.info(`GET ${url}`);
    const response = await this.request.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; AirtelAutomation/1.0)',
        'Accept':     'text/html,application/xhtml+xml,application/json',
        ...options.headers,
      },
      ...options,
    });
    logger.info(`  -> ${response.status()} ${response.statusText()}`);
    return response;
  }

  async post(path, body, options = {}) {
    const url = `${this.baseUrl}${path}`;
    logger.info(`POST ${url}`);
    const response = await this.request.post(url, {
      data: body,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    logger.info(`  -> ${response.status()} ${response.statusText()}`);
    return response;
  }

  // ── Page-level requests ────────────────────────────────────────────────────

  /**
   * Fetch the Postpaid Bill Pay page and return the response.
   */
  async fetchPostpaidBillPayPage() {
    return this.get('/postpaid-bill-pay');
  }

  /**
   * Fetch the home page.
   */
  async fetchHomePage() {
    return this.get('/');
  }

  /**
   * Measure response time for a given path.
   * @returns {{ response, durationMs }}
   */
  async measureResponseTime(path) {
    const start    = Date.now();
    const response = await this.get(path);
    const durationMs = Date.now() - start;
    logger.info(`  Response time for ${path}: ${durationMs}ms`);
    return { response, durationMs };
  }

  /**
   * Parse HTML body and return as string.
   */
  async getBodyText(response) {
    return response.text();
  }

  /**
   * Return response headers as a plain object.
   */
  getHeaders(response) {
    return response.headers();
  }

  /**
   * Returns true if content-type header includes the given value.
   */
  hasContentType(response, type) {
    const ct = response.headers()['content-type'] || '';
    return ct.toLowerCase().includes(type.toLowerCase());
  }
}

module.exports = AirtelApiClient;
