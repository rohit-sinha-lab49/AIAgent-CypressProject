import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';

// ─────────────────────────────────────────────────────────────────────────────
// Login Test Suite
// ─────────────────────────────────────────────────────────────────────────────

describe('🔐 Login', () => {
  beforeEach(() => {
    LoginPage.navigate();
  });

  context('✅ Positive Scenarios', () => {
    it('should login successfully with valid credentials', () => {
      LoginPage.enterUsername('standard_user');
      LoginPage.enterPassword('secret_sauce');
      LoginPage.clickLogin();

      LoginPage.assertOnInventoryPage();
      LoginPage.assertPageTitle('Swag Labs');
    });

    it('should login using cy.login() custom command', () => {
      cy.login('standard_user', 'secret_sauce');
      InventoryPage.assertOnInventoryPage();
    });

    it('should show 6 products after login', () => {
      cy.login('standard_user', 'secret_sauce');
      InventoryPage.assertItemCount(6);
    });
  });

  context('❌ Negative Scenarios', () => {
    it('should show error for invalid username and password', () => {
      LoginPage.enterUsername('invalid_user');
      LoginPage.enterPassword('wrong_password');
      LoginPage.clickLogin();

      LoginPage.assertErrorMessage(
        'Epic sadface: Username and password do not match any user in this service'
      );
    });

    it('should show error for locked out user', () => {
      LoginPage.enterUsername('locked_out_user');
      LoginPage.enterPassword('secret_sauce');
      LoginPage.clickLogin();

      LoginPage.assertErrorMessage(
        'Epic sadface: Sorry, this user has been locked out'
      );
    });

    it('should show error when username is empty', () => {
      LoginPage.enterPassword('secret_sauce');
      LoginPage.clickLogin();

      LoginPage.assertErrorMessage('Epic sadface: Username is required');
    });

    it('should show error when password is empty', () => {
      LoginPage.enterUsername('standard_user');
      LoginPage.clickLogin();

      LoginPage.assertErrorMessage('Epic sadface: Password is required');
    });

    it('should show error when both fields are empty', () => {
      LoginPage.clickLogin();

      LoginPage.assertErrorMessage('Epic sadface: Username is required');
    });

    it('[NEGATIVE DEMO] should fail with intentionally wrong assertion', () => {
      LoginPage.enterUsername('standard_user');
      LoginPage.enterPassword('wrong_password');
      LoginPage.clickLogin();

      // This will FAIL intentionally to demonstrate screenshot capture on failure
      LoginPage.assertErrorMessage('Login successful');
    });
  });
});
