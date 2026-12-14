import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Locale } from "@/lib/seo"
import { getUseCases } from "@/lib/use-cases"
import type { UseCaseProduct } from "@/lib/use-cases/types"
import { useCaseUi } from "@/lib/use-cases/ui"

const titles: Record<Locale, string> = {
  en: "Use cases in practice",
  de: "Anwendungsfälle aus der Praxis",
}

/** Links from the home and product pages to the use case detail pages. */
export function UseCaseLinks({ locale, product }: { locale: Locale; product?: UseCaseProduct }) {
  const ui = useCaseUi[locale]
  const useCases = getUseCases(locale).filter((useCase) => !product || useCase.product === product)

  return (
    <section className="bg-white py-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">{titles[locale]}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((useCase) => (
            <Link
              key={useCase.id}
              href={useCase.path}
              className="group rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary">{useCase.cardTitle}</h3>
              <p className="mt-2 text-sm text-gray-600">{useCase.cardTeaser}</p>
              <span className="mt-4 inline-flex items-center text-sm font-semibold text-primary">
                {ui.readMore} <ArrowRight className="ml-1 h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-8">
          <Link href={ui.hubPath} className="inline-flex items-center font-semibold text-primary hover:underline">
            {ui.allUseCases} <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </p>
      </div>
    </section>
  )
}
