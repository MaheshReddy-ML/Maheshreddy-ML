export type ContactNote = { name: string; email: string; topic: string; message: string }

const entity: Record<string, string> = {
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, char => entity[char])
}

export function renderContactEmail(note: ContactNote) {
  const subject = `New portfolio note · ${note.topic.replace(/[\r\n]+/g, ' ').slice(0, 96)}`
  const { name, email, topic, message } = Object.fromEntries(
    Object.entries(note).map(([key, value]) => [key, escapeHtml(value)]),
  )
  const reply = escapeHtml(`mailto:${note.email.split('@').map(encodeURIComponent).join('@')}?subject=${encodeURIComponent(`Re: ${subject}`)}`)
  const text = `New portfolio note\n\nTopic: ${note.topic}\nFrom: ${note.name} <${note.email}>\n\n${note.message}\n\nSent through Mahesh Reddy’s portfolio contact form.`

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>New portfolio note</title></head>
<body style="margin:0;padding:0;background:#eeede9;color:#15161b;font-family:Arial,sans-serif">
  <div style="display:none;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all">New portfolio note from ${name}. ${topic}.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#eeede9">
    <tr><td align="center" style="padding:24px 12px">
      <!--[if mso]><table role="presentation" width="620" cellspacing="0" cellpadding="0"><tr><td><![endif]-->
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#fffdf8" style="max-width:620px;border:1px solid #d5d3cc">
        <tr><td bgcolor="#15161b" style="padding:24px 26px;color:#f6f1e7">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td align="center" width="46" height="44" bgcolor="#30313a" style="font-size:18px;font-weight:bold;letter-spacing:-1px;border-radius:8px;color:#f6f1e7">MR<span style="color:#a3afff">.</span></td>
              <td style="padding-left:14px;color:#f6f1e7">
                <div style="font-size:15px;font-weight:bold;line-height:1.4">Mahesh Reddy</div>
                <div style="font-family:monospace;font-size:11px;line-height:1.5;letter-spacing:1.6px;text-transform:uppercase;color:#c2c5d7">PORTFOLIO INBOX</div>
              </td>
            </tr>
          </table>
        </td></tr>
        <tr><td height="5" bgcolor="#2a44f5" style="font-size:0;line-height:0">&nbsp;</td></tr>
        <tr><td style="padding:34px 26px 30px">
          <h1 style="margin:0;font-size:38px;line-height:1.05;letter-spacing:-1.4px;color:#15161b">A new portfolio note.</h1>
          <p style="margin:14px 0 28px;color:#585b66;font-size:16px;line-height:1.5">From ${name} &middot; ${topic}</p>

          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f0f1f8" style="border:1px solid #dce0f3">
            <tr><td style="padding:16px;color:#15161b">
              <span style="font-family:monospace;font-size:11px;letter-spacing:1.4px;color:#4e5380">EMAIL</span><br>
              <a href="${reply}" style="color:#2942d8;font-size:15px;line-height:1.6;overflow-wrap:anywhere;word-break:break-word">${email}</a>
            </td></tr>
          </table>

          <h2 style="margin:29px 0 10px;font-family:monospace;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#4e5380">Message</h2>
          <p style="margin:0 0 28px;padding:1px 0 1px 15px;border-left:3px solid #2a44f5;color:#262830;font-size:16px;line-height:1.7;overflow-wrap:anywhere;word-break:break-word">${message.replace(/\r\n|\r|\n/g, '<br>')}</p>

          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
            <tr><td bgcolor="#293ed6" style="border:1px solid #293ed6;border-radius:6px">
              <a href="${reply}" style="display:inline-block;padding:12px 20px;border:1px solid #293ed6;border-radius:6px;background:#293ed6;color:#ffffff;font-size:14px;font-weight:bold;text-decoration:none">Reply to sender</a>
            </td></tr>
          </table>
        </td></tr>
        <tr><td bgcolor="#f0eee7" style="padding:18px 26px;border-top:1px solid #d5d3cc;color:#50535b;font-size:13px;line-height:1.5">
          Sent through the <a href="https://maheshreddyml.netlify.app/contact" style="color:#293ed6">portfolio contact form</a>.
        </td></tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body></html>`

  return { subject, html, text }
}
