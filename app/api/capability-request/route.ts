import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { verifyRecaptcha } from "@/lib/recaptcha"

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : ""
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
}

/** Forwards a request for the capability document to sales. The document is sent manually. */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const email = clean(body.email, 200)
    const company = clean(body.company, 200)
    const page = clean(body.page, 200)
    const language = body.language === "de" ? "German" : "English"
    const recaptchaToken = clean(body.recaptchaToken, 4000)

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }
    if (!recaptchaToken || !(await verifyRecaptcha(recaptchaToken))) {
      return NextResponse.json({ error: "reCAPTCHA verification failed" }, { status: 400 })
    }

    await transporter.sendMail({
      from: process.env.SMTP_FROM_EMAIL,
      to: "sales@iuna.ai",
      replyTo: email,
      subject: `Capability document request from ${email}`,
      html: `
        <h1>Capability document request</h1>
        <p>A visitor asked for the capability document (ISO 5817 / ISO 10042), reference use cases and user interface information.</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company) || "Not provided"}</p>
        <p><strong>Requested on page:</strong> ${escapeHtml(page) || "Unknown"}</p>
        <p><strong>Preferred language:</strong> ${language}</p>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error processing capability request:", error)
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 })
  }
}
