import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/products/weld-inspector",
    locale: "de",
    title: "Automatisierte Schweißnahtprüfung mit KI | IUNA Weld Inspector",
    description:
      "Automatisierte Schweißnahtprüfung mit KI: Komplettsystem aus Kameras, Software und vortrainierten KI-Modellen aus einer Hand, Inbetriebnahme durch IUNA oder Integrationspartner. Schweißnahtkontrolle nach ISO 5817.",
  }),
  keywords: [
    "automatisierte Schweißnahtprüfung",
    "Schweißnahtkontrolle",
    "optische Schweißnahtkontrolle",
    "Schweißnahtkontrolle mit Kamera",
    "KI Schweißnahtprüfung",
    "optische Schweißnahtprüfung",
    "ISO 5817",
    "Schweißnahtscanner",
    "visuelle Schweißnahtprüfung",
    "Schweißqualitätskontrolle",
  ],
}

export default function WeldInspectorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
