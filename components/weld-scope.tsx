import { Check, X } from "lucide-react"
import { ToleranceZoneSketch } from "@/components/tolerance-zone-sketch"
import type { Locale } from "@/lib/seo"
import { coveredIrregularities, notCovered, scopeCopy } from "@/lib/use-cases/weld-scope"

/** Inspection scope according to ISO 5817: table, tolerance zone sketch, ideal conditions and limits. */
export function WeldScope({ locale }: { locale: Locale }) {
  const copy = scopeCopy[locale]
  return (
    <section className="bg-white py-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">{copy.title}</h2>
        <p className="mt-6 max-w-4xl text-lg text-gray-600">{copy.intro}</p>
        <div className="mt-8 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">{copy.colIso}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{copy.colName}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{copy.colChecked}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{copy.colLimit}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {coveredIrregularities.map((item) => (
                <tr key={item.name.en} className="even:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500">{item.iso ?? copy.noIso}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{item.name[locale]}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-900">
                    <span className="inline-flex items-center">
                      <Check className="mr-1.5 h-4 w-4 text-green-600" />
                      {copy.yes}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{item.limit[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid items-center gap-8 rounded-lg border border-gray-200 bg-gray-50 p-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ToleranceZoneSketch locale={locale} />
          </div>
          <p className="text-sm text-gray-600 lg:col-span-2">{copy.toleranceNote}</p>
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{copy.assumptionsTitle}</h3>
            <ul className="mt-4 space-y-3">
              {copy.assumptions.map((text) => (
                <li key={text} className="flex items-start">
                  <Check className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                  <span className="ml-3 text-gray-600">{text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-gray-600">{copy.assumptionsNote}</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{copy.notCoveredTitle}</h3>
            <p className="mt-4 text-gray-600">{copy.notCoveredIntro}</p>
            <ul className="mt-4 space-y-3">
              {notCovered[locale].map((text) => (
                <li key={text} className="flex items-start">
                  <X className="mt-1 h-4 w-4 flex-shrink-0 text-gray-400" />
                  <span className="ml-3 text-gray-600">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
