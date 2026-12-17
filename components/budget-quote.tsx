"use client"

import Link from "next/link"
import { ArrowRight, ClipboardList, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/seo"
import { QUOTE_PATHS } from "@/lib/quote-form"

/** Pre-project questionnaire for weld inspection. Only available in English for now. */
export const QUESTIONNAIRE_PATH = "/documents/IUNA_AI_Weld_Inspection_Questionnaire_EN.pdf"
/** Mutual NDA template as an editable Word file. Linked from inside the questionnaire PDF, not from the pages. */
export const NDA_PATH = "/documents/IUNA_AI_Mutual_NDA_EN.docx"

const copy = {
  en: {
    title: "Request a budget quote",
    text: "Fill in our weld inspection questionnaire online and add a few photos of your part. It takes about 5 minutes and rough estimates are fine. Based on your answers we prepare a budget quote and a proposed setup for your project.",
    online: "Fill in online",
    download: "or download as PDF",
    fileNote: "(3 pages)",
  },
  de: {
    title: "Budgetangebot anfordern",
    text: "Füllen Sie unseren Fragebogen zur Schweißnahtprüfung online aus und schicken Sie ein paar Fotos Ihres Bauteils mit. Das dauert etwa 5 Minuten, grobe Schätzungen genügen. Auf dieser Grundlage erstellen wir Ihnen ein Budgetangebot und einen Vorschlag für den Aufbau.",
    online: "Online ausfüllen",
    download: "oder als PDF herunterladen",
    fileNote: "(3 Seiten, englisch)",
  },
}

const heroLabel = { en: "Request a budget quote", de: "Budgetangebot anfordern" }

function trackDownload(page: string) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "file_download", {
      file_name: QUESTIONNAIRE_PATH.split("/").pop(),
      form: "budget_quote_questionnaire",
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

/** Block that leads to the online questionnaire, with the PDF as a secondary download. */
export function BudgetQuote({ locale, page, tone = "light", className = "" }: BudgetQuoteProps) {
  const t = copy[locale]
  const dark = tone === "dark"
  const href = `${QUOTE_PATHS[locale]}?from=${encodeURIComponent(page)}`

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
          </div>
        </div>
        <div className="flex flex-shrink-0 flex-col items-start gap-2 md:items-end">
          <Button size="lg" asChild>
            <Link href={href}>
              {t.online}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <a
            href={QUESTIONNAIRE_PATH}
            download
            onClick={() => trackDownload(page)}
            className={`text-sm underline ${dark ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-gray-900"}`}
          >
            {t.download} {t.fileNote}
          </a>
        </div>
      </div>
    </div>
  )
}

const heroCapabilityLabel = { en: "Get the capability document", de: "Capability-Dokument anfordern" }

/** Hero buttons that lead to the online questionnaire and jump to the capability document form. */
export function BudgetQuoteHeroButtons({ locale }: { locale: Locale }) {
  return (
    <div className="mt-8 flex flex-wrap gap-4">
      <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
        <Link href={`${QUOTE_PATHS[locale]}?from=${encodeURIComponent("Weld Inspector (hero)")}`}>
          <ClipboardList className="mr-2 h-5 w-5" />
          {heroLabel[locale]}
        </Link>
      </Button>
      <Button size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-gray-900" asChild>
        <a href="#capability-document">
          <FileText className="mr-2 h-5 w-5" />
          {heroCapabilityLabel[locale]}
        </a>
      </Button>
    </div>
  )
}
