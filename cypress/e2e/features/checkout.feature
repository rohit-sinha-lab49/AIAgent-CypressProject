Feature: Saucedemo E2E Purchase Journey
  As a logged-in user of saucedemo.com
  I want to add items to cart and complete checkout
  So that I can place an order successfully

  Background:
    Given I am logged in as "standard_user" with password "secret_sauce"

  @e2e @smoke
  Scenario: Complete full purchase journey with single item
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"
    When I go to the cart
    Then I should see "Sauce Labs Backpack" in the cart
    When I click Checkout
    And I fill in first name "John" last name "Doe" and postal code "10001"
    And I click Continue
    Then I should see the order summary with "Sauce Labs Backpack"
    And the item subtotal should be visible
    When I click Finish
    Then I should see the order confirmation "Thank you for your order!"

  @e2e
  Scenario: Complete purchase journey with multiple items
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    Then the cart badge should show "2"
    When I go to the cart
    Then the cart should have 2 items
    When I click Checkout
    And I fill in first name "Jane" last name "Smith" and postal code "90210"
    And I click Continue
    Then I should see the order summary with "Sauce Labs Backpack"
    And I should see the order summary with "Sauce Labs Bike Light"
    When I click Finish
    Then I should see the order confirmation "Thank you for your order!"

  @negative
  Scenario: Show error when checkout info is missing
    When I add "Sauce Labs Backpack" to the cart
    And I go to the cart
    And I click Checkout
    And I click Continue without filling the form
    Then I should see a checkout error "Error: First Name is required"

  @e2e
  Scenario: Remove item from cart before checkout
    When I add "Sauce Labs Backpack" to the cart
    And I go to the cart
    And I remove "Sauce Labs Backpack" from the cart
    Then the cart should be empty

  @e2e
  Scenario: Navigate back to products after order confirmation
    When I add "Sauce Labs Fleece Jacket" to the cart
    And I go to the cart
    And I click Checkout
    And I fill in first name "Alice" last name "Johnson" and postal code "12345"
    And I click Continue
    And I click Finish
    Then I should see the order confirmation "Thank you for your order!"
    When I click Back Home
    Then I should be on the inventory page
