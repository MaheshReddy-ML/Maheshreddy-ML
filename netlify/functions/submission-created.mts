import { renderContactEmail } from '../lib/contact-email'

const ownerInbox = 'maheshreddygit@gmail.com'
const emailAddress = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9.-]+\.[a-z0-9]{2,}$/i

type Submission = {
  id?: unknown
  form_name?: string
  data?: Partial<Record<'name' | 'email' | 'topic' | 'message', unknown>>
}

// Netlify invokes this reserved filename for verified form submissions.
export default async function onSubmission(request: Request) {
  let payload: Submission | undefined
  try {
    const event = await request.json() as { payload?: Submission } | null
    payload = event?.payload
  } catch {
    return new Response('Invalid submission event', { status: 400 })
  }
  if (payload?.form_name !== 'contact') return new Response(null, { status: 204 })

  const { name, email, topic, message } = payload.data ?? {}
  if (
    typeof payload.id !== 'string' || !/^[a-zA-Z0-9_-]{1,100}$/.test(payload.id) ||
    typeof name !== 'string' || !name.trim() ||
    typeof email !== 'string' || !emailAddress.test(email.trim()) ||
    typeof topic !== 'string' || !topic.trim() ||
    typeof message !== 'string' || !message.trim()
  ) {
    return new Response('Invalid contact submission', { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !from) {
    console.error('Contact email requires RESEND_API_KEY and CONTACT_FROM_EMAIL.')
    return new Response('Email delivery is not configured', { status: 503 })
  }

  const replyTo = email.trim()
  const notification = renderContactEmail({ name: name.trim(), email: replyTo, topic: topic.trim(), message })
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `portfolio-contact/${payload.id}`,
      },
      body: JSON.stringify({ from, to: [ownerInbox], reply_to: replyTo, ...notification }),
      signal: AbortSignal.timeout(10000),
    })
    if (response.ok) return new Response(null, { status: 204 })
    console.error(`Contact email provider returned HTTP ${response.status}.`)
  } catch {
    console.error('Contact email provider request failed.')
  }
  return new Response('Email delivery failed', { status: 502 })
}
