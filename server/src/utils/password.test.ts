import assert from 'node:assert/strict'
import { test } from 'node:test'
import { hashPassword, verifyPassword } from './password'

test('passwords are salted and checked', async () => {
  const first = await hashPassword('correct horse')
  const second = await hashPassword('correct horse')
  assert.notEqual(first, second)
  assert.ok(!first.includes('correct horse'))
  assert.equal(await verifyPassword('correct horse', first), true)
  assert.equal(await verifyPassword('wrong horse', first), false)
  assert.equal(await verifyPassword('correct horse', 'not-a-hash'), false)
})
