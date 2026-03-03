<div align="center">

# 🌲 Cypress E2E Automation Framework

### End-to-End Test Automation for [saucedemo.com](https://www.saucedemo.com/)

[![Cypress](https://img.shields.io/badge/Cypress-14.x-04C38E?logo=cypress)](https://www.cypress.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs)](https://nodejs.org/)
[![Mochawesome](https://img.shields.io/badge/Report-Mochawesome-blue)](https://github.com/adamgruber/mochawesome)
[![License: ISC](https://img.shields.io/badge/License-ISC-yellow.svg)](https://opensource.org/licenses/ISC)

</div>

---

## 📖 Overview

A **production-ready Cypress E2E automation framework** that automates the complete purchase journey on [saucedemo.com](https://www.saucedemo.com/) — from login to order confirmation — using **Cypress**, **JavaScript (ES6+)**, **Page Object Model**, and **Mochawesome HTML reports** with embedded screenshots.

### ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🌲 **Cypress 14** | Fast, reliable browser automation |
| 📄 **Page Object Model** | Clean, reusable page abstractions |
| 🔧 **Custom Commands** | Reusable `cy.login()`, `cy.addToCart()` etc. |
| 📊 **Mochawesome Reports** | Beautiful HTML reports with embedded screenshots |
| 📸 **Auto Screenshots** | Captured on failure + manual `cy.screenshot()` |
| 🎥 **Video Recording** | Full test run videos saved automatically |
| 📦 **Fixtures** | Centralised test data in JSON files |
| ❌ **Negative Tests** | Invalid login, locked out, empty fields |
| 🔁 **Retry Support** | Built-in Cypress retry on flaky assertions |

---

## 🏗️ Architecture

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
                         │  uses
┌────────────────────────▼────────────────────────────────────┐
│              Custom Commands (commands.js)                   │
│      cy.login(), cy.addToCart(), cy.goToCart() etc.         │
└────────────────────────┬────────────────────────────────────┘
                         │  drives
┌────────────────────────▼────────────────────────────────────┐
│                  Cypress Test Runner                         │
│         Chrome / Firefox / Edge / Electron                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
cypress-saucedemo/
│
├── 📂 cypress/
│   ├── 📂 e2e/                          # Test specs
│   │   ├── login.cy.js                  # Login tests (positive + negative)
│   │   └── checkout.cy.js               # E2E purchase journey tests
│   │
│   ├── 📂 pages/                        # Page Object Models
│   │   ├── LoginPage.js                 # Login page selectors + actions
│   │   ├── InventoryPage.js             # Products page
│   │   ├── CartPage.js                  # Shopping cart page
│   │   └── CheckoutPage.js              # Checkout flow (step 1, 2, confirm)
│   │
│   ├── 📂 support/
│   │   ├── commands.js                  # Custom Cypress commands
│   │   └── e2e.js                       # Global support file
│   │
│   ├── 📂 fixtures/
│   │   └── users.json                   # Test user data
│   │
│   └── 📂 reports/                      # Generated reports (gitignored)
│       ├── html/                        # Mochawesome HTML report
│       ├── screenshots/                 # Failure screenshots
│       └── videos/                      # Test run videos
│
├── cypress.config.js                    # Cypress configuration
├── package.json                         # Dependencies & npm scripts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18+** → [Download](https://nodejs.org/)
- **npm 9+** (comes with Node.js)
- **Google Chrome** (latest)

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

### Open Cypress Test Runner (interactive)

```bash
npm run cy:open
```

### Run all tests headlessly

```bash
npm run cy:run
```

### Run specific spec files

```bash
# Login tests only
npm run cy:run:login

# Checkout / E2E tests only
npm run cy:run:checkout
```

### Run in headed mode (see the browser)

```bash
npm run cy:run:headed
```

### Run in Chrome browser

```bash
npm run cy:run:chrome
```

---

## 📊 Mochawesome HTML Report

The report is **automatically generated** after every `cypress run`. No extra steps needed!

```bash
# Run tests (report auto-generated in cypress/reports/html/)
npm run cy:run

# Open the report in browser
npm run report:open
```

> The report is saved to `cypress/reports/html/index.html` and includes:
> - ✅ Pass/Fail status per test
> - 📸 **Embedded screenshots** on failure
> - ⏱️ Execution time per test
> - 📋 Full test hierarchy (describe → context → it)
> - 📈 Summary charts

---

## 🧪 Test Scenarios

### 🔐 Login Tests (`login.cy.js`)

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

### 🛒 E2E Checkout Tests (`checkout.cy.js`)

| Test | Description |
|------|-------------|
| Full purchase journey | Login → Add item → Cart → Checkout → Confirm |
| Multiple items checkout | Add 2 items, verify both in summary |
| Missing checkout info | Shows "First Name is required" error |
| Remove item from cart | Item removed, cart empty |
| Back to products after order | Returns to inventory page |

#### Full E2E Journey:

```javascript
// Login
cy.loginAsStandardUser();

// Add to cart
InventoryPage.addItemToCart('Sauce Labs Backpack');
InventoryPage.assertCartBadge('1');

// Go to cart
InventoryPage.goToCart();
CartPage.assertItemInCart('Sauce Labs Backpack');

// Checkout
CartPage.clickCheckout();
CheckoutPage.fillCheckoutInfo('John', 'Doe', '10001');
CheckoutPage.clickContinue();

// Verify summary
CheckoutPage.assertOrderSummaryContains('Sauce Labs Backpack');
CheckoutPage.assertSubtotalVisible();

// Place order
CheckoutPage.clickFinish();
CheckoutPage.assertOnConfirmationPage();  // ✅ "Thank you for your order!"

// Screenshot
cy.screenshot('order-confirmation');
```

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
    baseUrl: 'https://www.saucedemo.com',  // App URL
    viewportWidth: 1280,                    // Browser width
    viewportHeight: 720,                    // Browser height
    defaultCommandTimeout: 10000,           // Element wait timeout (ms)
    pageLoadTimeout: 30000,                 // Page load timeout (ms)
    video: true,                            // Record videos
    screenshotOnRunFailure: true,           // Auto screenshot on failure
    reporter: 'cypress-mochawesome-reporter'
  }
});
```

---

## 📦 NPM Scripts Reference

| Script | Command | Description |
|--------|---------|-------------|
| `npm run cy:open` | `cypress open` | Open interactive test runner |
| `npm run cy:run` | `cypress run` | Run all tests headlessly |
| `npm run cy:run:login` | `cypress run --spec login.cy.js` | Run login tests only |
| `npm run cy:run:checkout` | `cypress run --spec checkout.cy.js` | Run checkout tests only |
| `npm run cy:run:headed` | `cypress run --headed` | Run with visible browser |
| `npm run cy:run:chrome` | `cypress run --browser chrome` | Run in Chrome |
| `npm run report:open` | `open cypress/reports/html/index.html` | Open HTML report |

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

| Feature | Cypress (this) | Playwright | Selenium + Cucumber |
|---------|---------------|------------|---------------------|
| Language | JavaScript | TypeScript | Java |
| Style | Spec-based | Spec-based | BDD (Gherkin) |
| Report | Mochawesome | Allure | Allure |
| Speed | ⚡ Fast | ⚡ Fast | 🐢 Slower |
| Setup | Simple | Simple | Complex |
| Browser | Chrome/FF/Edge | All browsers | Chrome/FF/Edge |
| Screenshots | Auto on failure | Auto on failure | Auto on failure |
| Videos | ✅ Built-in | ✅ Built-in | ❌ Not built-in |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-new-test`
3. Add your test in `cypress/e2e/`
4. Add page objects in `cypress/pages/`
5. Run tests: `npm run cy:run`
6. Push and create a Pull Request

---

<div align="center">

Made with ❤️ using Cypress + JavaScript + Mochawesome

</div>
