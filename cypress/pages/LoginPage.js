// ─────────────────────────────────────────────────────────────────────────────
// LoginPage — Page Object for https://www.saucedemo.com/
// ─────────────────────────────────────────────────────────────────────────────

class LoginPage {
  // Selectors
  get usernameInput()  { return cy.get('[data-test="username"]'); }
  get passwordInput()  { return cy.get('[data-test="password"]'); }
  get loginButton()    { return cy.get('[data-test="login-button"]'); }
  get errorMessage()   { return cy.get('[data-test="error"]'); }
  get appLogo()        { return cy.get('.app_logo'); }

  // Actions
  navigate() {
    cy.visit('/');
  }

  enterUsername(username) {
    this.usernameInput.clear().type(username);
  }

  enterPassword(password) {
    this.passwordInput.clear().type(password);
  }

  clickLogin() {
    this.loginButton.click();
  }

  login(username, password) {
    this.navigate();
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }

  // Assertions
  assertOnInventoryPage() {
    cy.url().should('include', '/inventory.html');
  }

  assertPageTitle(title) {
    this.appLogo.should('have.text', title);
  }

  assertErrorMessage(message) {
    this.errorMessage.should('be.visible').and('contain.text', message);
  }
}

export default new LoginPage();
