import type { Locale } from "@/lib/seo"
import type { UseCaseBase } from "./types"

// Kept free of page copy so client components (navbar, language switcher) can import it cheaply.

/** Display order on the hub page and in the navigation. */
export const useCaseBases: UseCaseBase[] = [
  {
    id: "seat-structure",
    navLabels: { en: "Seat Structures", de: "Sitzstrukturen" },
    product: "weld-inspector",
    slugs: { en: "seat-structure-weld-inspection", de: "schweissnahtpruefung-sitzstruktur" },
    heroImage: "/images/seat-structure-mag-welding.jpg",
    gallery: ["/images/iuna-web-demo-seat-20250630-2.png", "/images/seat-structure-ui-2.png"],
    youtubeId: "sKVWE_th-1E",
    externalLinks: [{ text: "AWL", url: "https://awlautomation.com/solutions/ai-weld-inspection/" }],
    related: ["cross-car-beam", "bumper-beam", "body-in-white"],
  },
  {
    id: "cross-car-beam",
    navLabels: { en: "Cross Car Beams", de: "Cockpitträger" },
    product: "weld-inspector",
    slugs: { en: "cross-car-beam-weld-inspection", de: "schweissnahtpruefung-cockpittraeger" },
    heroImage: "/images/ccb-weld-inspection-spark.png",
    gallery: ["/images/ccb-weld-inspection-rendering.png", "/images/interface-weld-inspector-robot-mounted.jpg"],
    related: ["bumper-beam", "seat-structure", "body-in-white"],
  },
  {
    id: "bumper-beam",
    navLabels: { en: "Bumper Beams", de: "Stoßfängerquerträger" },
    product: "weld-inspector",
    slugs: { en: "bumper-beam-weld-inspection", de: "schweissnahtpruefung-stossfaengerquertraeger" },
    heroImage: "/images/bumper-beam-weld-inspection.svg",
    gallery: ["/images/weld-seam-measure-mm.jpg", "/images/interface-weld-inspector-complete-static.jpg"],
    related: ["cross-car-beam", "seat-structure", "body-in-white"],
  },
  {
    id: "excavator-cab",
    navLabels: { en: "Excavator Cabs", de: "Baggerkabinen" },
    product: "weld-inspector",
    slugs: { en: "excavator-cab-weld-inspection", de: "schweissnahtpruefung-baggerkabine" },
    heroImage: "/images/excavator-cab-weld-inspection.svg",
    gallery: ["/images/interface-weld-inspector-robot-mounted.jpg", "/images/weld-seam-measure-mm.jpg"],
    related: ["body-in-white", "cross-car-beam", "seat-structure"],
  },
  {
    id: "body-in-white",
    navLabels: { en: "Body in White", de: "Karosserie" },
    product: "weld-inspector",
    slugs: { en: "body-in-white-weld-inspection", de: "schweissnahtpruefung-karosserie" },
    heroImage: "/images/vehicle-body-inspection-audi-light-tunnel.png",
    gallery: ["/images/auto-scanner-v3-interface.jpeg", "/images/weld-seam-detection.png"],
    galleryCredits: ["Audi AG", null],
    imageCredit: "Audi AG",
    related: ["excavator-cab", "cross-car-beam", "dimensional-measurement"],
  },
  {
    id: "spot-weld",
    navLabels: { en: "Spot Welding", de: "Punktschweißen" },
    product: "weld-inspector",
    slugs: { en: "spot-weld-inspection", de: "schweisspunktpruefung" },
    heroImage: "/images/spot-weld-inspection.svg",
    gallery: [],
    related: ["body-in-white", "seat-structure", "cross-car-beam"],
  },
  {
    id: "presence-check",
    navLabels: { en: "Presence Check", de: "Anwesenheitskontrolle" },
    product: "assembly-inspector",
    slugs: { en: "presence-check-machine-vision", de: "anwesenheitskontrolle-montage" },
    heroImage: "/images/presence-check-rendering-camera-red.png",
    gallery: ["/images/presence-check.jpeg"],
    related: ["assembly-verification", "ocr", "dimensional-measurement"],
  },
  {
    id: "ocr",
    navLabels: { en: "OCR", de: "OCR" },
    product: "assembly-inspector",
    slugs: { en: "industrial-ocr", de: "ocr-industrie" },
    heroImage: "/images/ocr-example.jpeg",
    gallery: [],
    related: ["presence-check", "assembly-verification", "dimensional-measurement"],
  },
  {
    id: "dimensional-measurement",
    navLabels: { en: "Dimensional Measurement", de: "Maßprüfung" },
    product: "assembly-inspector",
    slugs: { en: "optical-dimensional-measurement", de: "optische-masspruefung" },
    heroImage: "/images/dimensional-measurement-rendering-measure-large.png",
    gallery: ["/images/dimensional-measurement-rendering-white-measure-scale.png", "/images/weld-seam-measure-mm.jpg"],
    related: ["assembly-verification", "presence-check", "body-in-white"],
  },
  {
    id: "assembly-verification",
    navLabels: { en: "Assembly Verification", de: "Montagekontrolle" },
    product: "assembly-inspector",
    slugs: { en: "ai-assembly-verification", de: "montagekontrolle-ki" },
    heroImage: "/images/cross_car_beam_solo.png",
    gallery: [],
    imageFit: "contain",
    related: ["presence-check", "dimensional-measurement", "ocr"],
  },
]

export const USE_CASES_PATH = "/use-cases"

/** Path of a use case page including the locale prefix, e.g. "/de/use-cases/ocr-industrie". */
export function useCasePath(base: UseCaseBase, locale: Locale): string {
  return `${locale === "de" ? "/de" : ""}${USE_CASES_PATH}/${base.slugs[locale]}`
}

/**
 * Maps a use case URL to the same page in the other language. Slugs differ per language,
 * so the language switcher cannot just add or strip the "/de" prefix on these pages.
 */
export function translateUseCasePath(pathname: string): string | undefined {
  const match = pathname.match(/^(\/de)?\/use-cases\/([^/]+)\/?$/)
  if (!match) return undefined
  const from: Locale = match[1] ? "de" : "en"
  const to: Locale = from === "de" ? "en" : "de"
  const base = useCaseBases.find((entry) => entry.slugs[from] === match[2])
  return base ? useCasePath(base, to) : undefined
}
