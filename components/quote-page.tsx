import { CheckCircle2 } from "lucide-react"
import { QuoteForm } from "@/components/quote-form"
import type { Locale } from "@/lib/seo"

const copy = {
  en: {
    title: "Request a budget quote for your weld inspection",
    text: "Tell us about your part, your welds and your cycle time. Based on your answers we prepare a budget quote and a proposed setup for your project.",
    points: ["Takes about 5 minutes", "Only 7 required fields, rough estimates are fine", "Add photos, drawings or CAD files directly"],
  },
  de: {
    title: "Budgetangebot für Ihre Schweißnahtprüfung anfragen",
    text: "Beschreiben Sie uns Ihr Bauteil, Ihre Schweißnähte und Ihre Taktzeit. Auf dieser Grundlage erstellen wir Ihnen ein Budgetangebot und einen Vorschlag für den Aufbau.",
    points: ["Dauert etwa 5 Minuten", "Nur 7 Pflichtfelder, grobe Schätzungen genügen", "Fotos, Zeichnungen oder CAD-Dateien direkt mitschicken"],
  },
}

/** Page with the online weld inspection questionnaire. Shared by the English and German route. */
export function QuotePage({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <main className="flex min-h-screen flex-col bg-gray-50">
      <section className="bg-gray-950 pb-12 pt-32 text-white md:pt-36">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">{t.title}</h1>
            <div className="mt-4 h-1 w-32 bg-primary"></div>
            <p className="mt-5 max-w-3xl text-lg text-gray-300">{t.text}</p>
            <ul className="mt-6 flex flex-col gap-2 text-sm text-gray-200 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {t.points.map((point) => (
                <li key={point} className="flex items-center">
                  <CheckCircle2 className="mr-2 h-4 w-4 flex-shrink-0 text-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="py-10 md:py-14">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <QuoteForm locale={locale} />
          </div>
        </div>
      </section>
    </main>
  )
}
