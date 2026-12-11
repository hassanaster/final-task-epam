const { expect } = require('@wdio/globals')
const LoginPage = require('../pageobjects/login.page')
const InventoryPage = require('../pageobjects/inventory.page')
const { arePricesInAscendingOrder } = require('../utils/prices')

describe('Given a standard user on the inventory page', () => {
    it('when sorting by lowest price, then visible prices are in ascending order', async () => {
        // Given: start with a new session and open the inventory.
        await LoginPage.open()
        await LoginPage.login('standard_user', 'secret_sauce')

        // When: select the price sorting option.
        await InventoryPage.sortByLowestPrice()

        // Then: verify the prices are valid and compare them in their displayed order.
        const prices = await InventoryPage.getVisiblePrices()
        console.log('Visible inventory prices:', prices)
        expect(arePricesInAscendingOrder(prices)).toBe(true)
    })
})
