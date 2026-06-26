import { NextResponse } from "next/server"

const nodemailer = require("nodemailer")

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, phone, bloodGroup, city, message } = body

    if (!name || !email || !phone || !bloodGroup || !city) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_EMAIL,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    const mailOptions = {
      from: `"Blood Donation Form" <${process.env.GMAIL_EMAIL}>`,
      to: "rishimanjunath15@gmail.com",
      subject: `New Blood Donation Request - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 12px;">
          <div style="background: linear-gradient(135deg, #dc2626, #991b1b); padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">Blood Donation Request</h1>
          </div>
          <div style="padding: 24px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151; width: 120px;">Name</td>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151;">Email</td>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">${email}</td>
              </tr>
              <tr>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151;">Phone</td>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">${phone}</td>
              </tr>
              <tr>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151;">Blood Group</td>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">${bloodGroup}</td>
              </tr>
              <tr>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151;">City</td>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">${city}</td>
              </tr>
              ${message ? `
              <tr>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151; vertical-align: top;">Message</td>
                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">${message}</td>
              </tr>` : ""}
            </table>
          </div>
          <div style="background: #f9fafb; padding: 16px; border-radius: 0 0 8px 8px; text-align: center; font-size: 12px; color: #9ca3af;">
            This email was sent from the KVK Blood Donation form.
          </div>
        </div>
      `,
    }

    await transporter.sendMail(mailOptions)

    return NextResponse.json({ success: true, message: "Donation request submitted successfully!" })
  } catch (error) {
    console.error("Error sending email:", error)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}
