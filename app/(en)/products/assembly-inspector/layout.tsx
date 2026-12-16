import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: "/products/assembly-inspector",
  locale: "en",
  title: "Automated Assembly Inspection with AI | IUNA Assembly Inspector",
  description:
    "Automated assembly inspection with AI: the IUNA Assembly Inspector is a complete system with cameras, software and AI models from one source for presence checks, measurement, OCR and codes.",
})

export default function AssemblyInspectorLayout({ children }: { children: React.ReactNode }) {
  return children
}
