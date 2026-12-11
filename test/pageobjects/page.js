const { browser } = require('@wdio/globals')

// Shared navigation for page objects that extend this class.
module.exports = class Page {
    open (path) {
        // Add the requested path to the application's base URL.
        return browser.url(`https://www.saucedemo.com/${path}`)
    }
}
