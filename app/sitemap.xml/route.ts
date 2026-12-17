import { NextResponse } from "next/server"
import { SITE_URL } from "@/lib/site"
import { useCaseBases, useCasePath } from "@/lib/use-cases/routes"
import { QUOTE_PATHS } from "@/lib/quote-form"

export const dynamic = "force-static"

const BASE_URL = SITE_URL

// Paths that exist in BOTH English and German. Each produces an en + de entry
// with reciprocal hreflang alternates.
const bilingualPaths = [
  "/",
  "/company",
  "/use-cases",
  "/news",
  "/careers",
  "/contact",
  "/imprint",
  "/privacy-policy",
  "/gtc",
  "/products/weld-inspector",
  "/products/assembly-inspector",
]

// Google ignores <lastmod> when it changes on every crawl, so use the date of the
// last real content change instead of the current date.
const LAST_MODIFIED = "2026-12-14"

interface Entry {
  loc: string
  alternates: { hreflang: string; href: string }[]
}

function buildEntries(): Entry[] {
  const entries: Entry[] = []

  for (const path of bilingualPaths) {
    const enUrl = `${BASE_URL}${path === "/" ? "" : path}`
    const deUrl = `${BASE_URL}/de${path === "/" ? "" : path}`
    const alternates = [
      { hreflang: "en", href: enUrl },
      { hreflang: "de", href: deUrl },
      { hreflang: "x-default", href: enUrl },
    ]
    entries.push({ loc: enUrl, alternates })
    entries.push({ loc: deUrl, alternates })
  }

  // Use case pages have translated slugs, so both URLs are listed explicitly.
  for (const base of useCaseBases) {
    const enUrl = `${BASE_URL}${useCasePath(base, "en")}`
    const deUrl = `${BASE_URL}${useCasePath(base, "de")}`
    const alternates = [
      { hreflang: "en", href: enUrl },
      { hreflang: "de", href: deUrl },
      { hreflang: "x-default", href: enUrl },
    ]
    entries.push({ loc: enUrl, alternates })
    entries.push({ loc: deUrl, alternates })
  }

  // The quote request page has a translated slug as well.
  const quoteEn = `${BASE_URL}${QUOTE_PATHS.en}`
  const quoteDe = `${BASE_URL}${QUOTE_PATHS.de}`
  const quoteAlternates = [
    { hreflang: "en", href: quoteEn },
    { hreflang: "de", href: quoteDe },
    { hreflang: "x-default", href: quoteEn },
  ]
  entries.push({ loc: quoteEn, alternates: quoteAlternates })
  entries.push({ loc: quoteDe, alternates: quoteAlternates })

  return entries
}

export async function GET() {
  const entries = buildEntries()

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${entries
    .map((entry) => {
      const alternatesXml = entry.alternates
        .map((alt) => `<xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}"/>`)
        .join("\n    ")
      return `
  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    ${alternatesXml}
  </url>`
    })
    .join("")}
</urlset>`

  return new NextResponse(sitemapXml, {
    headers: {
      "Content-Type": "application/xml",
    },
  })
}
