# Airtel Automation Framework

Playwright + JavaScript test automation framework for **https://www.airtel.in/postpaid-bill-pay**

---

## Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Test runner | Playwright `^1.44`                  |
| Language    | JavaScript (Node ≥ 18)              |
| Reporting   | Allure · HTML · JSON · JUnit        |
| CI          | Jenkins · GitHub Actions            |
| Pattern     | Page Object Model (POM)             |
| Logging     | Winston                             |

---

## Project Structure

```
airtel-automation/
├── .github/workflows/
│   ├── nightly.yml          # Scheduled nightly run (all browsers × suites)
│   └── pr-check.yml         # Smoke tests on every PR
├── config/
│   ├── config.js            # Central config reader
│   └── env/
│       ├── staging.env      # Staging environment variables
│       └── production.env   # Production environment variables
├── src/
│   ├── base/
│   │   └── BasePage.js      # Base page with shared helpers
│   ├── pages/
│   │   ├── AirtelHomePage.js
│   │   └── PostpaidBillPage.js
│   ├── api/
│   │   └── AirtelApiClient.js
│   └── utils/
│       ├── Logger.js
│       ├── AllureHelper.js
│       └── DataHelper.js
├── tests/
│   ├── fixtures/
│   │   └── fixtures.js      # Extended Playwright fixtures
│   ├── ui/
│   │   ├── postpaid-bill-pay.spec.js  # 20 UI test cases
│   │   └── homepage.spec.js
│   └── api/
│       └── airtel-api.spec.js         # 15 API test cases
├── testdata/
│   └── airtel-testdata.json
├── scripts/
│   └── pre-test.js          # Pre-flight check
├── playwright.config.js
├── playwright.config.nightly.js
├── Jenkinsfile
└── package.json
```

---

## Quick Start

```bash
# 1. Clone and install
git clone <repo-url> airtel-automation
cd airtel-automation
npm install

# 2. Install Playwright browsers
npx playwright install --with-deps

# 3. Run all tests
npm test

# 4. Run UI tests only
npm run test:ui

# 5. Run API tests only
npm run test:api

# 6. Run smoke suite
npm run test:smoke

# 7. Run in headed mode (watch the browser)
npm run test:headed

# 8. Generate and open Allure report
npm run report
```

---

## Running Specific Browsers

```bash
npm run test:chrome    # Chromium only
npm run test:firefox   # Firefox only
npm run test:webkit    # WebKit / Safari only
npm run test:mobile    # Pixel 7 + iPhone 14 Pro
```

---

## Nightly Run

```bash
# Uses playwright.config.nightly.js (all browsers, full video/trace)
npm run test:nightly
```

Nightly is also scheduled via:
- **GitHub Actions** – `.github/workflows/nightly.yml` (daily 11:30 PM IST)
- **Jenkins** – `Jenkinsfile` `triggers { cron('30 17 * * *') }`

---

## Reports

| Report        | Path                   | Command                    |
|---------------|------------------------|----------------------------|
| Allure        | `allure-report/`       | `npm run report`           |
| Playwright HTML | `playwright-report/` | `npm run show-report`      |
| JUnit XML     | `test-results/junit-results.xml` | (Jenkins/GH ingests) |
| JSON          | `test-results/results.json`      | raw data              |

---

## Test Count

| Suite | Count | Tags                     |
|-------|-------|--------------------------|
| UI – Postpaid Bill Pay | 20 | `@smoke @regression @ui` |
| UI – Home Page         | 5  | `@smoke @regression @ui` |
| API / HTTP             | 15 | `@smoke @regression @api`|
| **Total**              | **40** |                       |

---

## Updating CSS Selectors

Selectors are defined as `SEL` constants at the top of each Page Object:

- `src/pages/PostpaidBillPage.js` → `const SEL = { ... }`
- `src/pages/AirtelHomePage.js`   → `const SEL = { ... }`

To re-inspect live selectors:
```bash
npm run codegen
```

---

## Jenkins Setup

1. Install plugins: **Allure**, **HTML Publisher**, **Email Extension**, **NodeJS**
2. Add NodeJS `NodeJS_20` in _Manage Jenkins → Global Tool Configuration_
3. Create a pipeline job pointing to this repo's `Jenkinsfile`
4. Add credentials: `AIRTEL_USERNAME`, `AIRTEL_PASSWORD` (if auth required)
5. The nightly trigger `cron('30 17 * * *')` will fire automatically

---

## Environment Variables

| Variable          | Default                                     | Description          |
|-------------------|---------------------------------------------|----------------------|
| `ENV`             | `staging`                                   | Environment name     |
| `BASE_URL`        | `https://www.airtel.in`                     | Base URL             |
| `POSTPAID_URL`    | `https://www.airtel.in/postpaid-bill-pay`   | Target page URL      |
| `HEADLESS`        | `true`                                      | Headless mode        |
| `BROWSER`         | `chromium`                                  | Default browser      |
