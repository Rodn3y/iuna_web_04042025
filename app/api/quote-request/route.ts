import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { verifyRecaptcha } from "@/lib/recaptcha"
import {
  MAX_UPLOAD_BYTES,
  MAX_UPLOAD_FILES,
  OTHER_SUFFIX,
  UPLOAD_EXTENSIONS,
  allQuoteFields,
  isChoice,
  isMissing,
  quoteSteps,
  type QuoteField,
  type QuoteValues,
} from "@/lib/quote-form"

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : ""
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
}

/** Keeps only known fields and known option ids, so nothing unexpected ends up in the email. */
function sanitize(raw: unknown): QuoteValues {
  const input = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {}
  const values: QuoteValues = {}
  for (const field of allQuoteFields) {
    if (isChoice(field)) {
      const allowed = new Set(field.options.map((option) => option.id))
      const picked = Array.isArray(input[field.id]) ? (input[field.id] as unknown[]) : []
      values[field.id] = picked.filter((id): id is string => typeof id === "string" && allowed.has(id))
      values[field.id + OTHER_SUFFIX] = clean(input[field.id + OTHER_SUFFIX], 500)
    } else {
      values[field.id] = clean(input[field.id], field.type === "textarea" ? 3000 : 300)
    }
  }
  return values
}

/** Answer of one field as English text, or "" if the visitor left it empty. */
function answer(field: QuoteField, values: QuoteValues): string {
  if (!isChoice(field)) return values[field.id] as string
  const picked = values[field.id] as string[]
  const parts = field.options.filter((option) => picked.includes(option.id)).map((option) => option.label.en)
  const other = values[field.id + OTHER_SUFFIX] as string
  if (other) parts.push(`Other / details: ${other}`)
  return parts.join("\n")
}

/** Receives the online weld inspection questionnaire and forwards it to sales. */
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()

    let parsed: unknown = {}
    try {
      parsed = JSON.parse(clean(formData.get("values"), 60000) || "{}")
    } catch {
      return NextResponse.json({ error: "Invalid form data" }, { status: 400 })
    }
    const values = sanitize(parsed)
    const fileLink = clean((parsed as Record<string, unknown> | null)?.fileLink, 500)
    const language = formData.get("language") === "de" ? "German" : "English"
    const page = clean(formData.get("page"), 200)
    const recaptchaToken = clean(formData.get("recaptchaToken"), 4000)

    if (allQuoteFields.some((field) => field.required && isMissing(field, values))) {
      return NextResponse.json({ error: "Required fields are missing" }, { status: 400 })
    }

    const attachments: { filename: string; content: Buffer }[] = []
    let totalBytes = 0
    for (const value of formData.getAll("files")) {
      if (!(value instanceof Blob) || value.size === 0) continue
      const filename = ((value as File).name || "attachment").replace(/[^\w.\- ()]/g, "_").slice(0, 120)
      const extension = filename.split(".").pop()?.toLowerCase() ?? ""
      totalBytes += value.size
      if (!UPLOAD_EXTENSIONS.includes(extension) || attachments.length >= MAX_UPLOAD_FILES || totalBytes > MAX_UPLOAD_BYTES) {
        return NextResponse.json({ error: "Attachments not accepted" }, { status: 400 })
      }
      attachments.push({ filename, content: Buffer.from(await value.arrayBuffer()) })
    }

    if (!recaptchaToken || !(await verifyRecaptcha(recaptchaToken))) {
      return NextResponse.json({ error: "reCAPTCHA verification failed" }, { status: 400 })
    }

    const cell = "padding:6px 10px;border-bottom:1px solid #e5e7eb;vertical-align:top;font-size:14px;"
    const sections = quoteSteps
      .map((step) => {
        const rows = step.groups
          .flatMap((group) => group.fields)
          .map((field) => ({ label: field.label.en, text: answer(field, values) }))
          .filter((row) => row.text)
          .map(
            (row) =>
              `<tr><td style="${cell}width:38%;color:#4b5563;">${escapeHtml(row.label)}</td><td style="${cell}"><strong>${escapeHtml(row.text).replace(/\n/g, "<br>")}</strong></td></tr>`,
          )
          .join("")
        if (!rows) return ""
        return `<h2 style="font-size:16px;margin:24px 0 6px;border-left:4px solid #c80000;padding-left:8px;">${escapeHtml(step.title.en)}</h2><table style="border-collapse:collapse;width:100%;">${rows}</table>`
      })
      .join("")

    const company = values.company as string
    const email = values.email as string

    await transporter.sendMail({
      from: process.env.SMTP_FROM_EMAIL,
      to: "sales@iuna.ai",
      replyTo: email,
      subject: `Budget quote request (online questionnaire) from ${company}`,
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;color:#111827;max-width:760px;">
          <h1 style="font-size:20px;">Weld inspection questionnaire: budget quote request</h1>
          <p style="font-size:14px;">Submitted through the online form on iuna.ai. Empty fields are left out. Reply to this email to answer the sender directly.</p>
          ${sections}
          <p style="font-size:13px;color:#4b5563;margin-top:24px;">
            Attachments: ${attachments.length}<br>
            Download link to further files: ${escapeHtml(fileLink) || "none"}<br>
            Form language: ${language}<br>
            Came from: ${escapeHtml(page) || "direct"}
          </p>
        </div>
      `,
      attachments,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error processing quote request:", error)
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 })
  }
}
