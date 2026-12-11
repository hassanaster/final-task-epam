const { test } = require('node:test')
const assert = require('node:assert/strict')
const { arePricesInAscendingOrder } = require('../utils/prices')

test('accepts ascending prices including equal values', () => {
    assert.equal(arePricesInAscendingOrder(['$7.99', '$15.99', '$15.99']), true)
})

test('rejects prices that decrease', () => {
    assert.equal(arePricesInAscendingOrder(['$9.99', '$7.99']), false)
})

test('requires at least two prices', () => {
    assert.throws(() => arePricesInAscendingOrder([]), /At least two prices/)
    assert.throws(() => arePricesInAscendingOrder(['$7.99']), /At least two prices/)
})

test('rejects invalid price text', () => {
    assert.throws(() => arePricesInAscendingOrder(['$7.99', '$9.99oops']), /Invalid price at position 2/)
})
