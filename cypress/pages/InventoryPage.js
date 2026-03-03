// ─────────────────────────────────────────────────────────────────────────────
// InventoryPage — Page Object for /inventory.html
// ─────────────────────────────────────────────────────────────────────────────

class InventoryPage {
  // Selectors
  get pageTitle()       { return cy.get('.title'); }
  get inventoryItems()  { return cy.get('.inventory_item'); }
  get cartBadge()       { return cy.get('.shopping_cart_badge'); }
  get cartLink()        { return cy.get('.shopping_cart_link'); }

  // Actions
  addItemToCart(itemName) {
    cy.contains('.inventory_item', itemName)
      .find('[data-test^="add-to-cart"]')
      .click();
  }

  removeItemFromCart(itemName) {
    cy.contains('.inventory_item', itemName)
      .find('[data-test^="remove"]')
      .click();
  }

  goToCart() {
    this.cartLink.click();
    cy.url().should('include', '/cart.html');
  }

  sortBy(option) {
    cy.get('[data-test="product-sort-container"]').select(option);
  }

  // Assertions
  assertOnInventoryPage() {
    cy.url().should('include', '/inventory.html');
    this.pageTitle.should('have.text', 'Products');
  }

  assertCartBadge(count) {
    this.cartBadge.should('have.text', String(count));
  }

  assertCartBadgeNotVisible() {
    this.cartBadge.should('not.exist');
  }

  assertItemCount(count) {
    this.inventoryItems.should('have.length', count);
  }
}

export default new InventoryPage();
