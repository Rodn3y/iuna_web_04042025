import type { Locale } from "@/lib/seo"
import type { UseCase, UseCaseBase, UseCaseContent, UseCaseId } from "./types"
import { useCaseBases, useCasePath } from "./routes"
import { useCasesDe } from "./de"
import { useCasesEn } from "./en"

export type { UseCase, UseCaseId } from "./types"
export { useCaseBases, useCasePath, translateUseCasePath, USE_CASES_PATH } from "./routes"

const contents: Record<Locale, Record<UseCaseId, UseCaseContent>> = { en: useCasesEn, de: useCasesDe }

function build(base: UseCaseBase, locale: Locale): UseCase {
  return { ...base, ...contents[locale][base.id], slug: base.slugs[locale], path: useCasePath(base, locale) }
}

export function getUseCases(locale: Locale): UseCase[] {
  return useCaseBases.map((base) => build(base, locale))
}

export function getUseCaseBySlug(locale: Locale, slug: string): UseCase | undefined {
  const base = useCaseBases.find((entry) => entry.slugs[locale] === slug)
  return base ? build(base, locale) : undefined
}

export function getUseCaseById(locale: Locale, id: UseCaseId): UseCase {
  return build(useCaseBases.find((entry) => entry.id === id)!, locale)
}

