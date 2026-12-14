"use client"

import { ClipboardList, Download, Mail, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/seo"

/** Pre-project questionnaire for weld inspection. Only available in English for now. */
export const QUESTIONNAIRE_PATH = "/documents/IUNA_AI_Weld_Inspection_Questionnaire_EN.pdf"
/** Mutual NDA template as an editable Word file. Only available in English for now. */
export const NDA_PATH = "/documents/IUNA_AI_Mutual_NDA_EN.docx"

const copy = {
  en: {
    title: "Request a budget quote",
    text: "Download our weld inspection questionnaire, fill it in digitally or by hand and send it to us with a few photos of your part. Rough estimates are fine. Based on your answers we prepare a budget quote and a proposed setup for your project.",
    download: "Download questionnaire",
    fileNote: "PDF, 3 pages",
    sendLead: "Send the completed questionnaire to",
    mailSubject: "Weld inspection questionnaire",
    ndaLead: "No confidential data is needed for the budget quote. Want an NDA before you share drawings or CAD? Send us yours, or",
    ndaLink: "download our NDA template",
    ndaNote: "(Word)",
  },
  de: {
    title: "Budgetangebot anfordern",
    text: "Laden Sie unseren Fragebogen zur Schweißnahtprüfung herunter, füllen Sie ihn digital oder von Hand aus und schicken Sie ihn uns mit ein paar Fotos Ihres Bauteils. Grobe Schätzungen genügen. Auf dieser Grundlage erstellen wir Ihnen ein Budgetangebot und einen Vorschlag für den Aufbau.",
    download: "Fragebogen herunterladen",
    fileNote: "PDF, 3 Seiten, derzeit nur auf Englisch",
    sendLead: "Den ausgefüllten Fragebogen senden Sie an",
    mailSubject: "Fragebogen Schweißnahtprüfung",
    ndaLead:
      "Für das Budgetangebot brauchen wir keine vertraulichen Daten. Sie möchten vor dem Versand von Zeichnungen oder CAD eine NDA? Senden Sie uns Ihre, oder",
    ndaLink: "laden Sie unsere NDA-Vorlage herunter",
    ndaNote: "(Word, Englisch)",
  },
}

const heroLabel = { en: "Request a budget quote", de: "Budgetangebot anfordern" }

function trackDownload(page: string, file: "questionnaire" | "nda") {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "file_download", {
      file_name: (file === "nda" ? NDA_PATH : QUESTIONNAIRE_PATH).split("/").pop(),
      form: file === "nda" ? "nda_template" : "budget_quote_questionnaire",
      page,
    })
  }
}

interface BudgetQuoteProps {
  locale: Locale
  /** Name of the page, sent with the analytics event. */
  page: string
  /** "light" for white sections, "dark" for the dark capability section. */
  tone?: "light" | "dark"
  className?: string
}

/** Block that offers the weld inspection questionnaire as a free download. */
export function BudgetQuote({ locale, page, tone = "light", className = "" }: BudgetQuoteProps) {
  const t = copy[locale]
  const dark = tone === "dark"
  const mailto = `mailto:sales@iuna.ai?subject=${encodeURIComponent(t.mailSubject)}`

  return (
    <div
      id="budget-quote"
      className={`scroll-mt-28 rounded-lg border p-6 sm:p-8 ${
        dark ? "border-gray-800 bg-gray-900/60 text-white" : "border-primary/30 bg-primary/5 text-gray-900"
      } ${className}`}
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-4">
          <ClipboardList className="h-10 w-10 flex-shrink-0 text-primary" />
          <div>
            <h3 className="text-2xl font-bold tracking-tight">{t.title}</h3>
            <p className={`mt-2 max-w-3xl ${dark ? "text-gray-300" : "text-gray-600"}`}>{t.text}</p>
            <p className={`mt-3 flex flex-wrap items-center gap-1 text-sm ${dark ? "text-gray-400" : "text-gray-500"}`}>
              <Mail className="mr-1 h-4 w-4" />
              {t.sendLead}
              <a href={mailto} className={`font-semibold underline ${dark ? "text-white" : "text-gray-900"} hover:text-primary`}>
                sales@iuna.ai
              </a>
            </p>
            <p className={`mt-2 flex items-start text-sm ${dark ? "text-gray-400" : "text-gray-500"}`}>
              <ShieldCheck className="mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>
                {t.ndaLead}{" "}
                <a
                  href={NDA_PATH}
                  download
                  onClick={() => trackDownload(page, "nda")}
                  className={`font-semibold underline ${dark ? "text-white" : "text-gray-900"} hover:text-primary`}
                >
                  {t.ndaLink}
                </a>{" "}
                {t.ndaNote}.
              </span>
            </p>
          </div>
        </div>
        <div className="flex flex-shrink-0 flex-col items-start gap-2 md:items-end">
          <Button size="lg" asChild>
            <a href={QUESTIONNAIRE_PATH} download onClick={() => trackDownload(page, "questionnaire")}>
              <Download className="mr-2 h-5 w-5" />
              {t.download}
            </a>
          </Button>
          <span className={`text-xs ${dark ? "text-gray-400" : "text-gray-500"}`}>{t.fileNote}</span>
        </div>
      </div>
    </div>
  )
}

/** Hero button that jumps to the budget quote block on the same page. */
export function BudgetQuoteHeroButton({ locale }: { locale: Locale }) {
  return (
    <Button size="lg" className="mt-8 bg-primary hover:bg-primary/90" asChild>
      <a href="#budget-quote">
        <ClipboardList className="mr-2 h-5 w-5" />
        {heroLabel[locale]}
      </a>
    </Button>
  )
}
