function arePricesInAscendingOrder (prices) {
    if (!Array.isArray(prices) || prices.length < 2) {
        throw new Error('At least two prices are required to check their order')
    }

    // Check the currency format before converting each price to a number.
    const numericPrices = prices.map((price, index) => {
        if (typeof price !== 'string' || !/^\$\d+\.\d{2}$/.test(price)) {
            throw new Error(`Invalid price at position ${index + 1}: ${String(price)}`)
        }

        const numericPrice = Number(price.slice(1))
        if (!Number.isFinite(numericPrice)) {
            throw new Error(`Price at position ${index + 1} is not a finite number`)
        }
        return numericPrice
    })

    // Equal adjacent prices are allowed; only a decrease means the order is wrong.
    for (let index = 0; index < numericPrices.length - 1; index++) {
        if (numericPrices[index] > numericPrices[index + 1]) {
            return false
        }
    }
    return true
}

module.exports = { arePricesInAscendingOrder }
