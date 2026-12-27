import assert from 'node:assert/strict'
import { test } from 'node:test'
import { computeAveragePrice } from '../src/basket.js'
import { readImage } from '../src/images.js'
import { computeRefund } from '../src/refunds.js'

test('averages the prices of a basket', () => {
  assert.equal(computeAveragePrice([{ priceCents: 100 }, { priceCents: 300 }]), 200)
})

test('reads an image from the cache', () => {
  assert.equal(readImage({ fetch: (key) => `${key}.webp` }, 'cat'), 'cat.webp')
})

test('refunds what was paid, minus the fee', () => {
  assert.equal(computeRefund(1000), 950)
})
