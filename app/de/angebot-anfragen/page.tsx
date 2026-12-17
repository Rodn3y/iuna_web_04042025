import { QuotePage } from "@/components/quote-page"
import { QUOTE_PATHS } from "@/lib/quote-form"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: QUOTE_PATHS.en,
  localizedPaths: QUOTE_PATHS,
  locale: "de",
  title: "Budgetangebot für automatisierte Schweißnahtprüfung anfragen | IUNA AI",
  description:
    "Füllen Sie unseren Fragebogen zur Schweißnahtprüfung online aus: Bauteil, Nähte, Taktzeit und zu erkennende Fehler. Sie erhalten ein Budgetangebot und einen Vorschlag für den Aufbau.",
})

export default function AngebotAnfragenPage() {
  return <QuotePage locale="de" />
}
