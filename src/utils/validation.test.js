import test from 'node:test'
import assert from 'node:assert/strict'
import {
  normalizeIdentifier,
  validateIdentifier,
  validateIdentifiers,
} from './validation.js'

test('accepts a structurally valid CIN', () => {
  const result = validateIdentifier('U74900DL2015PTC282029')

  assert.equal(result.identifier, 'U74900DL2015PTC282029')
  assert.equal(result.type, 'CIN')
  assert.equal(result.status, 'Valid')
  assert.equal(result.errorMessage, '')
})

test('accepts LLPIN without a hyphen', () => {
  const result = validateIdentifier('AAB4321')

  assert.equal(result.type, 'LLPIN')
  assert.equal(result.status, 'Valid')
})

test('accepts LLPIN with a hyphen after normalization', () => {
  assert.equal(normalizeIdentifier('AAB-4321'), 'AAB4321')

  const result = validateIdentifier('AAB-4321')

  assert.equal(result.identifier, 'AAB4321')
  assert.equal(result.type, 'LLPIN')
  assert.equal(result.status, 'Valid')
})

test('marks INVALID123 as unrecognized', () => {
  const result = validateIdentifier('INVALID123')

  assert.equal(result.type, null)
  assert.equal(result.status, 'Unrecognized')
})

test('handles duplicate and blank lines', () => {
  const results = validateIdentifiers(
    'AAB4321\n\nAAB-4321\nU74900DL2015PTC282029',
  )

  assert.equal(results.length, 2)
  assert.deepEqual(
    results.map((item) => item.status),
    ['Valid', 'Valid'],
  )
})
