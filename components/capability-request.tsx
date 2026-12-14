"use client"

import type React from "react"
import { useState } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { CheckCircle2, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BudgetQuote } from "@/components/budget-quote"
import type { Locale } from "@/lib/seo"

// Loaded only once the visitor starts filling in the form, so the use case pages
// do not request anything from Google on page load.
const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), { ssr: false }) as React.ComponentType<{
  sitekey: string
  theme?: "light" | "dark"
  hl?: string
  onChange: (value: string | null) => void
}>

const RECAPTCHA_SITE_KEY = "6Lc2tAArAAAAAIN9CObjWB7raxn0LfbJu-QHOhr0"

const copy = {
  en: {
    weldTitle: "Get our complete capability document",
    weldText:
      "The full evaluation based on ISO 5817 and ISO 10042 with example images for every irregularity, plus information on reference use cases and our user interface.",
    assemblyTitle: "Get our documentation",
    assemblyText:
      "Information on reference use cases, our user interface and the inspection capabilities of our systems, sent to you by email.",
    items: ["Capabilities and limits per irregularity", "Reference use cases", "User interface"],
    email: "Work email address",
    company: "Company (optional)",
    submit: "Request document",
    sending: "Sending…",
    privacyLead: "We use your details only to answer this request. See our",
    privacyLink: "privacy policy",
    privacyPath: "/privacy-policy",
    successTitle: "Thank you, your request has been sent.",
    successText: "We will send you the document by email shortly.",
    invalid: "Please enter a valid email address.",
    captcha: "Please confirm that you are not a robot.",
    error: "That did not work. Please try again or write to sales@iuna.ai.",
  },
  de: {
    weldTitle: "Erhalten Sie unser komplettes Capability-Dokument",
    weldText:
      "Die vollständige Bewertung in Anlehnung an ISO 5817 und ISO 10042 mit Beispielbildern zu jeder Unregelmäßigkeit, dazu Informationen zu Referenz-Anwendungsfällen und unserer Benutzeroberfläche.",
    assemblyTitle: "Erhalten Sie unsere Unterlagen",
    assemblyText:
      "Informationen zu Referenz-Anwendungsfällen, unserer Benutzeroberfläche und den Prüfmöglichkeiten unserer Systeme, per E-Mail an Sie.",
    items: ["Fähigkeiten und Grenzen je Unregelmäßigkeit", "Referenz-Anwendungsfälle", "Benutzeroberfläche"],
    email: "Geschäftliche E-Mail-Adresse",
    company: "Firma (optional)",
    submit: "Dokument anfordern",
    sending: "Wird gesendet…",
    privacyLead: "Wir verwenden Ihre Angaben nur, um diese Anfrage zu beantworten. Details in der",
    privacyLink: "Datenschutzerklärung",
    privacyPath: "/de/privacy-policy",
    successTitle: "Vielen Dank, Ihre Anfrage ist bei uns eingegangen.",
    successText: "Wir senden Ihnen das Dokument in Kürze per E-Mail zu.",
    invalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    captcha: "Bitte bestätigen Sie, dass Sie kein Roboter sind.",
    error: "Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an sales@iuna.ai.",
  },
}

interface CapabilityRequestProps {
  locale: Locale
  /** Name of the page the request comes from, included in the email to sales. */
  page: string
  variant: "weld" | "assembly"
}

export function CapabilityRequest({ locale, page, variant }: CapabilityRequestProps) {
  const t = copy[locale]
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [showCaptcha, setShowCaptcha] = useState(false)
  const [token, setToken] = useState<string | null>(null)
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")
  const [message, setMessage] = useState("")

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setShowCaptcha(true)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return setMessage(t.invalid)
    if (!token) return setMessage(t.captcha)

    setStatus("sending")
    setMessage("")
    try {
      const response = await fetch("/api/capability-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company, page, language: locale, recaptchaToken: token }),
      })
      if (!response.ok) throw new Error("Request failed")
      setStatus("done")
      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", { form: "capability_document", page })
      }
    } catch {
      setStatus("idle")
      setToken(null)
      setShowCaptcha(false)
      setMessage(t.error)
    }
  }

  const inputClass =
    "w-full rounded-md border border-gray-600 bg-gray-900 px-4 py-3 text-white placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"

  return (
    <section id="capability-document" className="scroll-mt-24 bg-gray-950 py-20 text-white">
      <div className="container grid items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <FileText className="h-10 w-10 text-primary" />
          <h2 className="mt-4 text-3xl font-bold tracking-tight">{variant === "weld" ? t.weldTitle : t.assemblyTitle}</h2>
          <p className="mt-4 text-lg text-gray-300">{variant === "weld" ? t.weldText : t.assemblyText}</p>
          <ul className="mt-6 space-y-2 text-gray-300">
            {(variant === "weld" ? t.items : t.items.slice(1)).map((item) => (
              <li key={item} className="flex items-center">
                <CheckCircle2 className="mr-3 h-5 w-5 flex-shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-gray-800 bg-gray-900/60 p-6 sm:p-8">
          {status === "done" ? (
            <div role="status" className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" />
              <p className="mt-4 text-xl font-semibold">{t.successTitle}</p>
              <p className="mt-2 text-gray-300">{t.successText}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="capability-email" className="mb-1 block text-sm font-medium text-gray-200">
                  {t.email}
                </label>
                <input
                  id="capability-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  onFocus={() => setShowCaptcha(true)}
                  placeholder="name@company.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="capability-company" className="mb-1 block text-sm font-medium text-gray-200">
                  {t.company}
                </label>
                <input
                  id="capability-company"
                  type="text"
                  name="company"
                  autoComplete="organization"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  className={inputClass}
                />
              </div>
              {showCaptcha && (
                <div className="min-h-[78px] overflow-hidden">
                  <ReCAPTCHA
                    sitekey={RECAPTCHA_SITE_KEY}
                    theme="dark"
                    hl={locale}
                    onChange={(value: string | null) => {
                      setToken(value)
                      if (value) setMessage("")
                    }}
                  />
                </div>
              )}
              {message && (
                <p role="alert" className="text-sm text-red-400">
                  {message}
                </p>
              )}
              <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
                {status === "sending" ? t.sending : t.submit}
              </Button>
              <p className="text-xs text-gray-400">
                {t.privacyLead}{" "}
                <Link href={t.privacyPath} className="underline hover:text-white">
                  {t.privacyLink}
                </Link>
                .
              </p>
            </form>
          )}
        </div>

        {variant === "weld" && <BudgetQuote locale={locale} page={page} tone="dark" className="lg:col-span-2" />}
      </div>
    </section>
  )
}
