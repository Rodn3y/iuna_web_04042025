import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/products/weld-inspector",
    locale: "en",
    title: "Automated Weld Inspection System | IUNA Weld Inspector",
    description:
      "Automated weld inspection with AI: the IUNA Weld Inspector is a turnkey camera-based weld inspection system with hardware and software, evaluating welds inline according to ISO 5817.",
  }),
  keywords: [
    "automated weld inspection",
    "automated weld inspection system",
    "weld inspection system",
    "automated visual weld inspection",
    "weld seam inspection system",
    "AI weld inspection",
    "AI weld inspector",
    "optical weld inspection",
    "ISO 5817",
    "weld seam scanner",
    "visual weld inspection",
    "weld quality control",
  ],
}

export default function WeldInspectorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
