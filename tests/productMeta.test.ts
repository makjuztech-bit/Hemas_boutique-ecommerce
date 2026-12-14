import test from 'node:test'
import assert from 'node:assert/strict'
import {
  parseProductDescription,
  serializeProductDescription,
} from '../src/lib/productMeta'

test('product metadata parsing and serialization', () => {
  const serialized = serializeProductDescription('  Silk dress  ', {
    hasFeedingZip: true,
    feedingZipPrice: 250,
    sizes: ['M', 'L'],
  })

  assert.equal(serialized.includes('<!--BOUTIQUE_META:'), true)
  const parsed = parseProductDescription(serialized)
  assert.equal(parsed.cleanDescription, 'Silk dress')
  assert.deepEqual(parsed.meta, {
    hasFeedingZip: true,
    feedingZipPrice: 250,
    sizes: ['M', 'L'],
  })
})

test('product metadata stripping handles repeated and malformed markers', () => {
  const description =
    'Description<!--BOUTIQUE_META:{"sizes":["S"]}-->middle' +
    '<!--BOUTIQUE_META:{"sizes":["M"]}-->'

  const parsed = parseProductDescription(description)
  assert.equal(parsed.cleanDescription, 'Descriptionmiddle')
  assert.deepEqual(parsed.meta.sizes, ['S'])

  const malformed = 'Description<!--BOUTIQUE_META:{"sizes":["L"]}'
  assert.equal(parseProductDescription(malformed).cleanDescription, malformed)
})
