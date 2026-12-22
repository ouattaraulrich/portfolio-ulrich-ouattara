import assert from 'node:assert/strict'
import { test } from 'node:test'
import { sendMessage, validate } from './contact.ts'

const ok = { name: 'Awa', email: 'awa@exemple.ci', message: 'Bonjour, parlons de votre projet.' }

test('validate accepts a complete message', () => {
  assert.deepEqual(validate(ok), {})
})

test('validate flags each bad field', () => {
  const e = validate({ name: ' ', email: 'awa@', message: 'court' })
  assert.deepEqual(Object.keys(e).sort(), ['email', 'message', 'name'])
})

test('sendMessage reports HTTP errors and success from the endpoint', async () => {
  const realFetch = globalThis.fetch
  try {
    globalThis.fetch = async () => new Response('{}', { status: 500 })
    const failed = await sendMessage(ok, { endpoint: 'https://x.test', email: null })
    assert.equal(failed.ok, false)

    globalThis.fetch = async () => new Response('{}', { status: 200 })
    assert.deepEqual(await sendMessage(ok, { endpoint: 'https://x.test', email: null }), { ok: true, via: 'endpoint' })

    globalThis.fetch = async () => {
      throw new TypeError('network')
    }
    assert.equal((await sendMessage(ok, { endpoint: 'https://x.test', email: null })).ok, false)
  } finally {
    globalThis.fetch = realFetch
  }
})
