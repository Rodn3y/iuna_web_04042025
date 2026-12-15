import type { Locale } from "@/lib/seo"
import type { UseCaseProduct } from "./types"

/** Shared interface texts of the use case hub and detail pages. */
export const useCaseUi = {
  en: {
    home: "Home",
    hub: "Use Cases",
    hubPath: "/use-cases",
    homePath: "/",
    contactPath: "/contact",
    productsPath: "/products",
    steps: "How the inspection works",
    benefits: "Your benefits",
    examples: "Typical examples",
    gallery: "Insights",
    video: "Video: the inspection in operation",
    videoNote: "The video is loaded from YouTube when you press play.",
    faq: "Frequently asked questions",
    related: "Related use cases",
    allUseCases: "All use cases",
    readMore: "Learn more",
    productLead: "This use case is implemented with the",
    imageCredit: "Image source",
    ctaText:
      "Send us a few sample images or describe your part. We assess your use case and show you in a demo what the inspection looks like on your component.",
    ctaPrimary: "Request a demo",
    ctaSecondary: "Schedule a consultation",
  },
  de: {
    home: "Startseite",
    hub: "Anwendungsfälle",
    hubPath: "/de/use-cases",
    homePath: "/de",
    contactPath: "/de/contact",
    productsPath: "/de/products",
    steps: "So läuft die Prüfung ab",
    benefits: "Ihr Nutzen",
    examples: "Typische Beispiele",
    gallery: "Einblicke",
    video: "Video: die Prüfung im Betrieb",
    videoNote: "Das Video wird erst beim Abspielen von YouTube geladen.",
    faq: "Häufige Fragen",
    related: "Verwandte Anwendungsfälle",
    allUseCases: "Alle Anwendungsfälle",
    readMore: "Mehr erfahren",
    productLead: "Dieser Anwendungsfall wird umgesetzt mit dem",
    imageCredit: "Bildquelle",
    ctaText:
      "Schicken Sie uns ein paar Beispielbilder oder beschreiben Sie Ihr Bauteil. Wir bewerten Ihren Anwendungsfall und zeigen Ihnen in einer Demo, wie die Prüfung an Ihrem Bauteil aussieht.",
    ctaPrimary: "Demo anfragen",
    ctaSecondary: "Beratungstermin vereinbaren",
  },
} satisfies Record<Locale, Record<string, string>>

export const productNames: Record<UseCaseProduct, string> = {
  "weld-inspector": "IUNA AI Weld Inspector",
  "assembly-inspector": "IUNA AI Assembly Inspector",
}

/** Descriptive anchor texts for the links from the use case pages to the product pages. */
export const productAnchors: Record<Locale, Record<UseCaseProduct, string>> = {
  en: {
    "weld-inspector": "Automated weld inspection system: IUNA AI Weld Inspector",
    "assembly-inspector": "AI vision system for assembly inspection: IUNA AI Assembly Inspector",
  },
  de: {
    "weld-inspector": "Automatisierte Schweißnahtprüfung: IUNA AI Weld Inspector",
    "assembly-inspector": "KI-Vision-System für die Montageprüfung: IUNA AI Assembly Inspector",
  },
}
