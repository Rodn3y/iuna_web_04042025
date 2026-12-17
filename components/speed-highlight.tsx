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
// A soft light in the background is on for exactly that half second, like the camera's flash.
// Line drawing of a machine-vision camera looking down: box housing, C-mount lens, ring light.
// The ring light and its light cone are lit only while the bar runs from 0 to 0.5 s.
function IndustrialCamera() {
  return (
    <svg className="sh-cam" viewBox="0 0 140 200" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="sh-cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CC0000" stopOpacity="0.32" />
          <stop offset="1" stopColor="#CC0000" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="sh-cone" d="M28 142 L112 142 L140 200 L0 200 Z" fill="url(#sh-cone)" />
      <g stroke="#9ca3af" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        {/* cable and connector */}
        <path d="M70 0 V10" />
        <rect x="62" y="10" width="16" height="9" rx="1.5" fill="#f3f4f6" />
        {/* box housing with cooling fins */}
        <rect x="42" y="19" width="56" height="50" rx="3" fill="#f9fafb" />
        <path d="M42 30 H98 M42 37 H98 M42 44 H98 M42 51 H98" strokeWidth="1" />
        <circle cx="48" cy="62" r="1.6" />
        <circle cx="92" cy="62" r="1.6" />
        {/* C-mount and lens with focus and aperture rings */}
        <rect x="52" y="69" width="36" height="7" fill="#f3f4f6" />
        <rect x="48" y="76" width="44" height="42" rx="2" fill="#f9fafb" />
        <rect x="46" y="84" width="48" height="9" rx="1" fill="#f3f4f6" />
        <path d="M51 84 V93 M56 84 V93 M61 84 V93 M66 84 V93 M71 84 V93 M76 84 V93 M81 84 V93 M86 84 V93 M91 84 V93" strokeWidth="1" />
        <rect x="46" y="101" width="48" height="7" rx="1" fill="#f3f4f6" />
        <circle cx="96" cy="104.5" r="2" fill="#f3f4f6" />
        {/* ring light */}
        <path d="M54 118 V128 M86 118 V128" />
        <rect x="26" y="128" width="88" height="11" rx="3" fill="#f3f4f6" />
      </g>
      <rect className="sh-led" x="30" y="139" width="80" height="3.5" rx="1.75" />
    </svg>
  )
}

export function SpeedHighlight({ locale = "en" }: { locale?: "en" | "de" }) {
  const t = texts[locale]
  return (
    <div className="sh-card relative mb-12 overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm md:p-12">
      <div className="relative grid items-center gap-10 md:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
            <Zap className="h-4 w-4" aria-hidden="true" />
            {t.label}
          </div>
          <h3 className="mb-4 text-2xl font-bold text-gray-900 md:text-3xl">{t.title}</h3>
          <p className="text-lg text-gray-600">{t.body}</p>
        </div>
        <div className="relative">
          <IndustrialCamera />
          <div className="relative flex flex-wrap items-baseline gap-x-3 gap-y-1">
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
