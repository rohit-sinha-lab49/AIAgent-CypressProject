// ─────────────────────────────────────────────────────────────────────────────
// CheckoutPage — Page Object for checkout step one, two, and confirmation
// ─────────────────────────────────────────────────────────────────────────────

class CheckoutPage {
  // ── Step One Selectors ────────────────────────────────────────────────────
  get firstNameInput()   { return cy.get('[data-test="firstName"]'); }
  get lastNameInput()    { return cy.get('[data-test="lastName"]'); }
  get postalCodeInput()  { return cy.get('[data-test="postalCode"]'); }
  get continueButton()   { return cy.get('[data-test="continue"]'); }
  get cancelButton()     { return cy.get('[data-test="cancel"]'); }
  get errorMessage()     { return cy.get('[data-test="error"]'); }

  // ── Step Two Selectors ────────────────────────────────────────────────────
  get summaryItems()     { return cy.get('.cart_item'); }
  get subtotalLabel()    { return cy.get('.summary_subtotal_label'); }
  get taxLabel()         { return cy.get('.summary_tax_label'); }
  get totalLabel()       { return cy.get('.summary_total_label'); }
  get finishButton()     { return cy.get('[data-test="finish"]'); }

  // ── Confirmation Selectors ────────────────────────────────────────────────
  get confirmationHeader()  { return cy.get('.complete-header'); }
  get confirmationText()    { return cy.get('.complete-text'); }
  get backHomeButton()      { return cy.get('[data-test="back-to-products"]'); }

  // ── Step One Actions ──────────────────────────────────────────────────────
  fillCheckoutInfo(firstName, lastName, postalCode) {
    this.firstNameInput.clear().type(firstName);
    this.lastNameInput.clear().type(lastName);
    this.postalCodeInput.clear().type(postalCode);
  }

  clickContinue() {
    this.continueButton.click();
    cy.url().should('include', '/checkout-step-two.html');
  }

  clickCancel() {
    this.cancelButton.click();
  }

  // ── Step Two Actions ──────────────────────────────────────────────────────
  clickFinish() {
    this.finishButton.click();
    cy.url().should('include', '/checkout-complete.html');
  }

  // ── Confirmation Actions ──────────────────────────────────────────────────
  clickBackHome() {
    this.backHomeButton.click();
  }

  // ── Assertions ────────────────────────────────────────────────────────────
  assertOnStepOne() {
    cy.url().should('include', '/checkout-step-one.html');
    cy.get('.title').should('have.text', 'Checkout: Your Information');
  }

  assertOnStepTwo() {
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('.title').should('have.text', 'Checkout: Overview');
  }

  assertOrderSummaryContains(itemName) {
    this.summaryItems
      .find('.inventory_item_name')
      .should('contain.text', itemName);
  }

  assertSubtotalVisible() {
    this.subtotalLabel.should('be.visible');
  }

  assertTotalVisible() {
    this.totalLabel.should('be.visible');
  }

  assertOrderConfirmation(message) {
    this.confirmationHeader.should('be.visible').and('contain.text', message);
  }

  assertOnConfirmationPage() {
    cy.url().should('include', '/checkout-complete.html');
    this.confirmationHeader.should('have.text', 'Thank you for your order!');
  }

  assertErrorMessage(message) {
    this.errorMessage.should('be.visible').and('contain.text', message);
  }
}

export default new CheckoutPage();
