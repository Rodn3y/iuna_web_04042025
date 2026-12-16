"use client"

import { useEffect, useState } from "react"
import { useCookieConsent } from "./cookie-consent-provider"

function ensureGtag() {
  if (typeof window === "undefined") return
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments)
    }
  }
}

export default function GoogleAnalytics({ GA_MEASUREMENT_ID }: { GA_MEASUREMENT_ID: string }) {
  const { consent, isLoaded, isEU } = useCookieConsent()
  const [gaLoaded, setGaLoaded] = useState(false)

  const hasAnalyticsConsent = consent?.analytics === true

  // For EU: only load after explicit consent
  const shouldLoadGA = isLoaded && (hasAnalyticsConsent || !isEU)

  // For EU users without consent: set default denied consent state
  useEffect(() => {
    if (!isLoaded || shouldLoadGA) return
    ensureGtag()
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      wait_for_update: 500,
    })
  }, [isLoaded, shouldLoadGA])

  // Load GA4 only in the top-level production page. Injecting third-party
  // scripts into an embedded preview mutates React's managed document tree.
  useEffect(() => {
    if (!shouldLoadGA || window.self !== window.top) return
    if (document.getElementById("ga4-script")) {
      setGaLoaded(true)
      return
    }

    ensureGtag()

    // Respect the saved choices before the first event, including analytics-only consent.
    window.gtag("consent", "default", {
      analytics_storage: hasAnalyticsConsent ? "granted" : "denied",
      ad_storage: consent?.marketing ? "granted" : "denied",
      ad_user_data: consent?.marketing ? "granted" : "denied",
      ad_personalization: consent?.marketing ? "granted" : "denied",
    })

    const script = document.createElement("script")
    script.id = "ga4-script"
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
    script.onload = () => {
      window.gtag("js", new Date())
      setGaLoaded(true)
    }
    document.head.appendChild(script)
  }, [shouldLoadGA, GA_MEASUREMENT_ID, hasAnalyticsConsent, consent?.marketing])

  // Configure GA once. This sends the first page_view. Later client-side page changes are
  // counted by GA4 enhanced measurement ("page changes based on browser history events",
  // switched on in the GA4 data stream). Calling config again on every route change would
  // count those page views twice.
  useEffect(() => {
    if (gaLoaded && typeof window !== "undefined" && window.gtag) {
      window.gtag("config", GA_MEASUREMENT_ID)
    }
  }, [GA_MEASUREMENT_ID, gaLoaded])

  // Update consent when it changes
  useEffect(() => {
    if (typeof window !== "undefined" && window.gtag && gaLoaded) {
      window.gtag("consent", "update", {
        analytics_storage: hasAnalyticsConsent ? "granted" : "denied",
        ad_storage: consent?.marketing ? "granted" : "denied",
        ad_user_data: consent?.marketing ? "granted" : "denied",
        ad_personalization: consent?.marketing ? "granted" : "denied",
      })
    }
  }, [consent, hasAnalyticsConsent, gaLoaded])

  return null
}
