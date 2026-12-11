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

## Prerequisites

- Node.js and npm. The project was tested with Node.js 26.13.1 and npm 11.8.0.
  WebdriverIO 10 requires a supported Node.js version; see its
  [system requirements](https://webdriver.io/docs/gettingstarted/#system-requirements).
- Firefox and Microsoft Edge, and an internet connection to access SauceDemo
  and download any required browser drivers.

## Installation

Clone this repository, open a terminal in its root directory, and install the
dependencies recorded in the lockfile:

```powershell
npm ci
```

## Running the tests

Run all browser scenarios in Firefox and Edge:

```powershell
npm run wdio
```

WebdriverIO runs the spec files in separate workers. The configured
`maxInstances` allows the browser sessions to run in parallel. The spec
reporter prints each result in the terminal.

Run the price-validation unit tests separately:

```powershell
node --test .\test\unit\prices.test.js
```

The browser tests use the public `standard_user` account provided by SauceDemo.
The [scenario descriptions](test/SCENARIOS.md) use Given-When-Then wording;
the executable tests use Mocha, not Cucumber.

## Project structure

- `wdio.conf.js`: browser capabilities and test runner configuration.
- `test\pageobjects`: page locators and actions.
- `test\specs`: login, sorting, cart, and price-completeness browser tests.
- `test\data\cart.data.js`: product names used by the cart scenario.
- `test\utils\prices.js`: price parsing and order validation.
- `test\unit\prices.test.js`: price-validation edge cases.

## Sorting validation

The test checks that each inventory product has exactly one visible price,
then reads the prices in their displayed order. It requires at least two
prices, checks their dollar format, and converts them to numbers. It compares
each price with the next one; equal prices are allowed, but a decrease fails
the test. Additional browser tests simulate a missing, duplicated, or hidden
price and verify that each problem is reported.

## Cart test data

The cart scenario reads two different product names and the product to remove
from `test\data\cart.data.js`. It checks that the badge changes from `2` to `1`
after the selected product is removed from the inventory page.
