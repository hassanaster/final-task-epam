# Test scenarios

These Given-When-Then scenarios document the Mocha tests. They are not
executable Cucumber feature files.

## Login

Status: implemented in [test.e2e.js](specs/test.e2e.js).

```gherkin
Scenario: A standard user logs in
  Given the SauceDemo login page is open
  When the standard user logs in with valid credentials
  Then the inventory page is displayed
```

## Sort inventory by price

Status: implemented in [sorting.e2e.js](specs/sorting.e2e.js).

```gherkin
Scenario: Prices are sorted from low to high
  Given a standard user is on the inventory page
  When the user selects "Price (low to high)"
  Then exactly one visible price is read for each inventory item
  And the prices are verified to be in ascending order
```

The [price completeness tests](specs/price-completeness.e2e.js) also check
that missing, duplicated, and hidden prices are reported.

## Update the cart

Status: implemented in [cart.e2e.js](specs/cart.e2e.js) using
[test data](data/cart.data.js).

```gherkin
Scenario: Remove one of two selected products from the inventory
  Given a standard user is on the inventory page
  And two different products are provided as test data
  When the user adds both products to the cart
  Then the cart badge shows 2
  When the user removes one product from the inventory
  Then the cart badge shows 1
```
