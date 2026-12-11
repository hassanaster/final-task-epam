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
}

module.exports = new InventoryPage()
