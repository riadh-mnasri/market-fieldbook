import assert from 'node:assert/strict'
import { test } from 'node:test'
import { projectCapital, simulateOrder } from './models.js'

test('zero return preserves all contributions', () => {
  assert.deepEqual(projectCapital({ capital: 1000, monthly: 100, years: 2, rate: 0, fees: 0, inflation: 0 }),
    { nominal: 3400, contributed: 3400, real: 3400 })
})

test('annual fees reduce gains and inflation reduces purchasing power', () => {
  const outcome = projectCapital({ capital: 1000, monthly: 0, years: 1, rate: 5, fees: 1, inflation: 3 })
  assert.ok(Math.abs(outcome.nominal - 1039.5) < 1e-8)
  assert.ok(Math.abs(outcome.real - 1039.5 / 1.03) < 1e-8)
})

test('limit orders can be partial or unfilled', () => {
  assert.deepEqual(simulateOrder({ quantity: 5, limit: 50 }), { filled: 3, subtotal: 150, fee: 1, remaining: 2 })
  assert.deepEqual(simulateOrder({ quantity: 5, limit: 49 }), { filled: 0, subtotal: 0, fee: 0, remaining: 5 })
})

test('market orders use multiple price levels and available quantities', () => {
  assert.deepEqual(simulateOrder({ quantity: 5, limit: Infinity }), { filled: 5, subtotal: 254, fee: 1, remaining: 0 })
  assert.deepEqual(simulateOrder({ quantity: 9, limit: Infinity }), { filled: 8, subtotal: 410, fee: 1, remaining: 1 })
})
