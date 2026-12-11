const { $ } = require('@wdio/globals')

class InventoryPage {
    // Locate the inventory title by its visible text using XPath.
    get title () {
        return $('//span[text()="Products"]')
    }
}

module.exports = new InventoryPage()
