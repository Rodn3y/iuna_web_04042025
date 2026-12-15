import type { Locale } from "@/lib/seo"

const labels = {
  en: {
    title: "Tolerance zone: the detected weld contour must stay between the inner and the outer boundary",
    ok: "OK: contour inside the tolerance zone",
    nok: "NOK: contour leaves the tolerance zone",
    zone: "Tolerance zone (inner and outer boundary)",
    contour: "Detected weld (grey) with its contour",
    violation: "Violation",
  },
  de: {
    title: "Toleranzzone: Die erkannte Nahtkontur muss zwischen innerer und äußerer Grenze liegen",
    ok: "i. O.: Kontur innerhalb der Toleranzzone",
    nok: "n. i. O.: Kontur verlässt die Toleranzzone",
    zone: "Toleranzzone (innere und äußere Grenze)",
    contour: "Erkannte Naht (grau) mit Kontur",
    violation: "Verletzung",
  },
}

const GREEN = "#16a34a"
const AMBER = "#f59e0b"
const RED = "#dc2626"
/** The weld is the whole area inside the detected contour, so it is filled as one surface. */
const WELD = "#c3c8d0"
const OK_WELD =
  "M95 150C60 120 90 88 150 88C230 84 330 92 400 88C450 90 462 130 450 165C440 205 400 212 340 210C260 214 180 208 130 212C85 208 70 180 95 150Z"
const NOK_WELD =
  "M600 150C598 110 630 88 690 88C770 86 840 92 890 76C925 40 985 38 992 100C996 150 992 200 940 212C900 216 860 214 830 208C810 150 770 150 750 208C700 214 650 214 630 205C605 195 600 175 600 150Z"

/** Tolerance band: outer rounded rectangle minus inner rounded rectangle. */
function Zone({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path
        fillRule="evenodd"
        fill={GREEN}
        fillOpacity="0.18"
        d="M70 60H430a50 50 0 0 1 50 50V190a50 50 0 0 1-50 50H70a50 50 0 0 1-50-50V110a50 50 0 0 1 50-50Z M120 115H380a20 20 0 0 1 20 20V165a20 20 0 0 1-20 20H120a20 20 0 0 1-20-20V135a20 20 0 0 1 20-20Z"
      />
    </g>
  )
}

/** Boundaries of the tolerance band, drawn on top of the weld so both stay visible. */
function ZoneLines({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="20" y="60" width="460" height="180" rx="50" fill="none" stroke={GREEN} strokeWidth="3" />
      <rect x="100" y="115" width="300" height="70" rx="20" fill="none" stroke={GREEN} strokeWidth="3" />
    </g>
  )
}

/** Simplified drawing that explains the tolerance zone with one OK and one NOK weld. */
export function ToleranceZoneSketch({ locale }: { locale: Locale }) {
  const t = labels[locale]
  const text = { fontFamily: "inherit", fontSize: 18 }

  return (
    <svg viewBox="0 0 1040 340" role="img" aria-label={t.title} className="h-auto w-full">
      <title>{t.title}</title>

      {/* OK */}
      <Zone x={0} />
      <path d={OK_WELD} fill={WELD} />
      <ZoneLines x={0} />
      <path
        d={OK_WELD}
        fill="none"
        stroke={AMBER}
        strokeWidth="4"
      />
      <circle cx="36" cy="282" r="14" fill={GREEN} />
      <path d="M29 282l5 5 9-10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="60" y="288" fill="#111827" fontWeight="600" {...text}>
        {t.ok}
      </text>

      {/* NOK */}
      <Zone x={540} />
      <path d={NOK_WELD} fill={WELD} />
      <ZoneLines x={540} />
      <path
        d={NOK_WELD}
        fill="none"
        stroke={AMBER}
        strokeWidth="4"
      />
      <circle cx="952" cy="54" r="34" fill="none" stroke={RED} strokeWidth="3" strokeDasharray="7 5" />
      <circle cx="790" cy="180" r="32" fill="none" stroke={RED} strokeWidth="3" strokeDasharray="7 5" />
      <text x="905" y="24" fill={RED} fontWeight="600" textAnchor="end" {...text} fontSize={16}>
        {t.violation}
      </text>
      <circle cx="576" cy="282" r="14" fill={RED} />
      <path d="M570 276l12 12M582 276l-12 12" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <text x="600" y="288" fill="#111827" fontWeight="600" {...text}>
        {t.nok}
      </text>

      {/* Legend */}
      <rect x="22" y="312" width="28" height="14" rx="4" fill={GREEN} fillOpacity="0.18" stroke={GREEN} strokeWidth="2" />
      <text x="60" y="325" fill="#4b5563" {...text} fontSize={16}>
        {t.zone}
      </text>
      <rect x="562" y="312" width="28" height="14" rx="4" fill={WELD} stroke={AMBER} strokeWidth="3" />
      <text x="600" y="325" fill="#4b5563" {...text} fontSize={16}>
        {t.contour}
      </text>
    </svg>
  )
}
