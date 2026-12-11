const { $, $$ } = require('@wdio/globals')

class InventoryPage {
    // Locate the inventory title by its visible text using XPath.
    get title () {
        return $('//span[text()="Products"]')
    }

    get sortMenu () {
        return $("//*[@data-test='product-sort-container']")
    }

    get itemPrices () {
        return $$("//*[@data-test='inventory-item-price']")
    }

    get inventoryItems () {
        return $$("//*[@data-test='inventory-item']")
    }

    get cartBadge () {
        return $("//*[@data-test='shopping-cart-badge']")
    }

    async sortByLowestPrice () {
        // Select the option using the text shown to the user.
        await this.sortMenu.selectByVisibleText('Price (low to high)')
    }

    async getVisiblePrices () {
        const prices = []

        // Read each visible price as text without changing its order.
        for (const price of await this.itemPrices) {
            if (await price.isDisplayed()) {
                prices.push(await price.getText())
            }
        }

        return prices
    }

    async findProduct (productName) {
        // Wait for the inventory to appear before collecting its items.
        await $("(//*[@data-test='inventory-item'])[1]").waitForDisplayed()

        // Match the supplied name against the text of each inventory item.
        for (const item of await this.inventoryItems) {
            const name = await item.$(".//*[@data-test='inventory-item-name']").getText()
            if (name === productName) {
                return item
            }
        }

        throw new Error(`Product not found in the inventory: ${productName}`)
    }

    async addProductToCart (productName) {
        const product = await this.findProduct(productName)
        // Search inside this product so the correct button is clicked.
        await product.$(".//button[text()='Add to cart']").click()
    }

    async removeProductFromCart (productName) {
        const product = await this.findProduct(productName)
        await product.$(".//button[text()='Remove']").click()
    }
}

module.exports = new InventoryPage()
