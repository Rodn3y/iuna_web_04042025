import { Check, Zap } from "lucide-react";
import "./speed-highlight.css";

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
    realTime:
      "In Echtzeit dargestellt: Der Balken füllt sich in einer halben Sekunde.",
    inline: "100 % Inline-Prüfung",
  },
};

// Speed advantage on the Weld Inspector page. The bar fills in a real 0.5 s, then pauses and repeats.
// A soft light in the background is on for exactly that half second, like the camera's flash.
// The IUNA Vision Head looking down, drawn after the data-sheet side view (cylinder 100 x 260 mm,
// red ring below the robot flange, ring light behind the front window).
// The ring light and its light cone are lit only while the bar runs from 0 to 0.5 s.
function VisionHead() {
  return (
    <svg
      className="sh-cam"
      viewBox="0 0 150 320"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="sh-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2b2e33" />
          <stop offset="0.18" stopColor="#5b6067" />
          <stop offset="0.34" stopColor="#9aa0a8" />
          <stop offset="0.5" stopColor="#6a6f77" />
          <stop offset="0.8" stopColor="#34373c" />
          <stop offset="1" stopColor="#1f2125" />
        </linearGradient>
        <linearGradient id="sh-cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CC0000" stopOpacity="0.38" />
          <stop offset="1" stopColor="#CC0000" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        className="sh-cone"
        d="M36 238 L114 238 L150 320 L0 320 Z"
        fill="url(#sh-cone)"
      />
      {/* robot flange */}
      <rect x="42" y="2" width="66" height="12" rx="2" fill="url(#sh-body)" />
      <rect
        x="42"
        y="2"
        width="66"
        height="12"
        rx="2"
        fill="#000"
        fillOpacity="0.25"
      />
      {/* cable outlet */}
      <rect x="117" y="24" width="9" height="14" rx="1.5" fill="#3a3d42" />
      {/* housing */}
      <rect x="29" y="14" width="92" height="216" rx="3" fill="url(#sh-body)" />
      <rect x="29" y="38" width="92" height="5" fill="#CC0000" />
      <image
        href="/images/logo.png"
        x="50"
        y="112"
        width="50"
        height="19"
        preserveAspectRatio="xMidYMid meet"
      />
      {/* front cover with protective window */}
      <rect x="29" y="230" width="92" height="6" rx="1.5" fill="#1f2125" />
      <rect className="sh-led" x="40" y="236" width="70" height="3" rx="1.5" />
    </svg>
  );
}

export function SpeedHighlight({ locale = "en" }: { locale?: "en" | "de" }) {
  const t = texts[locale];
  return (
    <div className="sh-card relative mb-12 overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm md:p-12">
      <div className="relative grid items-center gap-10 md:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
            <Zap className="h-4 w-4" aria-hidden="true" />
            {t.label}
          </div>
          <h3 className="mb-4 text-2xl font-bold text-gray-900 md:text-3xl">
            {t.title}
          </h3>
          <p className="text-lg text-gray-600">{t.body}</p>
        </div>
        <div className="flex items-center gap-5 md:gap-8">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="whitespace-nowrap text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl md:text-7xl">
                {t.value}
              </span>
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
          <VisionHead />
        </div>
      </div>
    </div>
  );
}
