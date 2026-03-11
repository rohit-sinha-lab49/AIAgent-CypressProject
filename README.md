<div align="center">

# 🌲 Cypress E2E Automation Framework

### End-to-End Test Automation for [saucedemo.com](https://www.saucedemo.com/)

[![Cypress](https://img.shields.io/badge/Cypress-14.x-04C38E?logo=cypress)](https://www.cypress.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Cucumber](https://img.shields.io/badge/Cucumber-BDD-23D96C?logo=cucumber)](https://cucumber.io/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs)](https://nodejs.org/)
[![Mochawesome](https://img.shields.io/badge/Report-Mochawesome-blue)](https://github.com/adamgruber/mochawesome)
[![Cucumber Report](https://img.shields.io/badge/Report-Cucumber%20HTML-green)](https://github.com/WasiqB/multiple-cucumber-html-reporter)
[![License: ISC](https://img.shields.io/badge/License-ISC-yellow.svg)](https://opensource.org/licenses/ISC)

</div>

---

## 📖 Overview

A **production-ready Cypress E2E automation framework** that automates the complete purchase journey on [saucedemo.com](https://www.saucedemo.com/) — from login to order confirmation — using **Cypress**, **JavaScript (ES6+)**, **Page Object Model**, **Cucumber BDD (Gherkin)**, and **dual reporting** (Mochawesome + Multiple Cucumber HTML Reporter).

### ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🌲 **Cypress 14** | Fast, reliable browser automation |
| 🥒 **Cucumber BDD** | Gherkin `.feature` files with step definitions |
| 📄 **Page Object Model** | Clean, reusable page abstractions |
| 🔧 **Custom Commands** | Reusable `cy.login()`, `cy.addToCart()` etc. |
| 📊 **Dual Reporting** | Mochawesome (spec tests) + Cucumber HTML (BDD tests) |
| 📸 **Auto Screenshots** | Captured on failure + manual `cy.screenshot()` |
| 📦 **Fixtures** | Centralised test data in JSON files |
| ❌ **Negative Tests** | Invalid login, locked out, empty fields |
| 🔁 **Retry Support** | Built-in Cypress retry on flaky assertions |
| 🔗 **VS Code Navigation** | Ctrl+Click from `.feature` step → step definition |

---

## 🏗️ Architecture

### Spec-based Tests (`.cy.js`)
```
┌─────────────────────────────────────────────────────────────┐
│                    Test Spec (.cy.js)                        │
│           describe / it / beforeEach blocks                 │
└────────────────────────┬────────────────────────────────────┘
                         │  uses
┌────────────────────────▼────────────────────────────────────┐
│               Page Object Model (.js)                        │
│      Encapsulates selectors + actions per page              │
└────────────────────────┬────────────────────────────────────┘
                         │  drives
┌────────────────────────▼────────────────────────────────────┐
│                  Cypress Test Runner                         │
│              → Mochawesome HTML Report                      │
└─────────────────────────────────────────────────────────────┘
```

### BDD Cucumber Tests (`.feature`)
```
┌─────────────────────────────────────────────────────────────┐
│               Feature File (.feature)                        │
│         Plain English Gherkin scenarios                     │
└────────────────────────┬────────────────────────────────────┘
                         │  maps to
┌────────────────────────▼────────────────────────────────────┐
│            Step Definitions (.steps.js)                      │
│         Given / When / Then implementations                 │
└────────────────────────┬────────────────────────────────────┘
                         │  uses
┌────────────────────────▼────────────────────────────────────┐
│               Page Object Model (.js)                        │
│      Encapsulates selectors + actions per page              │
└────────────────────────┬────────────────────────────────────┘
                         │  drives
┌────────────────────────▼────────────────────────────────────┐
│                  Cypress Test Runner                         │
│         → Cucumber JSON → Cucumber HTML Report              │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
cypress-saucedemo/
│
├── 📂 cypress/
│   ├── 📂 e2e/
│   │   ├── login.cy.js                        # Spec: Login tests (positive + negative)
│   │   ├── checkout.cy.js                     # Spec: E2E purchase journey tests
│   │   │
│   │   ├── 📂 features/                       # 🥒 Cucumber BDD feature files
│   │   │   ├── login.feature                  # Login scenarios (Gherkin)
│   │   │   └── checkout.feature               # Checkout scenarios (Gherkin)
│   │   │
│   │   └── 📂 step-definitions/               # 🥒 Cucumber step implementations
│   │       ├── login.steps.js                 # Given/When/Then for login
│   │       └── checkout.steps.js              # Given/When/Then for checkout
│   │
│   ├── 📂 pages/                              # Page Object Models
│   │   ├── LoginPage.js                       # Login page selectors + actions
│   │   ├── InventoryPage.js                   # Products page
│   │   ├── CartPage.js                        # Shopping cart page
│   │   └── CheckoutPage.js                    # Checkout flow (step 1, 2, confirm)
│   │
│   ├── 📂 support/
│   │   ├── commands.js                        # Custom Cypress commands
│   │   └── e2e.js                             # Global support file
│   │
│   ├── 📂 fixtures/
│   │   └── users.json                         # Test user data
│   │
│   └── 📂 reports/                            # Generated reports (gitignored)
│       ├── html/                              # Mochawesome HTML report
│       ├── cucumber-html/                     # Cucumber HTML report
│       ├── cucumber-json/                     # Cucumber JSON output
│       └── screenshots/                       # Failure screenshots
│
├── 📂 scripts/
│   └── generate-cucumber-report.js            # Generates Cucumber HTML report
│
├── 📂 .vscode/
│   ├── settings.json                          # Cucumber step navigation config
│   └── extensions.json                        # Recommended VS Code extensions
│
├── cypress.config.js                          # Cypress + Cucumber configuration
├── package.json                               # Dependencies & npm scripts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18+** → [Download](https://nodejs.org/)
- **npm 9+** (comes with Node.js)
- **Google Chrome** (latest)
- **VS Code** with [Cucumber extension](https://marketplace.visualstudio.com/items?itemName=cucumberopen.cucumber-official) *(for step navigation)*

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/rohit-sinha-lab49/AIAgent-CypressProject.git
cd AIAgent-CypressProject
```

### 2️⃣ Install Dependencies

```bash
npm install
```

---

## ▶️ Running Tests

### 🥒 Cucumber BDD Tests (`.feature` files)

```bash
# Run all feature files
npm run cy:run:features

# Run login feature only
npm run cy:run:features:login

# Run checkout feature only
npm run cy:run:features:checkout

# Run features + auto-generate Cucumber HTML report
npm run cucumber:run
```

### 📋 Spec-based Tests (`.cy.js` files)

```bash
# Open Cypress interactive runner
npm run cy:open

# Run all spec tests headlessly
npm run cy:run

# Run login spec only
npm run cy:run:login

# Run checkout spec only
npm run cy:run:checkout

# Run in headed mode (see the browser)
npm run cy:run:headed

# Run in Chrome browser
npm run cy:run:chrome
```

---

## 📊 Reports

### 🥒 Cucumber HTML Report (`multiple-cucumber-html-reporter`)

```bash
# Step 1: Run feature tests (generates JSON output)
npm run cy:run:features

# Step 2: Generate Cucumber HTML report
npm run cucumber:report

# Step 3: Open the report
npm run cucumber:report:open
```

> Or run all 3 steps in one command:
> ```bash
> npm run cucumber:run
> ```

Report location: `cypress/reports/cucumber-html/index.html`

The Cucumber HTML report includes:
- 📊 **Feature-level summary** with pass/fail charts
- 🥒 **Gherkin step breakdown** (Given/When/Then per scenario)
- ⏱️ **Duration** per scenario and step
- 🏷️ **Tag filtering** (`@smoke`, `@e2e`, `@negative`)
- 🖥️ **Metadata** — browser, platform, execution time
- 📋 **Custom data** — project name, release, framework

### 📋 Mochawesome HTML Report

```bash
# Run spec tests (report auto-generated)
npm run cy:run

# Open the report
npm run report:open
```

Report location: `cypress/reports/html/index.html`

---

## 🧪 Test Scenarios

### 🥒 Cucumber BDD — Login Feature (`login.feature`)

| Tag | Scenario | Expected Result |
|-----|----------|----------------|
| `@smoke` | Successful login with valid credentials | ✅ Redirected to inventory |
| `@negative` | Failed login with invalid credentials | ❌ Error message shown |
| `@negative` | Login with locked out user | 🔒 Locked out error shown |
| `@negative` | Login with empty username | ❌ "Username is required" |
| `@negative` | Login with empty password | ❌ "Password is required" |

```gherkin
Feature: Saucedemo Login

  Background:
    Given I open the Saucedemo login page

  @smoke
  Scenario: Successful login with valid credentials
    When I enter username "standard_user" and password "secret_sauce"
    And I click the Login button
    Then I should be redirected to the inventory page
    And I should see the page title "Swag Labs"
```

### 🥒 Cucumber BDD — Checkout Feature (`checkout.feature`)

| Tag | Scenario | Description |
|-----|----------|-------------|
| `@e2e @smoke` | Full purchase journey — single item | Login → Add → Cart → Checkout → Confirm |
| `@e2e` | Purchase journey — multiple items | Add 2 items, verify both in summary |
| `@negative` | Missing checkout info shows error | "First Name is required" |
| `@e2e` | Remove item from cart | Cart becomes empty |
| `@e2e` | Back to products after confirmation | Returns to inventory |

```gherkin
Feature: Saucedemo E2E Purchase Journey

  Background:
    Given I am logged in as "standard_user" with password "secret_sauce"

  @e2e @smoke
  Scenario: Complete full purchase journey with single item
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"
    When I go to the cart
    Then I should see "Sauce Labs Backpack" in the cart
    When I click Checkout
    And I fill in first name "John" last name "Doe" and postal code "10001"
    And I click Continue
    Then I should see the order summary with "Sauce Labs Backpack"
    When I click Finish
    Then I should see the order confirmation "Thank you for your order!"
```

### 📋 Spec Tests — Login (`login.cy.js`)

| Test | Type | Expected Result |
|------|------|----------------|
| Valid login with standard_user | ✅ Positive | Redirected to inventory |
| Login using `cy.login()` command | ✅ Positive | Inventory page shown |
| 6 products visible after login | ✅ Positive | 6 items displayed |
| Invalid username + password | ❌ Negative | Error message shown |
| Locked out user | ❌ Negative | Locked out error shown |
| Empty username | ❌ Negative | "Username is required" error |
| Empty password | ❌ Negative | "Password is required" error |
| Both fields empty | ❌ Negative | "Username is required" error |
| **Intentional failure demo** | 💥 Demo | Fails → 📸 screenshot captured |

### 📋 Spec Tests — Checkout (`checkout.cy.js`)

| Test | Description |
|------|-------------|
| Full purchase journey | Login → Add item → Cart → Checkout → Confirm |
| Multiple items checkout | Add 2 items, verify both in summary |
| Missing checkout info | Shows "First Name is required" error |
| Remove item from cart | Item removed, cart empty |
| Back to products after order | Returns to inventory page |

---

## 🔧 Custom Commands

| Command | Usage | Description |
|---------|-------|-------------|
| `cy.login(user, pass)` | `cy.login('standard_user', 'secret_sauce')` | Login with credentials |
| `cy.loginAsStandardUser()` | `cy.loginAsStandardUser()` | Login as standard user |
| `cy.addToCart(name)` | `cy.addToCart('Sauce Labs Backpack')` | Add item to cart |
| `cy.cartBadgeShouldBe(n)` | `cy.cartBadgeShouldBe('2')` | Assert cart badge count |
| `cy.goToCart()` | `cy.goToCart()` | Navigate to cart |
| `cy.fillCheckoutInfo(fn, ln, zip)` | `cy.fillCheckoutInfo('John', 'Doe', '10001')` | Fill checkout form |

---

## 📄 Page Object Reference

### `LoginPage.js`
| Method | Description |
|--------|-------------|
| `navigate()` | Visit saucedemo.com |
| `enterUsername(user)` | Type in username field |
| `enterPassword(pass)` | Type in password field |
| `clickLogin()` | Click Login button |
| `login(user, pass)` | Full login action |
| `assertOnInventoryPage()` | Verify URL contains `/inventory.html` |
| `assertPageTitle(title)` | Verify app logo text |
| `assertErrorMessage(msg)` | Verify error message text |

### `InventoryPage.js`
| Method | Description |
|--------|-------------|
| `addItemToCart(name)` | Click Add to Cart for item |
| `removeItemFromCart(name)` | Click Remove for item |
| `goToCart()` | Click cart icon |
| `sortBy(option)` | Select sort dropdown option |
| `assertOnInventoryPage()` | Verify URL + title |
| `assertCartBadge(count)` | Verify cart badge number |
| `assertItemCount(count)` | Verify number of products |

### `CartPage.js`
| Method | Description |
|--------|-------------|
| `clickCheckout()` | Click Checkout button |
| `clickContinueShopping()` | Click Continue Shopping |
| `removeItem(name)` | Remove item from cart |
| `assertItemInCart(name)` | Verify item is in cart |
| `assertCartIsEmpty()` | Verify cart has no items |
| `assertItemCount(count)` | Verify number of cart items |

### `CheckoutPage.js`
| Method | Description |
|--------|-------------|
| `fillCheckoutInfo(fn, ln, zip)` | Fill checkout form fields |
| `clickContinue()` | Proceed to step 2 |
| `clickFinish()` | Place the order |
| `clickBackHome()` | Return to products |
| `assertOnStepOne()` | Verify step 1 URL + title |
| `assertOnStepTwo()` | Verify step 2 URL + title |
| `assertOrderSummaryContains(name)` | Verify item in summary |
| `assertSubtotalVisible()` | Verify subtotal is shown |
| `assertTotalVisible()` | Verify total is shown |
| `assertOnConfirmationPage()` | Verify confirmation URL + header |
| `assertOrderConfirmation(msg)` | Verify confirmation message |
| `assertErrorMessage(msg)` | Verify error message |

---

## ⚙️ Configuration (`cypress.config.js`)

```javascript
module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    specPattern: [
      'cypress/e2e/**/*.cy.js',      // Spec tests
      'cypress/e2e/**/*.feature',    // Cucumber BDD tests
    ],
    screenshotOnRunFailure: true,
    reporter: 'cypress-mochawesome-reporter',
    async setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      await addCucumberPreprocessorPlugin(on, config);  // Cucumber JSON output
      on('file:preprocessor', createBundler({ plugins: [createEsbuildPlugin(config)] }));
      return config;
    },
  },
});
```

### Cucumber Config (`package.json`)

```json
"cypress-cucumber-preprocessor": {
  "stepDefinitions": "cypress/e2e/step-definitions/**/*.steps.js",
  "json": {
    "enabled": true,
    "output": "cypress/reports/cucumber-json/cucumber-report.json"
  }
}
```

---

## 📦 NPM Scripts Reference

| Script | Description |
|--------|-------------|
| `npm run cy:open` | Open interactive Cypress runner |
| `npm run cy:run` | Run all spec tests headlessly |
| `npm run cy:run:login` | Run login spec only |
| `npm run cy:run:checkout` | Run checkout spec only |
| `npm run cy:run:headed` | Run with visible browser |
| `npm run cy:run:chrome` | Run in Chrome |
| `npm run cy:run:features` | Run all `.feature` files |
| `npm run cy:run:features:login` | Run login feature only |
| `npm run cy:run:features:checkout` | Run checkout feature only |
| `npm run cucumber:report` | Generate Cucumber HTML report |
| `npm run cucumber:run` | Run features + generate report |
| `npm run cucumber:report:open` | Open Cucumber HTML report |
| `npm run report:open` | Open Mochawesome HTML report |

---

## 🔗 VS Code — Cucumber Step Navigation

To enable **Ctrl+Click** navigation from `.feature` steps → step definitions:

### 1. Install the Cucumber Extension
Open VS Code Extensions (`Cmd+Shift+X`) and install:
- **Cucumber** by `cucumberopen` (ID: `cucumberopen.cucumber-official`)

### 2. Settings (already configured in `.vscode/settings.json`)
```json
{
  "cucumber.features": ["cypress/e2e/features/**/*.feature"],
  "cucumber.glue": ["cypress/e2e/step-definitions/**/*.steps.js"]
}
```

### 3. How to Navigate
1. Open any `.feature` file
2. Hold **Cmd** (Mac) / **Ctrl** (Windows) and click on a step
3. VS Code jumps directly to the matching step definition

---

## 👥 Available Test Users

| Username | Password | Type |
|----------|----------|------|
| `standard_user` | `secret_sauce` | ✅ Normal user |
| `locked_out_user` | `secret_sauce` | 🔒 Blocked |
| `problem_user` | `secret_sauce` | 🐛 Has UI bugs |
| `performance_glitch_user` | `secret_sauce` | 🐢 Slow login |
| `error_user` | `secret_sauce` | ❌ Has errors |
| `visual_user` | `secret_sauce` | 👁️ Visual bugs |

> All users are defined in `cypress/fixtures/users.json`

---

## 🔁 Comparison: Three Automation Frameworks

| Feature | **Cypress (this)** | Playwright | Selenium + Cucumber |
|---------|-------------------|------------|---------------------|
| Language | JavaScript | TypeScript | Java |
| BDD Support | ✅ Cucumber | ✅ Cucumber | ✅ Cucumber (native) |
| Spec Style | ✅ Mocha | ✅ Playwright Test | ❌ |
| Report | Mochawesome + Cucumber HTML | Allure | Allure |
| Speed | ⚡ Fast | ⚡ Fast | 🐢 Slower |
| Setup | Simple | Simple | Complex |
| Screenshots | Auto on failure | Auto on failure | Auto on failure |
| Videos | ✅ Built-in | ✅ Built-in | ❌ Not built-in |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-new-test`
3. **For BDD tests:** Add `.feature` in `cypress/e2e/features/` + steps in `cypress/e2e/step-definitions/`
4. **For spec tests:** Add `.cy.js` in `cypress/e2e/`
5. Add page objects in `cypress/pages/` if needed
6. Run tests: `npm run cucumber:run` or `npm run cy:run`
7. Push and create a Pull Request

---

<div align="center">

Made with ❤️ using Cypress + Cucumber BDD + JavaScript + Mochawesome

</div>
