import type { Locale } from "@/lib/seo"

export type UseCaseId =
  | "seat-structure"
  | "cross-car-beam"
  | "bumper-beam"
  | "excavator-cab"
  | "body-in-white"
  | "spot-weld"
  | "presence-check"
  | "ocr"
  | "dimensional-measurement"
  | "assembly-verification"

export type UseCaseProduct = "weld-inspector" | "assembly-inspector"

/** Language-neutral facts about a use case: product, images, video and related pages. */
export interface UseCaseBase {
  id: UseCaseId
  product: UseCaseProduct
  slugs: Record<Locale, string>
  /** Short name for menus. */
  navLabels: Record<Locale, string>
  heroImage: string
  /** Extra images shown in the gallery, in the same order as `galleryAlts` in the content. */
  gallery: string[]
  /** Image source per gallery image, same order as `gallery`; null where no credit is needed. */
  galleryCredits?: (string | null)[]
  /** How the hero image is fitted: photos cover the area, renderings are contained. */
  imageFit?: "cover" | "contain"
  imageCredit?: string
  youtubeId?: string
  /** Names in the challenge and solution text that link to an external page (first mention only), e.g. partners. */
  externalLinks?: { text: string; url: string }[]
  related: UseCaseId[]
}

/** Translated copy of one use case page. */
export interface UseCaseContent {
  cardTitle: string
  cardTeaser: string
  metaTitle: string
  metaDescription: string
  serviceType: string
  h1: string
  intro: string
  heroAlt: string
  galleryAlts: string[]
  challengeTitle: string
  challenge: string[]
  solutionTitle: string
  solution: string[]
  steps: string[]
  benefits: string[]
  examples?: string
  /** External article that documents the project, linked below the solution text. */
  reference?: { lead: string; label: string; url: string }
  faq: { question: string; answer: string }[]
  ctaTitle: string
}

export type UseCase = UseCaseBase & UseCaseContent & { slug: string; path: string }
