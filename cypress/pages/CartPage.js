// ─────────────────────────────────────────────────────────────────────────────
// CartPage — Page Object for /cart.html
// ─────────────────────────────────────────────────────────────────────────────

class CartPage {
  // Selectors
  get cartItems()       { return cy.get('.cart_item'); }
  get checkoutButton()  { return cy.get('[data-test="checkout"]'); }
  get continueButton()  { return cy.get('[data-test="continue-shopping"]'); }

  // Actions
  clickCheckout() {
    this.checkoutButton.click();
    cy.url().should('include', '/checkout-step-one.html');
  }

  clickContinueShopping() {
    this.continueButton.click();
  }

  removeItem(itemName) {
    cy.contains('.cart_item', itemName)
      .find('[data-test^="remove"]')
      .click();
  }

  // Assertions
  assertOnCartPage() {
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
  }

  assertItemInCart(itemName) {
    this.cartItems
      .find('.inventory_item_name')
      .should('contain.text', itemName);
  }

  assertCartIsEmpty() {
    this.cartItems.should('not.exist');
  }

  assertItemCount(count) {
    this.cartItems.should('have.length', count);
  }
}

export default new CartPage();
