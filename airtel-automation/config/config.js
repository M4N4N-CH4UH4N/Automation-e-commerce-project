'use strict';
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, `env/${process.env.ENV || 'staging'}.env`) });

/**
 * Central configuration module.
 * All framework code should import from here — never read process.env directly.
 */
const config = {
  env:                process.env.ENV               || 'staging',
  baseUrl:            process.env.BASE_URL          || 'https://www.airtel.in',
  postpaidUrl:        process.env.POSTPAID_URL      || 'https://www.airtel.in/postpaid-bill-pay',

  timeouts: {
    default:          parseInt(process.env.DEFAULT_TIMEOUT    || '60000'),
    navigation:       parseInt(process.env.NAVIGATION_TIMEOUT || '30000'),
    action:           parseInt(process.env.ACTION_TIMEOUT     || '15000'),
  },

  browser: {
    headless:         process.env.HEADLESS !== 'false',
    name:             process.env.BROWSER || 'chromium',
  },

  testData: {
    mobile:           process.env.TEST_MOBILE       || '9999999999',
    accountNo:        process.env.TEST_ACCOUNT_NO   || 'AIR0001234567',
  },

  reporting: {
    allureResultsDir: process.env.ALLURE_RESULTS_DIR || 'allure-results',
    htmlReportDir:    process.env.HTML_REPORT_DIR    || 'playwright-report',
  },

  // Page-specific route paths
  routes: {
    home:             '/',
    postpaidBillPay:  '/postpaid-bill-pay',
    prepaid:          '/airtel-prepaid',
    broadband:        '/broadband',
    offers:           '/offers',
  },
};

module.exports = config;
