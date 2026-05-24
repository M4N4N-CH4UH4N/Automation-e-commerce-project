'use strict';
const BasePage = require('../base/BasePage');
const logger   = require('../utils/Logger');

/**
 * Page Object — Airtel Home Page (https://www.airtel.in)
 *
 * CSS selectors are kept as an enum-like object at the top
 * so they can be updated in one place when the DOM changes.
 *
 * NOTE: Verify selectors against the live page using:
 *   npx playwright codegen https://www.airtel.in
 */
const SEL = {
  // ── Header / Nav ──────────────────────────────────────────────────────────
  header:           'header',
  logo:             'header img[alt*="Airtel"], header img[alt*="airtel"], .airtel-logo, header a img',
  navBar:           'nav, header nav, .navbar, [class*="navbar"]',
  navLinks:         'nav a, header nav a, .nav-links a, [class*="navItem"] a',
  hamburgerMenu:    '[class*="hamburger"], [class*="menuToggle"], button[aria-label*="menu"], button[aria-label*="Menu"]',
  mobileNavClose:   '[class*="closeIcon"], [aria-label*="close"], button[aria-label*="Close"]',

  // ── Hero / Banner ─────────────────────────────────────────────────────────
  heroBanner:       '.hero-section, [class*="hero"], [class*="banner"], [class*="Hero"]',
  heroHeading:      '.hero-section h1, [class*="hero"] h1, [class*="banner"] h1, h1',
  heroCta:          '.hero-section a, [class*="hero"] a[class*="cta"], [class*="hero"] button',

  // ── Quick Links / Menu ────────────────────────────────────────────────────
  postpaidLink:     'a[href*="postpaid"], a[href*="postpaid-bill"]',
  prepaidLink:      'a[href*="prepaid"]',
  broadbandLink:    'a[href*="broadband"]',
  paybillLink:      'a[href*="bill-pay"], a[href*="postpaid-bill-pay"]',

  // ── Footer ────────────────────────────────────────────────────────────────
  footer:           'footer',
  footerLinks:      'footer a',
  footerCopyright:  'footer [class*="copyright"], footer p',
};

class AirtelHomePage extends BasePage {
  constructor(page) {
    super(page);
    this.url = 'https://www.airtel.in';
  }

  async open() {
    logger.info('Opening Airtel Home Page');
    await this.navigate(this.url);
    await this.waitForPageLoad();
    return this;
  }

  // ── Header ────────────────────────────────────────────────────────────────

  async isLogoVisible() {
    return this.isVisible(SEL.logo, 10_000);
  }

  async isHeaderVisible() {
    return this.isVisible(SEL.header);
  }

  async getNavLinks() {
    await this.waitForSelector(SEL.navLinks, 'attached');
    return this.page.locator(SEL.navLinks).all();
  }

  async getNavLinkTexts() {
    const links = await this.getNavLinks();
    return Promise.all(links.map(l => l.textContent()));
  }

  async clickNavLink(text) {
    logger.info(`Clicking nav link: ${text}`);
    await this.page.locator(SEL.navLinks).filter({ hasText: text }).first().click();
  }

  async openHamburgerMenu() {
    if (await this.isVisible(SEL.hamburgerMenu, 3_000)) {
      await this.click(SEL.hamburgerMenu);
    }
  }

  // ── Hero ──────────────────────────────────────────────────────────────────

  async isHeroBannerVisible() {
    return this.isVisible(SEL.heroBanner, 10_000);
  }

  async getHeroHeadingText() {
    return this.getText(SEL.heroHeading).catch(() => '');
  }

  // ── Navigation shortcuts ──────────────────────────────────────────────────

  async navigateToPostpaidBillPay() {
    logger.info('Navigating to Postpaid Bill Pay from Home');
    await this.navigate('https://www.airtel.in/postpaid-bill-pay');
    await this.waitForPageLoad();
  }

  async clickPostpaidLink() {
    await this.click(SEL.postpaidLink);
    await this.waitForPageLoad();
  }

  // ── Footer ────────────────────────────────────────────────────────────────

  async isFooterVisible() {
    await this.scrollToBottom();
    return this.isVisible(SEL.footer, 5_000);
  }

  async getFooterLinks() {
    await this.scrollToBottom();
    return this.page.locator(SEL.footerLinks).all();
  }

  async getFooterLinkTexts() {
    const links = await this.getFooterLinks();
    return Promise.all(links.map(l => l.textContent()));
  }

  // ── SEO ───────────────────────────────────────────────────────────────────

  async getMetaDescription() {
    return this.getMetaContent('description');
  }

  async getOgTitle() {
    return this.getMetaContent('og:title');
  }

  async getCanonicalUrl() {
    return this.page.evaluate(() => {
      const el = document.querySelector('link[rel="canonical"]');
      return el ? el.getAttribute('href') : null;
    });
  }
}

module.exports = { AirtelHomePage, SEL };
