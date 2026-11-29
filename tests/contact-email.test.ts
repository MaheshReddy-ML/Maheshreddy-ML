import assert from 'node:assert/strict'
import { test } from 'node:test'
import onSubmission from '../netlify/functions/submission-created.mts'
import { renderContactEmail } from '../netlify/lib/contact-email'

const note = {
  name: 'Example <Sender>',
  email: 'visitor+portfolio@example.test',
  topic: 'Research & open source',
  message: 'Hello <script>alert(1)</script>\nSecond line.',
}

function event(form: string, data = note) {
  return new Request('https://portfolio.example.test/.netlify/functions/submission-created', {
    method: 'POST',
    body: JSON.stringify({ payload: { id: 'submission-example', form_name: form, data } }),
  })
}

test('the branded email escapes submitted text and provides a plain-text part', () => {
  const { html, text, subject } = renderContactEmail(note)
  assert.match(html, /Example &lt;Sender&gt;/)
  assert.match(html, /Research &amp; open source/)
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;<br>Second line/)
  assert.doesNotMatch(html, /<script>/)
  assert.match(html, /mailto:visitor%2Bportfolio@example.test\?subject=/)
  assert.match(html, /Reply to sender/)
  assert.ok(text.includes(note.message))
  assert.equal(subject, 'New portfolio note · Research & open source')
})

test('only valid contact events send a branded notification to the owner', async (t) => {
  const previousKey = process.env.RESEND_API_KEY
  const previousSender = process.env.CONTACT_FROM_EMAIL
  process.env.RESEND_API_KEY = 'local-test-key'
  process.env.CONTACT_FROM_EMAIL = 'Portfolio <notes@example.test>'
  t.after(() => {
    if (previousKey === undefined) delete process.env.RESEND_API_KEY
    else process.env.RESEND_API_KEY = previousKey
    if (previousSender === undefined) delete process.env.CONTACT_FROM_EMAIL
    else process.env.CONTACT_FROM_EMAIL = previousSender
  })

  const requests = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 200 }))
  assert.equal((await onSubmission(event('other-form'))).status, 204)
  assert.equal((await onSubmission(event('contact', { ...note, email: 'invalid' }))).status, 400)
  assert.equal(requests.mock.callCount(), 0)
  assert.equal((await onSubmission(event('contact'))).status, 204)
  assert.equal(requests.mock.callCount(), 1)
  const [url, init] = requests.mock.calls[0].arguments as unknown as [string, RequestInit]
  assert.equal(url, 'https://api.resend.com/emails')
  assert.equal(new Headers(init.headers).get('Idempotency-Key'), 'portfolio-contact/submission-example')
  const message = JSON.parse(String(init.body))
  assert.deepEqual(message.to, ['maheshreddygit@gmail.com'])
  assert.equal(message.reply_to, note.email)
  assert.match(message.html, /A new portfolio note/)
})
