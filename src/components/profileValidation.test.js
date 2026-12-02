import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { BIO_MAX_LENGTH, validateProfile } from './profileValidation.js'

describe('validateProfile', () => {
  it('accepts a valid submission', () => {
    const errors = validateProfile({
      displayName: 'Ada Lovelace',
      email: 'ada@example.com',
      bio: 'Mathematician and writer.',
    })

    assert.deepEqual(errors, {})
  })

  it('accepts a valid submission with an empty bio', () => {
    const errors = validateProfile({
      displayName: 'Ada',
      email: 'ada@example.com',
      bio: '',
    })

    assert.deepEqual(errors, {})
  })

  it('rejects a missing display name', () => {
    const errors = validateProfile({
      displayName: '   ',
      email: 'ada@example.com',
      bio: 'Hello',
    })

    assert.equal(errors.displayName, 'Display name is required.')
    assert.equal(errors.email, undefined)
    assert.equal(errors.bio, undefined)
  })

  it('rejects an empty display name', () => {
    const errors = validateProfile({
      displayName: '',
      email: 'ada@example.com',
      bio: 'Hello',
    })

    assert.ok(errors.displayName)
    assert.equal(errors.displayName, 'Display name is required.')
  })

  it('rejects an invalid email', () => {
    const errors = validateProfile({
      displayName: 'Ada Lovelace',
      email: 'not-an-email',
      bio: 'Hello',
    })

    assert.equal(errors.email, 'Enter a valid email address.')
    assert.equal(errors.displayName, undefined)
    assert.equal(errors.bio, undefined)
  })

  it('rejects a bio longer than 200 characters', () => {
    const errors = validateProfile({
      displayName: 'Ada Lovelace',
      email: 'ada@example.com',
      bio: 'x'.repeat(BIO_MAX_LENGTH + 1),
    })

    assert.equal(errors.bio, `Bio must be ${BIO_MAX_LENGTH} characters or fewer.`)
    assert.equal(errors.displayName, undefined)
    assert.equal(errors.email, undefined)
  })
})
