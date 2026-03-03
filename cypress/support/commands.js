// ─────────────────────────────────────────────────────────────────────────────
// Custom Cypress Commands for Saucedemo
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Login to saucedemo with given credentials
 * @example cy.login('standard_user', 'secret_sauce')
 */
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/');
  cy.get('[data-test="username"]').clear().type(username);
  cy.get('[data-test="password"]').clear().type(password);
  cy.get('[data-test="login-button"]').click();
});

/**
 * Login as standard user (shorthand)
 * @example cy.loginAsStandardUser()
 */
Cypress.Commands.add('loginAsStandardUser', () => {
  cy.login(
    Cypress.env('username') || 'standard_user',
    Cypress.env('password') || 'secret_sauce'
  );
});

/**
 * Add an item to cart by its name
 * @example cy.addToCart('Sauce Labs Backpack')
 */
Cypress.Commands.add('addToCart', (itemName) => {
  cy.contains('.inventory_item', itemName)
    .find('[data-test^="add-to-cart"]')
    .click();
});

/**
 * Verify cart badge count
 * @example cy.cartBadgeShouldBe('2')
 */
Cypress.Commands.add('cartBadgeShouldBe', (count) => {
  cy.get('.shopping_cart_badge').should('have.text', count);
});

/**
 * Navigate to cart
 * @example cy.goToCart()
 */
Cypress.Commands.add('goToCart', () => {
  cy.get('.shopping_cart_link').click();
  cy.url().should('include', '/cart.html');
});

/**
 * Fill checkout information form
 * @example cy.fillCheckoutInfo('John', 'Doe', '10001')
 */
Cypress.Commands.add('fillCheckoutInfo', (firstName, lastName, postalCode) => {
  cy.get('[data-test="firstName"]').clear().type(firstName);
  cy.get('[data-test="lastName"]').clear().type(lastName);
  cy.get('[data-test="postalCode"]').clear().type(postalCode);
});
