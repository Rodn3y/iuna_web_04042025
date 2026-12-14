import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, ChevronRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CapabilityRequest } from "@/components/capability-request"
import { JsonLd } from "@/components/json-ld"
import { ToleranceZoneSketch } from "@/components/tolerance-zone-sketch"
import { YouTubeLite } from "@/components/youtube-lite"
import type { Locale } from "@/lib/seo"
import { SITE_URL, absoluteUrl } from "@/lib/site"
import { getUseCaseById, type UseCase } from "@/lib/use-cases"
import { productNames, useCaseUi } from "@/lib/use-cases/ui"
import { coveredIrregularities, notCovered, scopeCopy } from "@/lib/use-cases/weld-scope"

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="mt-6 space-y-4 text-lg text-gray-600">
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  )
}

function WeldScope({ locale }: { locale: Locale }) {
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

export function UseCasePage({ useCase, locale }: { useCase: UseCase; locale: Locale }) {
  const ui = useCaseUi[locale]
  const productName = productNames[useCase.product]
  const productPath = `${ui.productsPath}/${useCase.product}`
  const pageUrl = absoluteUrl(useCase.path)
  const contain = useCase.imageFit === "contain"
  const related = useCase.related.map((id) => getUseCaseById(locale, id))

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ui.home, item: absoluteUrl(ui.homePath) },
      { "@type": "ListItem", position: 2, name: ui.hub, item: absoluteUrl(ui.hubPath) },
      { "@type": "ListItem", position: 3, name: useCase.cardTitle, item: pageUrl },
    ],
  }
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: useCase.h1,
    serviceType: useCase.serviceType,
    description: useCase.metaDescription,
    url: pageUrl,
    image: absoluteUrl(useCase.heroImage),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Worldwide",
    inLanguage: locale,
  }
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: useCase.faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  }

  return (
    <main className="flex min-h-screen flex-col">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd} />

      {/* Hero */}
      <section className="bg-gray-950 pb-16 pt-36 text-white">
        <div className="container px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1 text-sm text-gray-400">
            <Link href={ui.homePath} className="hover:text-white">
              {ui.home}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href={ui.hubPath} className="hover:text-white">
              {ui.hub}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-200">{useCase.navLabels[locale]}</span>
          </nav>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">{productName}</p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{useCase.h1}</h1>
              <div className="mt-6 h-1 w-32 bg-primary"></div>
              <p className="mt-6 text-lg text-gray-300">{useCase.intro}</p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href={`${ui.contactPath}#contact-form`}>{ui.ctaPrimary}</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white bg-transparent text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href={`${ui.contactPath}#schedule-consultation`}>{ui.ctaSecondary}</Link>
                </Button>
              </div>
            </div>
            <div>
              <div
                className={`relative aspect-video overflow-hidden rounded-lg shadow-2xl ${contain ? "bg-gray-100" : "bg-gray-900"}`}
              >
                <Image
                  src={useCase.heroImage}
                  alt={useCase.heroAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  unoptimized={useCase.heroImage.endsWith(".svg")}
                  className={contain ? "object-contain p-4" : "object-cover"}
                />
              </div>
              {useCase.imageCredit && (
                <p className="mt-2 text-sm italic text-gray-400">
                  ({ui.imageCredit}: {useCase.imageCredit})
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Challenge and solution */}
      <section className="bg-white py-20">
        <div className="container grid gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">{useCase.challengeTitle}</h2>
            <Paragraphs items={useCase.challenge} />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">{useCase.solutionTitle}</h2>
            <Paragraphs items={useCase.solution} />
            {useCase.reference && (
              <p className="mt-6 text-gray-600">
                {useCase.reference.lead}{" "}
                <a
                  href={useCase.reference.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:underline"
                >
                  {useCase.reference.label}
                </a>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Process and benefits */}
      <section className="bg-gray-50 py-20">
        <div className="container grid gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">{ui.steps}</h2>
            <ol className="mt-8 space-y-5">
              {useCase.steps.map((step, index) => (
                <li key={step} className="flex items-start">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="ml-4 pt-1 text-gray-600">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">{ui.benefits}</h2>
            <ul className="mt-8 space-y-4">
              {useCase.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start">
                  <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gray-200">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="ml-3 text-gray-600">{benefit}</span>
                </li>
              ))}
            </ul>
            {useCase.examples && (
              <>
                <h3 className="mt-10 text-xl font-semibold text-gray-900">{ui.examples}</h3>
                <p className="mt-3 text-gray-600">{useCase.examples}</p>
              </>
            )}
          </div>
        </div>
      </section>

      {useCase.product === "weld-inspector" && <WeldScope locale={locale} />}

      <CapabilityRequest
        locale={locale}
        page={useCase.cardTitle}
        variant={useCase.product === "weld-inspector" ? "weld" : "assembly"}
      />

      {/* Video and gallery */}
      {(useCase.youtubeId || useCase.gallery.length > 0) && (
        <section className={`${useCase.product === "weld-inspector" ? "bg-gray-50" : "bg-white"} py-20`}>
          <div className="container px-4 sm:px-6 lg:px-8">
            {useCase.youtubeId && (
              <div className="mx-auto mb-16 max-w-4xl">
                <h2 className="mb-8 text-3xl font-bold tracking-tight text-gray-900">{ui.video}</h2>
                <YouTubeLite videoId={useCase.youtubeId} title={useCase.h1} consentNote={ui.videoNote} poster={useCase.heroImage} />
              </div>
            )}
            {useCase.gallery.length > 0 && (
              <>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">{ui.gallery}</h2>
                <div className={`mt-8 grid gap-8 ${useCase.gallery.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-4xl"}`}>
                  {useCase.gallery.map((src, index) => (
                    <figure key={src}>
                      <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-900 shadow-lg">
                        <Image
                          src={src}
                          alt={useCase.galleryAlts[index] ?? useCase.heroAlt}
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-contain"
                        />
                      </div>
                      <figcaption className="mt-3 text-sm text-gray-500">
                        {useCase.galleryAlts[index] ?? useCase.heroAlt}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className={`${useCase.product === "weld-inspector" ? "bg-white" : "bg-gray-50"} py-20`}>
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">{ui.faq}</h2>
            <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
              {useCase.faq.map((entry) => (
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

      {/* Product and related use cases */}
      <section className={`${useCase.product === "weld-inspector" ? "bg-gray-50" : "bg-white"} py-20`}>
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
            <p className="text-lg text-gray-700">
              {ui.productLead} <span className="font-semibold text-gray-900">{productName}</span>.
            </p>
            <Link href={productPath} className="inline-flex items-center font-semibold text-primary hover:underline">
              {ui.productLink}: {productName} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <h2 className="mt-16 text-3xl font-bold tracking-tight text-gray-900">{ui.related}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={item.path}
                className="group rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary">{item.cardTitle}</h3>
                <p className="mt-2 text-sm text-gray-600">{item.cardTeaser}</p>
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

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{useCase.ctaTitle}</h2>
            <p className="mt-4 text-xl text-white/90">{ui.ctaText}</p>
            <div className="mt-10 flex flex-col justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Link href={`${ui.contactPath}#contact-form`}>
                <Button size="lg" variant="secondary">
                  {ui.ctaPrimary}
                </Button>
              </Link>
              <Link href={`${ui.contactPath}#schedule-consultation`}>
                <Button size="lg" variant="outline" className="border-gray-300 bg-gray-200 text-gray-900 hover:bg-gray-300">
                  {ui.ctaSecondary}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
