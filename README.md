# Final Task: Inventory Logic

**Focus:** Data validation, sorting algorithms, and state management.

**Application:** [SauceDemo](https://www.saucedemo.com/)

## Use Cases

### UC-1: Sorting Validation

1. Log in with `standard_user`.
2. Select **Price (low to high)** from the sort dropdown.
3. Extract the prices of all items on the page.
4. Programmatically verify that the array is sorted in ascending order.

### UC-2: Cart State Logic

1. Add two different items to the cart.
2. Verify that the cart badge shows **2**.
3. Remove one item using the **Remove** button on the inventory page.
4. Verify that the cart badge updates to **1**.

## Technical Requirements

1. **Tool:** WebdriverIO.
2. **Browsers:** Firefox and Edge, running in parallel.
3. **Pattern:** Page Object Model (POM).
4. **Locators:** XPath, focusing on text-based selection.
5. **Parametrization:** Use a Data Provider for the items being added and removed.
6. **Documentation:** Add a README.md explaining the sorting validation logic.

## Sorting validation

The test reads the visible prices in their displayed order. It requires at
least two prices, checks their dollar format, and converts them to numbers.
It then compares each price with the next one; equal prices are allowed, but
a decrease fails the test.
