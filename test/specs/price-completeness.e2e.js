const { browser, expect } = require('@wdio/globals')
const LoginPage = require('../pageobjects/login.page')
const InventoryPage = require('../pageobjects/inventory.page')

describe('Given an inventory with an invalid product price', () => {
    before(async () => {
        await LoginPage.open()
        await LoginPage.login('standard_user', 'secret_sauce')
        await InventoryPage.firstInventoryItem.waitForDisplayed()
    })

    beforeEach(async () => {
        // Restore the page after each simulated display problem.
        await browser.refresh()
        await InventoryPage.firstInventoryItem.waitForDisplayed()
    })

    for (const problem of ['missing', 'duplicated', 'hidden']) {
        it(`rejects a ${problem} price`, async () => {
            // Change only this browser session's DOM to simulate a page defect.
            await browser.execute((priceProblem) => {
                const price = document.querySelector('[data-test="inventory-item-price"]')
                if (!price) {
                    throw new Error('Cannot simulate a price problem: no price was found')
                }

                if (priceProblem === 'missing') {
                    price.remove()
                } else if (priceProblem === 'duplicated') {
                    price.parentElement.appendChild(price.cloneNode(true))
                } else {
                    price.style.display = 'none'
                }
            }, problem)

            await expect(InventoryPage.getVisiblePrices()).rejects.toThrow(
                'Expected exactly one visible price for product'
            )
        })
    }
})
