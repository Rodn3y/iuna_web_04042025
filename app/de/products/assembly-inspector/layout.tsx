import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: "/products/assembly-inspector",
  locale: "de",
  title: "Automatisierte Montagekontrolle mit KI | IUNA Assembly Inspector",
  description:
    "Automatisierte Montagekontrolle mit KI: Der IUNA Assembly Inspector ist ein Komplettsystem aus Kameras, Software und KI-Modellen aus einer Hand für Anwesenheit, Maße, OCR und Codes.",
})

export default function AssemblyInspectorLayout({ children }: { children: React.ReactNode }) {
  return children
}
