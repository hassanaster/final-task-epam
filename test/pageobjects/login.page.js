const { $ } = require('@wdio/globals')
const Page = require('./page')

// Keep the login page's locators and actions separate from the test.
class LoginPage extends Page {
    // These XPath locators use the page's data-test attributes.
    get inputUsername () {
        return $("//*[@data-test='username']")
    }

    get inputPassword () {
        return $("//*[@data-test='password']")
    }

    get btnSubmit () {
        return $("//*[@data-test='login-button']")
    }

    // Wait for each browser action to finish before starting the next one.
    async login (username, password) {
        await this.inputUsername.setValue(username)
        await this.inputPassword.setValue(password)
        await this.btnSubmit.click()
    }

    open () {
        // An empty path opens the SauceDemo login page at the base URL.
        return super.open('')
    }
}

// Export one page object for tests to reuse.
module.exports = new LoginPage()
