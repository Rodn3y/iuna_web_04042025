import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { UseCasePage } from "@/components/use-case-page"
import { pageMetadata } from "@/lib/seo"
import { getUseCaseBySlug, useCaseBases, useCasePath } from "@/lib/use-cases"

const locale = "de" as const

export const dynamicParams = false

export function generateStaticParams() {
  return useCaseBases.map((base) => ({ slug: base.slugs[locale] }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const useCase = getUseCaseBySlug(locale, params.slug)
  if (!useCase) return {}
  return pageMetadata({
    path: useCase.path,
    locale,
    title: useCase.metaTitle,
    description: useCase.metaDescription,
    localizedPaths: { en: useCasePath(useCase, "en"), de: useCasePath(useCase, "de") },
    image: useCase.heroImage,
  })
}

export default function Page({ params }: { params: { slug: string } }) {
  const useCase = getUseCaseBySlug(locale, params.slug)
  if (!useCase) notFound()
  return <UseCasePage useCase={useCase} locale={locale} />
}
