import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';

// ─────────────────────────────────────────────────────────────────────────────
// E2E Checkout Test Suite
// ─────────────────────────────────────────────────────────────────────────────

describe('🛒 E2E Purchase Journey', () => {
  beforeEach(() => {
    // Login before each test using custom command
    cy.loginAsStandardUser();
    InventoryPage.assertOnInventoryPage();
  });

  it('should complete full purchase journey — add item, checkout, confirm order', () => {
    // Step 1: Add item to cart
    InventoryPage.addItemToCart('Sauce Labs Backpack');
    InventoryPage.assertCartBadge('1');

    // Step 2: Go to cart
    InventoryPage.goToCart();
    CartPage.assertOnCartPage();
    CartPage.assertItemInCart('Sauce Labs Backpack');

    // Step 3: Proceed to checkout
    CartPage.clickCheckout();
    CheckoutPage.assertOnStepOne();

    // Step 4: Fill checkout information
    CheckoutPage.fillCheckoutInfo('John', 'Doe', '10001');
    CheckoutPage.clickContinue();

    // Step 5: Verify order summary
    CheckoutPage.assertOnStepTwo();
    CheckoutPage.assertOrderSummaryContains('Sauce Labs Backpack');
    CheckoutPage.assertSubtotalVisible();
    CheckoutPage.assertTotalVisible();

    // Step 6: Place order
    CheckoutPage.clickFinish();

    // Step 7: Verify confirmation
    CheckoutPage.assertOnConfirmationPage();
    CheckoutPage.assertOrderConfirmation('Thank you for your order!');

    // Take screenshot of confirmation
    cy.screenshot('order-confirmation');
  });

  it('should add multiple items and complete checkout', () => {
    // Add two items
    InventoryPage.addItemToCart('Sauce Labs Backpack');
    InventoryPage.addItemToCart('Sauce Labs Bike Light');
    InventoryPage.assertCartBadge('2');

    // Go to cart and verify both items
    InventoryPage.goToCart();
    CartPage.assertItemCount(2);

    // Checkout
    CartPage.clickCheckout();
    CheckoutPage.fillCheckoutInfo('Jane', 'Smith', '90210');
    CheckoutPage.clickContinue();

    // Verify summary has both items
    CheckoutPage.assertOrderSummaryContains('Sauce Labs Backpack');
    CheckoutPage.assertOrderSummaryContains('Sauce Labs Bike Light');

    // Finish
    CheckoutPage.clickFinish();
    CheckoutPage.assertOnConfirmationPage();
  });

  it('should show error when checkout info is missing', () => {
    InventoryPage.addItemToCart('Sauce Labs Backpack');
    InventoryPage.goToCart();
    CartPage.clickCheckout();

    // Click continue without filling form
    cy.get('[data-test="continue"]').click();

    CheckoutPage.assertErrorMessage('Error: First Name is required');
  });

  it('should allow removing item from cart before checkout', () => {
    InventoryPage.addItemToCart('Sauce Labs Backpack');
    InventoryPage.goToCart();

    CartPage.assertItemInCart('Sauce Labs Backpack');
    CartPage.removeItem('Sauce Labs Backpack');
    CartPage.assertCartIsEmpty();
  });

  it('should navigate back to products after order confirmation', () => {
    InventoryPage.addItemToCart('Sauce Labs Fleece Jacket');
    InventoryPage.goToCart();
    CartPage.clickCheckout();
    CheckoutPage.fillCheckoutInfo('Alice', 'Johnson', '12345');
    CheckoutPage.clickContinue();
    CheckoutPage.clickFinish();

    CheckoutPage.assertOnConfirmationPage();
    CheckoutPage.clickBackHome();

    InventoryPage.assertOnInventoryPage();
  });
});
