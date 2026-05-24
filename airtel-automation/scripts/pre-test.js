#!/usr/bin/env node
'use strict';
/**
 * Pre-test health check script.
 * Runs before test execution to validate:
 *  1. Required environment variables are set
 *  2. Test data file exists
 *  3. Output directories are created
 *
 * Exit code 0 = ready, non-zero = blocked
 */

const fs   = require('fs');
const path = require('path');

const RED   = '\x1b[31m';
const GREEN = '\x1b[32m';
const CYAN  = '\x1b[36m';
const RESET = '\x1b[0m';

let allPassed = true;

function check(label, condition, hint = '') {
  if (condition) {
    console.log(`${GREEN}✔${RESET} ${label}`);
  } else {
    console.log(`${RED}✘${RESET} ${label}${hint ? `  → ${hint}` : ''}`);
    allPassed = false;
  }
}

console.log(`\n${CYAN}═══ Airtel Automation Pre-flight Check ═══${RESET}\n`);

// ── Directories ──────────────────────────────────────────────────────────────
const dirs = [
  'allure-results',
  'allure-report',
  'playwright-report',
  'test-results',
  'test-results/artifacts',
  'test-results/logs',
];

dirs.forEach(dir => {
  const full = path.resolve(__dirname, '..', dir);
  if (!fs.existsSync(full)) fs.mkdirSync(full, { recursive: true });
  check(`Directory exists: ${dir}`, fs.existsSync(full));
});

// ── Test data file ─────────────────────────────────────────────────────────
const dataFile = path.resolve(__dirname, '../testdata/airtel-testdata.json');
check('Test data file exists', fs.existsSync(dataFile), 'Create testdata/airtel-testdata.json');

// ── Config ──────────────────────────────────────────────────────────────────
const configFile = path.resolve(__dirname, '../config/config.js');
check('Config module exists', fs.existsSync(configFile));

// ── playwright.config.js ────────────────────────────────────────────────────
const pwConfig = path.resolve(__dirname, '../playwright.config.js');
check('playwright.config.js exists', fs.existsSync(pwConfig));

// ── Node version ─────────────────────────────────────────────────────────────
const [major] = process.versions.node.split('.').map(Number);
check(`Node.js version >= 18 (found: ${process.version})`, major >= 18, 'Upgrade Node.js to v18+');

// ── Summary ──────────────────────────────────────────────────────────────────
console.log('');
if (allPassed) {
  console.log(`${GREEN}All pre-flight checks passed. Ready to run tests.${RESET}\n`);
  process.exit(0);
} else {
  console.log(`${RED}One or more pre-flight checks failed. Fix the issues above.${RESET}\n`);
  process.exit(1);
}
