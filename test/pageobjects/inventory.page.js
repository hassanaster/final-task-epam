const { $, $$ } = require('@wdio/globals')

class InventoryPage {
    // Locate the inventory title by its visible text using XPath.
    get title () {
        return $('//span[text()="Products"]')
    }

    get sortMenu () {
        return $("//*[@data-test='product-sort-container']")
    }

    get inventoryItems () {
        return $$("//*[@data-test='inventory-item']")
    }

    get firstInventoryItem () {
        return $("(//*[@data-test='inventory-item'])[1]")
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

        await this.firstInventoryItem.waitForDisplayed()
        // Check each product separately so a missing or duplicated price cannot go unnoticed.
        for (const item of await this.inventoryItems) {
            const itemPrices = await item.$$(".//*[@data-test='inventory-item-price']")
            if (itemPrices.length !== 1 || !(await itemPrices[0].isDisplayed())) {
                const name = await item.$(".//*[@data-test='inventory-item-name']").getText()
                throw new Error(`Expected exactly one visible price for product: ${name}`)
            }
            prices.push(await itemPrices[0].getText())
        }

        return prices
    }

    async findProduct (productName) {
        // Wait for the inventory to appear before collecting its items.
        await this.firstInventoryItem.waitForDisplayed()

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
