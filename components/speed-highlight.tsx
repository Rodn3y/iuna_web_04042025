import { Check, Zap } from "lucide-react"
import "./speed-highlight.css"

const texts = {
  en: {
    label: "Lightning fast",
    title: "Image Capture in Less Than 0.5 Seconds",
    body: "The AI Weld Inspector flies over the seam (or the part moves past the camera), and the result is available immediately. We don't slow down your production line. We keep pace with it.",
    value: "< 0.5 s",
    perImage: "per image capture",
    captured: "Image captured",
    ticks: ["0 s", "0.5 s", "1 s"],
    realTime: "Shown in real time: the bar fills in half a second.",
    inline: "100% inline inspection",
  },
  de: {
    label: "Blitzschnell",
    title: "Bildaufnahme in weniger als 0,5 Sekunden",
    body: "Der AI Weld Inspector fliegt über die Naht (oder das Bauteil bewegt sich an der Kamera vorbei), und das Ergebnis liegt sofort vor. Wir bremsen Ihre Produktionslinie nicht. Wir halten mit ihr Schritt.",
    value: "< 0,5 s",
    perImage: "pro Bildaufnahme",
    captured: "Bild aufgenommen",
    ticks: ["0 s", "0,5 s", "1 s"],
    realTime: "In Echtzeit dargestellt: Der Balken füllt sich in einer halben Sekunde.",
    inline: "100 % Inline-Prüfung",
  },
}

// Speed advantage on the Weld Inspector page. The bar fills in a real 0.5 s, then pauses and repeats.
export function SpeedHighlight({ locale = "en" }: { locale?: "en" | "de" }) {
  const t = texts[locale]
  return (
    <div className="sh-card mb-12 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm md:p-12">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
            <Zap className="h-4 w-4" aria-hidden="true" />
            {t.label}
          </div>
          <h3 className="mb-4 text-2xl font-bold text-gray-900 md:text-3xl">{t.title}</h3>
          <p className="text-lg text-gray-600">{t.body}</p>
        </div>
        <div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="whitespace-nowrap text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl md:text-7xl">{t.value}</span>
            <span className="text-base text-gray-500">{t.perImage}</span>
          </div>
          <div className="sh-timeline" aria-hidden="true">
            <div className="sh-track">
              <div className="sh-fill" />
              <div className="sh-mark" />
            </div>
            <div className="sh-ticks">
              {t.ticks.map((tick) => (
                <span key={tick}>{tick}</span>
              ))}
            </div>
            <div className="sh-done">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
              {t.captured}
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-500">{t.realTime}</p>
          <p className="mt-3 flex items-center gap-2 text-sm font-medium text-gray-900">
            <Check className="h-4 w-4 text-primary" aria-hidden="true" />
            {t.inline}
          </p>
        </div>
      </div>
    </div>
  )
}
