'use strict';
const BasePage = require('../base/BasePage');
const logger   = require('../utils/Logger');

/**
 * Page Object — Airtel Postpaid Bill Pay Page
 * URL: https://www.airtel.in/postpaid-bill-pay
 *
 * CSS selectors are based on the Airtel website's real DOM structure.
 * Run `npx playwright codegen https://www.airtel.in/postpaid-bill-pay`
 * to inspect and update selectors when the page is redesigned.
 */
const SEL = {
  // ── Page identity ─────────────────────────────────────────────────────────
  pageHeading:    'h1, [class*="heading"], [class*="title"]',
  breadcrumb:     '[class*="breadcrumb"], nav[aria-label*="breadcrumb"]',

  // ── Bill Pay Form ─────────────────────────────────────────────────────────
  mobileInput:    [
    'input[type="tel"]',
    'input[name*="mobile"]',
    'input[name*="number"]',
    'input[placeholder*="obile"]',
    'input[id*="mobile"]',
    'input[autocomplete="tel"]',
  ].join(', '),

  proceedBtn:     [
    'button[type="submit"]',
    'button[class*="proceed"]',
    'button[class*="Proceed"]',
    'button[class*="pay"]',
    'button[class*="Pay"]',
    '[class*="proceedBtn"]',
    'input[type="submit"]',
  ].join(', '),

  payNowBtn:      [
    'button[class*="payNow"]',
    'button[class*="pay-now"]',
    'a[class*="pay-now"]',
  ].join(', '),

  // ── Validation / Error messages ───────────────────────────────────────────
  errorMsg:       [
    '[class*="error"]',
    '[class*="Error"]',
    '[class*="invalid"]',
    '[aria-live="polite"]',
    '[role="alert"]',
    '.field-error',
    '.form-error',
  ].join(', '),

  // ── Tabs / Payment options ────────────────────────────────────────────────
  tabs:           '[role="tab"], [class*="tab"]',
  activeTab:      '[role="tab"][aria-selected="true"], [class*="activeTab"]',

  // ── Offers / Banners ──────────────────────────────────────────────────────
  offerSection:   '[class*="offer"], [class*="Offer"], [class*="plan"]',
  offerCards:     '[class*="offerCard"], [class*="planCard"], [class*="card"]',

  // ── FAQ / Help ────────────────────────────────────────────────────────────
  faqSection:     '[class*="faq"], [class*="FAQ"], [class*="help"], #faq',
  faqItems:       '[class*="faqItem"], [class*="accordion"], [class*="Accordion"]',
  faqToggle:      '[class*="faqItem"] button, [class*="accordion"] button',

  // ── Footer ────────────────────────────────────────────────────────────────
  footer:         'footer',
  footerLinks:    'footer a',
  socialLinks:    'footer a[href*="facebook"], footer a[href*="twitter"], footer a[href*="instagram"], footer a[href*="linkedin"], footer a[href*="youtube"], [class*="social"] a',

  // ── Header ────────────────────────────────────────────────────────────────
  header:         'header',
  logo:           'header img[alt*="Airtel"], header img[alt*="airtel"], .airtel-logo, header a img',
  navLinks:       'nav a, header nav a',
};

class PostpaidBillPage extends BasePage {
  constructor(page) {
    super(page);
    this.url = 'https://www.airtel.in/postpaid-bill-pay';
  }

  async open() {
    logger.info('Opening Postpaid Bill Pay page');
    await this.navigate(this.url);
    await this.waitForPageLoad();
    return this;
  }

  // ── Form interactions ─────────────────────────────────────────────────────

  async getMobileInput() {
    return this.page.locator(SEL.mobileInput).first();
  }

  async isMobileInputVisible() {
    return this.isVisible(SEL.mobileInput, 10_000);
  }

  async enterMobileNumber(number) {
    logger.info(`Entering mobile number: ${number}`);
    const input = this.page.locator(SEL.mobileInput).first();
    await input.waitFor({ state: 'visible', timeout: 15_000 });
    await input.click({ clickCount: 3 }); // select all
    await input.fill('');
    await input.fill(number);
  }

  async clearMobileInput() {
    const input = this.page.locator(SEL.mobileInput).first();
    await input.click({ clickCount: 3 });
    await input.fill('');
  }

  async clickProceed() {
    logger.info('Clicking Proceed button');
    const btn = this.page.locator(SEL.proceedBtn).first();
    await btn.waitFor({ state: 'visible', timeout: 10_000 });
    await btn.click();
  }

  async isProceedButtonVisible() {
    return this.isVisible(SEL.proceedBtn, 10_000);
  }

  async isProceedButtonEnabled() {
    const btn = this.page.locator(SEL.proceedBtn).first();
    await btn.waitFor({ state: 'attached', timeout: 10_000 }).catch(() => {});
    return btn.isEnabled().catch(() => false);
  }

  // ── Validation ────────────────────────────────────────────────────────────

  async getErrorMessage() {
    try {
      await this.page.waitForSelector(SEL.errorMsg, { state: 'visible', timeout: 5_000 });
      return this.page.locator(SEL.errorMsg).first().textContent();
    } catch {
      return null;
    }
  }

  async isErrorMessageVisible() {
    return this.isVisible(SEL.errorMsg, 5_000);
  }

  async getMobileInputMaxLength() {
    return this.getAttribute(SEL.mobileInput, 'maxlength');
  }

  async getMobileInputType() {
    return this.getAttribute(SEL.mobileInput, 'type');
  }

  async getMobileInputPlaceholder() {
    return this.getAttribute(SEL.mobileInput, 'placeholder');
  }

  // ── Page structure ────────────────────────────────────────────────────────

  async getPageHeading() {
    try {
      await this.waitForSelector(SEL.pageHeading, 'visible', 10_000);
      return this.page.locator(SEL.pageHeading).first().textContent();
    } catch {
      return null;
    }
  }

  async isLogoVisible() {
    return this.isVisible(SEL.logo, 10_000);
  }

  async isHeaderVisible() {
    return this.isVisible(SEL.header, 10_000);
  }

  async isFooterVisible() {
    await this.scrollToBottom();
    return this.isVisible(SEL.footer, 5_000);
  }

  async isFaqSectionVisible() {
    await this.scrollToBottom();
    return this.isVisible(SEL.faqSection, 5_000);
  }

  async getFaqCount() {
    try {
      await this.waitForSelector(SEL.faqItems, 'attached', 5_000);
      return this.page.locator(SEL.faqItems).count();
    } catch {
      return 0;
    }
  }

  async clickFirstFaq() {
    const toggles = this.page.locator(SEL.faqToggle);
    const count = await toggles.count();
    if (count > 0) await toggles.first().click();
    return count;
  }

  async getFooterLinks() {
    return this.page.locator(SEL.footerLinks).all();
  }

  async getSocialLinks() {
    return this.page.locator(SEL.socialLinks).all();
  }

  async getNavLinks() {
    return this.page.locator(SEL.navLinks).all();
  }

  async getOfferCards() {
    try {
      await this.waitForSelector(SEL.offerCards, 'attached', 5_000);
      return this.page.locator(SEL.offerCards).all();
    } catch {
      return [];
    }
  }

  // ── SEO / Meta ────────────────────────────────────────────────────────────

  async getMetaDescription() {
    return this.getMetaContent('description');
  }

  async getMetaKeywords() {
    return this.getMetaContent('keywords');
  }

  async getOgTitle() {
    return this.getMetaContent('og:title');
  }

  async getOgUrl() {
    return this.getMetaContent('og:url');
  }

  async getCanonicalUrl() {
    return this.page.evaluate(() => {
      const el = document.querySelector('link[rel="canonical"]');
      return el ? el.getAttribute('href') : null;
    });
  }

  async getRobotsMetaContent() {
    return this.getMetaContent('robots');
  }

  // ── Performance ───────────────────────────────────────────────────────────

  async getLoadMetrics() {
    return this.getPerformanceTiming();
  }

  // ── Keyboard navigation ───────────────────────────────────────────────────

  async tabToMobileInput() {
    await this.page.keyboard.press('Tab');
    const focused = await this.page.evaluate(() => document.activeElement?.tagName);
    return focused;
  }

  async pressEnterOnInput() {
    const input = this.page.locator(SEL.mobileInput).first();
    await input.press('Enter');
  }
}

module.exports = { PostpaidBillPage, SEL };
