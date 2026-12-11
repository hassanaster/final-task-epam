const { expect } = require('@wdio/globals')
const LoginPage = require('../pageobjects/login.page')
const InventoryPage = require('../pageobjects/inventory.page')
const { productsToAdd, productToRemove } = require('../data/cart.data')

describe('Given a standard user on the inventory page', () => {
    it('when two products are added and one is removed, then the cart badge updates', async () => {
        // Given: the test data contains two different products and a valid removal target.
        expect(productsToAdd).toHaveLength(2)
        expect(new Set(productsToAdd).size).toBe(2)
        expect(productsToAdd).toContain(productToRemove)
        await LoginPage.open()
        await LoginPage.login('standard_user', 'secret_sauce')

        // When: add both products using the names supplied by the data file.
        for (const productName of productsToAdd) {
            await InventoryPage.addProductToCart(productName)
        }

        // Then: the cart badge shows two products.
        await expect(InventoryPage.cartBadge).toHaveText('2')

        // When: remove the selected product without leaving the inventory.
        await InventoryPage.removeProductFromCart(productToRemove)

        // Then: the cart badge shows the remaining product.
        await expect(InventoryPage.cartBadge).toHaveText('1')
    })
})
