import { NextResponse } from 'next/server'
import { Resend } from 'resend'

const RESEND_API_KEY = process.env.RESEND_API_KEY
const SEND_TO = process.env.CONTACT_RECIPIENT || 'rishimanjunath64@gmail.com'

if (!RESEND_API_KEY) {
  console.warn('RESEND_API_KEY is not set. Contact form emails will not be sent.')
}

const resendClient = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, subject, phone, message } = body

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const html = `
      <div style="font-family: Arial, sans-serif; line-height:1.5">
        <h2>Contact Form Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone || '')}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-line">${escapeHtml(message)}</p>
      </div>
    `

    if (!resendClient) {
      // Development fallback: log the payload and return OK
      console.log('Contact form submission (mock):', { name, email, phone, subject, message })
      return NextResponse.json({ ok: true, mock: true })
    }

    await resendClient.emails.send({
      from: 'no-reply@kvktrust.org',
      to: SEND_TO,
      subject: `Contact form: ${subject}`,
      html,
    })

    return NextResponse.json({ ok: true })
  } catch (err: any) {
    console.error('Error in contact route:', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

function escapeHtml(str: string) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
