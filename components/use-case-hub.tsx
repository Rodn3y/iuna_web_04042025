import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/json-ld"
import LogoCarousel from "@/components/logo-carousel"
import type { Locale } from "@/lib/seo"
import { absoluteUrl } from "@/lib/site"
import { getUseCases, type UseCase } from "@/lib/use-cases"
import { useCaseUi } from "@/lib/use-cases/ui"

export const hubCopy = {
  en: {
    metaTitle: "AI Vision Inspection: Use Cases in Manufacturing | IUNA AI",
    metaDescription:
      "10 real-world examples: weld seam inspection on seat structures, cross car beams, bumper beams, cabs and car bodies, spot welds, presence check and OCR.",
    h1: "Use cases for AI vision inspection in manufacturing",
    lead: "Ten examples from production: what is inspected, how the system is set up and what it delivers.",
    heroAlt: "AI vision systems inspecting parts in automotive manufacturing",
    intro: [
      "IUNA AI vision systems inspect weld seams and assemblies directly in the production line. Each use case below has its own page with the challenge, the setup, the inspection process and answers to frequent questions.",
      "Weld seams are inspected with the IUNA AI Weld Inspector, assembly features with the IUNA AI Assembly Inspector. Both combine industrial cameras, deep learning and rule-based algorithms and are delivered as a turnkey solution.",
    ],
    weldTitle: "Weld seam inspection",
    weldText: "Automated visual inspection of MIG, MAG and laser weld seams according to DIN EN ISO 5817, with the",
    assemblyTitle: "Assembly and feature inspection",
    assemblyText: "Presence, position, markings and dimensions, checked in a single inspection cycle with the",
    trustTitle: "Trusted by OEMs and Tier 1 suppliers",
    trustText: "Our camera partner Basler describes the weld inspection in a customer story.",
    trustLink: "Read the Basler customer story",
    trustUrl: "https://www.baslerweb.com/en/use-cases/iuna-ai-systems/",
    ctaTitle: "Your use case is not listed?",
  },
  de: {
    metaTitle: "KI-Bildverarbeitung: Anwendungsfälle in der Fertigung | IUNA AI",
    metaDescription:
      "10 Praxisbeispiele: Schweißnahtprüfung an Sitzstruktur, Cockpitträger, Stoßfängerquerträger, Kabine und Karosserie, Schweißpunkte, Anwesenheitskontrolle und OCR.",
    h1: "Anwendungsfälle für KI-Bildverarbeitung in der Fertigung",
    lead: "Zehn Beispiele aus der Produktion: was geprüft wird, wie das System aufgebaut ist und was es bringt.",
    heroAlt: "KI-Bildverarbeitung prüft Bauteile in der Automobilfertigung",
    intro: [
      "Die Vision-Systeme von IUNA AI prüfen Schweißnähte und Baugruppen direkt in der Produktionslinie. Jeder Anwendungsfall hat eine eigene Seite mit Herausforderung, Aufbau, Prüfablauf und Antworten auf häufige Fragen.",
      "Schweißnähte prüft der IUNA AI Weld Inspector, Montagemerkmale der IUNA AI Assembly Inspector. Beide kombinieren Industriekameras, Deep Learning und regelbasierte Algorithmen und werden als schlüsselfertige Lösung geliefert.",
    ],
    weldTitle: "Schweißnahtprüfung",
    weldText: "Automatische Sichtprüfung von MIG-, MAG- und Laserschweißnähten nach DIN EN ISO 5817, mit dem",
    assemblyTitle: "Montage- und Merkmalsprüfung",
    assemblyText: "Anwesenheit, Lage, Kennzeichnung und Maße, geprüft in einem einzigen Prüfzyklus mit dem",
    trustTitle: "Im Einsatz bei OEMs und Tier-1-Zulieferern",
    trustText: "Unser Kamerapartner Basler beschreibt die Schweißnahtprüfung in einer Customer Story.",
    trustLink: "Zur Basler Customer Story",
    trustUrl: "https://www.baslerweb.com/de-de/use-cases/iuna-ai-systems/",
    ctaTitle: "Ihr Anwendungsfall ist nicht dabei?",
  },
} satisfies Record<Locale, Record<string, string | string[]>>

function Card({ useCase, readMore }: { useCase: UseCase; readMore: string }) {
  const contain = useCase.imageFit === "contain"
  return (
    <Link
      href={useCase.path}
      className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className={`relative aspect-video ${contain ? "bg-gray-100" : "bg-gray-900"}`}>
        <Image
          src={useCase.heroImage}
          alt={useCase.heroAlt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          unoptimized={useCase.heroImage.endsWith(".svg")}
          className={contain ? "object-contain p-3" : "object-cover"}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary">{useCase.cardTitle}</h3>
        <p className="mt-2 flex-1 text-sm text-gray-600">{useCase.cardTeaser}</p>
        <span className="mt-4 inline-flex items-center text-sm font-semibold text-primary">
          {readMore} <ArrowRight className="ml-1 h-4 w-4" />
        </span>
      </div>
    </Link>
  )
}

export function UseCaseHub({ locale }: { locale: Locale }) {
  const copy = hubCopy[locale]
  const ui = useCaseUi[locale]
  const useCases = getUseCases(locale)
  const groups = [
    { product: "weld-inspector", name: "IUNA AI Weld Inspector", title: copy.weldTitle, text: copy.weldText, bg: "bg-gray-50" },
    {
      product: "assembly-inspector",
      name: "IUNA AI Assembly Inspector",
      title: copy.assemblyTitle,
      text: copy.assemblyText,
      bg: "bg-white",
    },
  ] as const

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: copy.h1,
    description: copy.metaDescription,
    url: absoluteUrl(ui.hubPath),
    inLanguage: locale,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: useCases.map((useCase, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: useCase.cardTitle,
        url: absoluteUrl(useCase.path),
      })),
    },
  }

  return (
    <main className="flex min-h-screen flex-col">
      <JsonLd data={collectionLd} />

      {/* Hero Section */}
      <section className="relative h-[60vh] w-full">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/auto-scanner-quality-assurance.jpeg"
            alt={copy.heroAlt}
            fill
            className="object-cover brightness-[0.4]"
            priority
          />
        </div>
        <div className="container relative z-10 flex h-full flex-col justify-center px-4 pt-24 sm:px-6 lg:px-8">
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">{copy.h1}</h1>
          <div className="mt-4 h-1 w-32 bg-primary md:mt-6 md:w-48"></div>
          <p className="mt-6 max-w-2xl text-xl text-gray-200 sm:text-2xl">{copy.lead}</p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4 text-lg text-gray-600">
            {copy.intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      {groups.map((group) => (
        <section key={group.product} className={`${group.bg} py-20`}>
          <div className="container px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">{group.title}</h2>
            <p className="mt-4 max-w-3xl text-lg text-gray-600">
              {group.text}{" "}
              <Link href={`${ui.productsPath}/${group.product}`} className="font-semibold text-primary hover:underline">
                {group.name}
              </Link>
              .
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {useCases
                .filter((useCase) => useCase.product === group.product)
                .map((useCase) => (
                  <Card key={useCase.id} useCase={useCase} readMore={ui.readMore} />
                ))}
            </div>
          </div>
        </section>
      ))}

      {/* Trust */}
      <section className="bg-gray-900 py-16 text-white">
        <div className="container px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{copy.trustTitle}</h2>
          <div className="mt-10">
            <LogoCarousel />
          </div>
          <p className="mt-10 text-gray-300">
            {copy.trustText}{" "}
            <a
              href={copy.trustUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline hover:text-primary"
            >
              {copy.trustLink}
            </a>
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{copy.ctaTitle}</h2>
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
