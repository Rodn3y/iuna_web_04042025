import type { Locale } from "@/lib/seo"

const copy = {
  en: {
    title: "Two cell concepts for the cross car beam",
    drum: "Rotating drum",
    part: "Cross car beam",
    robot: "Robot with camera",
    cameras: "Fixed cameras",
    concepts: [
      {
        title: "Concept 1: rotating drum with two robots",
        text: "Two industrial robots each guide a camera and approach the seams in parallel while the drum turns the cross car beam around its longitudinal axis.",
        alt: "Sketch: a cross car beam clamped in a rotating drum, two industrial robots with cameras inspect the weld seams",
      },
      {
        title: "Concept 2: rotating drum with static camera array",
        text: "Many fixed cameras around the drum capture all seams while the part rotates. No robot is needed.",
        alt: "Sketch: a cross car beam clamped in a rotating drum, surrounded by a static array of fixed cameras",
      },
    ],
  },
  de: {
    title: "Zwei Zellenkonzepte für den Cockpitträger",
    drum: "Drehtrommel",
    part: "Cockpitträger",
    robot: "Roboter mit Kamera",
    cameras: "Fest montierte Kameras",
    concepts: [
      {
        title: "Konzept 1: Drehtrommel mit zwei Robotern",
        text: "Zwei Industrieroboter führen je eine Kamera und fahren die Nähte parallel an, während die Trommel den Cockpitträger um seine Längsachse dreht.",
        alt: "Skizze: Cockpitträger in einer Drehtrommel, zwei Industrieroboter mit Kamera prüfen die Schweißnähte",
      },
      {
        title: "Konzept 2: Drehtrommel mit statischer Kamerawolke",
        text: "Viele fest montierte Kameras rund um die Trommel erfassen alle Nähte, während sich das Bauteil dreht. Ein Roboter ist nicht nötig.",
        alt: "Skizze: Cockpitträger in einer Drehtrommel, umgeben von einer statischen Kamerawolke aus fest montierten Kameras",
      },
    ],
  },
}

const STEEL = "#6b7280"
const DARK = "#1f2937"
const RED = "#cc0000"
const ORANGE = "#ea580c"
const label = { fontFamily: "inherit", fontSize: 15, fill: "#374151" }

/** Rotating drum (two rings on stands) holding the cross car beam, seen from the side. */
function DrumWithBeam({ drum, part }: { drum: string; part: string }) {
  return (
    <g>
      <path d="M20 300H500" stroke="#d1d5db" strokeWidth="2" />
      {/* stands */}
      <path d="M88 300l10-52h24l10 52ZM388 300l10-52h24l10 52Z" fill="#9ca3af" />
      {/* beam */}
      <rect x="110" y="163" width="300" height="14" rx="7" fill={STEEL} />
      <path d="M165 177h22v26h-22ZM232 139h20v24h-20ZM292 177h26v20h-26ZM345 143h18v20h-18Z" fill="#9ca3af" />
      {/* weld seams */}
      <path d="M165 177h22M232 163h20M292 177h26M345 163h18" stroke={RED} strokeWidth="4" strokeLinecap="round" />
      {/* drum rings */}
      <ellipse cx="110" cy="170" rx="22" ry="78" fill="none" stroke={DARK} strokeWidth="7" />
      <ellipse cx="410" cy="170" rx="22" ry="78" fill="none" stroke={DARK} strokeWidth="7" />
      {/* rotation arrow */}
      <path d="M452 128a22 60 0 0 1 0 84" fill="none" stroke={DARK} strokeWidth="3" strokeLinecap="round" />
      <path d="M444 204l8 12 10-11" fill="none" stroke={DARK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="482" y="176" textAnchor="middle" fontWeight="600" {...label}>
        360°
      </text>
      <text x="110" y="326" textAnchor="middle" {...label}>
        {drum}
      </text>
      <text x="260" y="122" textAnchor="middle" {...label}>
        {part}
      </text>
    </g>
  )
}

/** Small camera at the origin looking along +y, with its view cone. */
function Camera({ x, y, angle, reach = 42 }: { x: number; y: number; angle: number; reach?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0 10L-${reach * 0.45} ${reach + 10}H${reach * 0.45}Z`} fill="#f59e0b" fillOpacity="0.25" />
      <rect x="-10" y="-12" width="20" height="18" rx="3" fill={DARK} />
      <rect x="-6" y="6" width="12" height="7" rx="2" fill={STEEL} />
    </g>
  )
}

function Robot({ x, flip }: { x: number; flip?: boolean }) {
  const s = flip ? -1 : 1
  return (
    <g>
      <rect x={x - 26} y="286" width="52" height="14" rx="3" fill={DARK} />
      <path
        d={`M${x} 286L${x - 34 * s} 244L${x + 12 * s} 224`}
        fill="none"
        stroke={ORANGE}
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={x} cy="284" r="8" fill={DARK} />
      <circle cx={x - 34 * s} cy="244" r="7" fill={DARK} />
      <Camera x={x + 14 * s} y={216} angle={180 - 12 * s} reach={26} />
    </g>
  )
}

/** Two simplified sketches that explain the cell concepts for cross car beam inspection. */
export function CcbConceptSketches({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const [robots, array] = t.concepts

  return (
    <div className="lg:col-span-2">
      <h3 className="text-2xl font-bold tracking-tight text-gray-900">{t.title}</h3>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <figure className="rounded-lg border border-gray-200 bg-gray-50 p-6">
          <svg viewBox="0 0 520 340" role="img" aria-label={robots.alt} className="h-auto w-full">
            <title>{robots.alt}</title>
            <DrumWithBeam drum={t.drum} part={t.part} />
            <Robot x={196} />
            <Robot x={324} flip />
            <text x="260" y="326" textAnchor="middle" {...label}>
              {t.robot}
            </text>
          </svg>
          <figcaption className="mt-4">
            <p className="text-lg font-semibold text-gray-900">{robots.title}</p>
            <p className="mt-2 text-gray-600">{robots.text}</p>
          </figcaption>
        </figure>
        <figure className="rounded-lg border border-gray-200 bg-gray-50 p-6">
          <svg viewBox="0 0 520 340" role="img" aria-label={array.alt} className="h-auto w-full">
            <title>{array.alt}</title>
            {/* camera frame */}
            <path d="M150 40H370M170 282H350" stroke="#9ca3af" strokeWidth="6" strokeLinecap="round" />
            {[170, 215, 260, 305, 350].map((x) => (
              <Camera key={`t${x}`} x={x} y={56} angle={0} reach={64} />
            ))}
            {[192, 238, 282, 328].map((x) => (
              <Camera key={`b${x}`} x={x} y={268} angle={180} reach={58} />
            ))}
            <DrumWithBeam drum={t.drum} part="" />
            <text x="260" y="326" textAnchor="middle" {...label}>
              {t.cameras}
            </text>
          </svg>
          <figcaption className="mt-4">
            <p className="text-lg font-semibold text-gray-900">{array.title}</p>
            <p className="mt-2 text-gray-600">{array.text}</p>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
