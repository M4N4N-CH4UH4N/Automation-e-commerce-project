'use strict';
const { allure } = require('allure-playwright');

/**
 * Thin wrapper around allure-playwright so test code stays clean.
 */
class AllureHelper {
  /** Add a step with auto pass/fail based on callback outcome */
  static async step(name, fn) {
    return allure.step(name, fn);
  }

  /** Attach a plain-text string */
  static attachText(name, content) {
    allure.attachment(name, content, { contentType: 'text/plain' });
  }

  /** Attach a JSON object (pretty-printed) */
  static attachJson(name, obj) {
    allure.attachment(name, JSON.stringify(obj, null, 2), { contentType: 'application/json' });
  }

  /** Attach a PNG screenshot buffer */
  static attachScreenshot(name, buffer) {
    allure.attachment(name, buffer, { contentType: 'image/png' });
  }

  /** Add a URL link to the report */
  static addLink(name, url, type = 'custom') {
    allure.link(url, name, type);
  }

  /** Tag helpers */
  static epic(value)        { allure.epic(value); }
  static feature(value)     { allure.feature(value); }
  static story(value)       { allure.story(value); }
  static severity(value)    { allure.severity(value); }
  static description(value) { allure.description(value); }
  static owner(value)       { allure.owner(value); }
  static tag(...tags)       { tags.forEach(t => allure.tag(t)); }
  static parameter(name, value) { allure.parameter(name, value); }
}

module.exports = AllureHelper;
