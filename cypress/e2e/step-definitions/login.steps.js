import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import LoginPage from '../../pages/LoginPage';
import InventoryPage from '../../pages/InventoryPage';

// ─── Background ──────────────────────────────────────────────────────────────

Given('I open the Saucedemo login page', () => {
  LoginPage.navigate();
});

// ─── When ─────────────────────────────────────────────────────────────────────

When('I enter username {string} and password {string}', (username, password) => {
  if (username) {
    LoginPage.enterUsername(username);
  }
  if (password) {
    LoginPage.enterPassword(password);
  }
});

When('I click the Login button', () => {
  LoginPage.clickLogin();
});

// ─── Then ─────────────────────────────────────────────────────────────────────

Then('I should be redirected to the inventory page', () => {
  LoginPage.assertOnInventoryPage();
});

Then('I should see the page title {string}', (title) => {
  LoginPage.assertPageTitle(title);
});

Then('I should see an error message {string}', (message) => {
  LoginPage.assertErrorMessage(message);
});

Then('I should see {int} products on the inventory page', (count) => {
  InventoryPage.assertItemCount(count);
});
