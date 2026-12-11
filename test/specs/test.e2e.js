const { expect } = require('@wdio/globals')
const LoginPage = require('../pageobjects/login.page')
const InventoryPage = require('../pageobjects/inventory.page')

describe('Given the SauceDemo login page', () => {
    it('when a standard user logs in, then the inventory is displayed', async () => {
        // Given: open the login page.
        await LoginPage.open()
        // When: enter the site's public standard-user credentials.
        await LoginPage.login('standard_user', 'secret_sauce')
        // Then: verify that the inventory title is visible.
        await expect(InventoryPage.title).toBeDisplayed()
    })
})

