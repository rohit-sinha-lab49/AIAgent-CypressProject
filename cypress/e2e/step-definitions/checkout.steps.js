import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import InventoryPage from '../../pages/InventoryPage';
import CartPage from '../../pages/CartPage';
import CheckoutPage from '../../pages/CheckoutPage';

// ─── Background ──────────────────────────────────────────────────────────────

Given('I am logged in as {string} with password {string}', (username, password) => {
  cy.login(username, password);
  InventoryPage.assertOnInventoryPage();
});

// ─── When ─────────────────────────────────────────────────────────────────────

When('I add {string} to the cart', (itemName) => {
  InventoryPage.addItemToCart(itemName);
});

When('I go to the cart', () => {
  InventoryPage.goToCart();
});

When('I click Checkout', () => {
  CartPage.clickCheckout();
});

When('I fill in first name {string} last name {string} and postal code {string}', (firstName, lastName, postalCode) => {
  CheckoutPage.fillCheckoutInfo(firstName, lastName, postalCode);
});

When('I click Continue', () => {
  CheckoutPage.clickContinue();
});

When('I click Continue without filling the form', () => {
  cy.get('[data-test="continue"]').click();
});

When('I click Finish', () => {
  CheckoutPage.clickFinish();
});

When('I click Back Home', () => {
  CheckoutPage.clickBackHome();
});

When('I remove {string} from the cart', (itemName) => {
  CartPage.removeItem(itemName);
});

// ─── Then ─────────────────────────────────────────────────────────────────────

Then('the cart badge should show {string}', (count) => {
  InventoryPage.assertCartBadge(count);
});

Then('I should see {string} in the cart', (itemName) => {
  CartPage.assertItemInCart(itemName);
});

Then('the cart should have {int} items', (count) => {
  CartPage.assertItemCount(count);
});

Then('the cart should be empty', () => {
  CartPage.assertCartIsEmpty();
});

Then('I should see the order summary with {string}', (itemName) => {
  CheckoutPage.assertOrderSummaryContains(itemName);
});

Then('the item subtotal should be visible', () => {
  CheckoutPage.assertSubtotalVisible();
});

Then('I should see the order confirmation {string}', (message) => {
  CheckoutPage.assertOrderConfirmation(message);
  cy.screenshot('order-confirmation');
});

Then('I should be on the inventory page', () => {
  InventoryPage.assertOnInventoryPage();
});

Then('I should see a checkout error {string}', (message) => {
  CheckoutPage.assertErrorMessage(message);
});
