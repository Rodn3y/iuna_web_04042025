import { ChevronRight } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import type { Locale } from "@/lib/seo"
import { productFaq } from "@/lib/product-faq"

/** Visible FAQ of a product page plus matching FAQPage structured data. */
export function ProductFaq({ locale, product }: { locale: Locale; product: keyof typeof productFaq }) {
  const { title, entries } = productFaq[product][locale]
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  }

  return (
    <section className="border-b border-gray-100 bg-white py-20">
      <JsonLd data={faqLd} />
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">{title}</h2>
          <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
            {entries.map((entry) => (
              <details key={entry.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                  {entry.question}
                  <ChevronRight className="h-5 w-5 flex-shrink-0 text-primary transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-3 text-gray-600">{entry.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
