'use strict';
const logger = require('../utils/Logger');

/**
 * BasePage – parent class for every Page Object.
 *
 * Provides:
 *  - Fluent navigation helpers
 *  - Safe click / fill / select wrappers with built-in waits
 *  - Screenshot capture
 *  - Network request interception
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  // ── Navigation ────────────────────────────────────────────────────────────

  async navigate(url) {
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {
      logger.warn('networkidle not reached — proceeding anyway');
    });
  }

  async reload() {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
  }

  // ── Element interactions ───────────────────────────────────────────────────

  /**
   * Click an element located by selector.
   * Waits for it to be visible first.
   */
  async click(selector, options = {}) {
    logger.info(`Click: ${selector}`);
    await this.page.waitForSelector(selector, { state: 'visible', timeout: 15_000 });
    await this.page.click(selector, options);
  }

  /**
   * Fill an input; clears existing value first.
   */
  async fill(selector, value) {
    logger.info(`Fill: ${selector} = "${value}"`);
    await this.page.waitForSelector(selector, { state: 'visible', timeout: 15_000 });
    await this.page.fill(selector, '');
    await this.page.fill(selector, value);
  }

  /**
   * Type character by character (useful for OTP / masked fields).
   */
  async type(selector, value, delay = 50) {
    logger.info(`Type: ${selector} = "${value}"`);
    await this.page.waitForSelector(selector, { state: 'visible', timeout: 15_000 });
    await this.page.click(selector);
    await this.page.keyboard.type(value, { delay });
  }

  /**
   * Select a <select> option by visible text.
   */
  async selectByText(selector, text) {
    logger.info(`Select: ${selector} -> ${text}`);
    await this.page.selectOption(selector, { label: text });
  }

  /**
   * Hover over an element.
   */
  async hover(selector) {
    await this.page.hover(selector);
  }

  // ── Getters ───────────────────────────────────────────────────────────────

  async getText(selector) {
    await this.page.waitForSelector(selector, { state: 'visible', timeout: 15_000 });
    return this.page.textContent(selector);
  }

  async getAttribute(selector, attr) {
    return this.page.getAttribute(selector, attr);
  }

  async getInputValue(selector) {
    await this.page.waitForSelector(selector, { state: 'visible', timeout: 15_000 });
    return this.page.inputValue(selector);
  }

  async isVisible(selector, timeout = 5_000) {
    try {
      await this.page.waitForSelector(selector, { state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }

  async isEnabled(selector) {
    const el = this.page.locator(selector);
    return el.isEnabled();
  }

  async getTitle() {
    return this.page.title();
  }

  async getURL() {
    return this.page.url();
  }

  // ── Scroll ────────────────────────────────────────────────────────────────

  async scrollToElement(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  // ── Wait helpers ──────────────────────────────────────────────────────────

  async waitForSelector(selector, state = 'visible', timeout = 15_000) {
    return this.page.waitForSelector(selector, { state, timeout });
  }

  async waitForURL(urlPattern, timeout = 30_000) {
    return this.page.waitForURL(urlPattern, { timeout });
  }

  async waitMs(ms) {
    await this.page.waitForTimeout(ms);
  }

  // ── Network ───────────────────────────────────────────────────────────────

  async interceptRequests(urlPattern, handler) {
    await this.page.route(urlPattern, handler);
  }

  async waitForResponse(urlPattern, timeout = 30_000) {
    return this.page.waitForResponse(urlPattern, { timeout });
  }

  // ── Screenshot ────────────────────────────────────────────────────────────

  async screenshot(name) {
    return this.page.screenshot({ path: `test-results/artifacts/${name}.png`, fullPage: true });
  }

  // ── Evaluation ────────────────────────────────────────────────────────────

  async evaluate(fn, ...args) {
    return this.page.evaluate(fn, ...args);
  }

  async getMetaContent(name) {
    return this.page.evaluate((n) => {
      const el = document.querySelector(`meta[name="${n}"], meta[property="${n}"]`);
      return el ? el.getAttribute('content') : null;
    }, name);
  }

  async getPerformanceTiming() {
    return this.page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      return {
        domContentLoaded: Math.round(nav.domContentLoadedEventEnd),
        load:             Math.round(nav.loadEventEnd),
        firstPaint:       Math.round(performance.getEntriesByName('first-paint')[0]?.startTime || 0),
      };
    });
  }

  // ── Viewport ──────────────────────────────────────────────────────────────

  async setMobileViewport() {
    await this.page.setViewportSize({ width: 375, height: 812 });
  }

  async setDesktopViewport() {
    await this.page.setViewportSize({ width: 1440, height: 900 });
  }

  async setTabletViewport() {
    await this.page.setViewportSize({ width: 768, height: 1024 });
  }
}

module.exports = BasePage;
