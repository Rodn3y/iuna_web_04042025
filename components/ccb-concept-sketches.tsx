import type { Locale } from "@/lib/seo"

const copy = {
  en: {
    title: "Two cell concepts for the cross car beam",
    drum: "Rotating drum with cross car beam",
    robots: "Two robots, each with camera and ring light",
    cameras: "Static camera array",
    concepts: [
      {
        title: "Concept 1: rotating drum with two robots",
        text: "Two industrial robots each guide a camera with ring light and approach the seams in parallel while the drum turns the cross car beam around its longitudinal axis.",
        alt: "Sketch: a cross car beam clamped in a rotating drum, two industrial robots with camera and ring light inspect the weld seams from above",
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
    drum: "Drehtrommel mit Cockpitträger",
    robots: "Zwei Roboter mit Kamera und Ringlicht",
    cameras: "Statische Kamerawolke",
    concepts: [
      {
        title: "Konzept 1: Drehtrommel mit zwei Robotern",
        text: "Zwei Industrieroboter führen je eine Kamera mit Ringlicht und fahren die Nähte parallel an, während die Trommel den Cockpitträger um seine Längsachse dreht.",
        alt: "Skizze: Cockpitträger in einer Drehtrommel, zwei Industrieroboter mit Kamera und Ringlicht prüfen die Schweißnähte von oben",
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
const LIGHT = "#9ca3af"
const DARK = "#1f2937"
const YELLOW = "#facc15"
const label = { fontFamily: "inherit", fontSize: 20, fill: "#374151", textAnchor: "middle" as const }

/** Silhouette of a cross car beam, derived from a 3D model and centred on the origin. */
const BEAM_PATH =
  "M-136.6 -63.5L-136.6 -66.7L-136.0 -67.1L-129.4 -67.1L-129.4 -51.8L-126.8 -47.0L-126.5 -35.8L-107.3 -35.6L-107.0 -37.1L-106.4 -35.9L-102.1 -35.9L-101.3 -37.1L-101.0 -35.5L-86.5 -35.4L-85.8 -36.0L-81.1 -36.1L-80.7 -40.2L-75.2 -40.3L-74.4 -39.9L-74.0 -35.4L-53.3 -35.5L-52.8 -40.2L-47.0 -40.4L-46.3 -39.9L-46.1 -35.7L-37.9 -35.0L-33.9 -32.9L-24.1 -20.9L-21.0 -19.5L-5.8 -19.4L-5.5 -20.7L-0.7 -20.7L-0.5 -19.5L10.1 -19.4L10.9 -23.9L12.0 -23.9L12.2 -27.1L14.3 -27.0L14.4 -24.5L17.1 -24.5L17.3 -27.0L18.4 -28.2L22.1 -28.2L23.1 -27.7L23.3 -23.3L31.3 -23.9L32.1 -19.9L42.7 -19.5L45.6 -21.0L54.5 -32.0L57.4 -33.5L62.3 -34.6L76.5 -34.5L77.1 -47.6L86.7 -47.4L87.0 -34.4L125.1 -35.4L126.8 -36.1L126.8 -47.0L134.5 -46.9L135.3 -46.0L135.3 -24.9L134.3 -19.2L132.4 -16.6L132.4 3.3L126.5 3.7L125.3 5.5L123.0 7.1L101.5 14.2L71.0 14.6L70.7 14.0L56.9 14.0L39.9 14.6L40.3 18.5L44.9 18.8L44.9 20.7L40.4 21.1L40.8 63.2L40.2 66.1L38.5 67.1L27.6 66.5L25.2 66.0L24.7 65.1L24.8 62.8L26.0 64.2L34.4 64.3L34.9 63.2L37.8 63.5L38.5 62.7L37.8 11.0L36.9 8.2L32.2 7.6L30.1 7.6L29.8 8.2L-0.5 7.6L-0.8 11.8L-2.0 12.2L-3.1 11.6L-9.7 11.5L-10.5 9.8L-9.0 8.7L-3.2 9.0L-1.6 7.6L-20.5 8.1L-20.7 14.0L-22.1 17.0L-21.5 18.6L-21.5 25.4L-22.2 27.0L-22.2 34.1L-13.7 34.2L-13.7 39.9L-22.2 40.0L-22.5 64.2L-22.6 63.4L-24.1 62.7L-24.1 25.0L-25.6 24.7L-25.6 23.6L-24.1 23.3L-24.2 20.6L-25.6 20.4L-25.6 19.2L-24.2 19.1L-22.8 13.3L-58.3 13.3L-58.9 14.0L-58.9 19.4L-68.6 19.4L-68.6 13.9L-69.4 13.3L-126.5 13.2L-126.8 16.2L-127.9 16.1L-128.2 4.3L-132.4 3.2L-132.4 -16.6L-134.3 -19.2L-135.3 -24.9L-135.3 -46.0L-134.5 -46.9L-127.7 -47.0L-127.4 -47.6L-130.3 -51.2L-130.5 -62.9ZM90.0 4.7L90.1 10.4L100.7 10.4L100.8 11.3L101.6 11.4L123.1 3.7L124.0 1.7L124.0 -5.2L126.8 -5.7L126.8 -13.4L125.9 -13.6L125.9 -17.2L126.8 -17.4L126.8 -20.1L125.9 -20.3L125.9 -23.9L126.8 -24.1L126.7 -27.6L120.3 -28.1L94.0 -27.1L93.7 -26.4L92.3 -26.2L91.9 -13.9L89.7 -11.2L89.8 -7.2L91.9 -3.5L91.9 3.6ZM86.3 -26.9L84.0 -26.9L83.9 -18.3L89.1 -18.0L90.9 -22.5L91.5 -27.0L87.0 -27.1L86.7 -26.2ZM70.0 -27.0L70.1 -22.6L71.3 -20.9L71.8 -18.1L76.7 -18.1L76.6 -27.0ZM39.5 -5.1L40.9 -4.9L40.5 6.4L41.3 9.7L70.8 10.3L70.9 4.7L68.9 3.5L68.9 -3.3L71.1 -7.3L71.2 -10.9L68.8 -14.5L68.8 -26.2L67.1 -27.0L61.2 -27.0L58.2 -25.5L49.7 -14.7L45.7 -12.6L39.6 -11.9ZM31.3 3.9L37.6 3.5L37.4 -12.0L33.4 -12.0L32.0 -11.1ZM-0.6 2.0L-0.5 4.2L11.0 4.1L10.2 -11.4L8.9 -12.1L-0.7 -12.0L-0.7 -1.5L8.4 -1.4L9.4 -0.7L9.4 1.4L8.7 1.8ZM-20.7 3.5L-1.1 4.2L-1.1 2.5L-2.4 2.4L-2.6 -11.0L-5.5 -11.2L-5.8 -12.1L-19.3 -11.6L-19.4 -5.4ZM-126.8 -13.5L-126.5 4.9L-22.9 4.8L-21.3 -6.2L-21.4 -12.1L-26.1 -13.5L-28.9 -15.5L-38.0 -26.6L-40.9 -28.0L-60.3 -28.0L-60.2 -20.8L-47.0 -21.0L-46.4 -18.8L-83.7 -18.7L-85.9 -18.8L-85.7 -20.8L-72.1 -20.8L-72.1 -28.0L-95.3 -28.1L-95.6 -15.2L-96.2 -15.2L-96.9 -15.9L-97.0 -27.9L-101.1 -28.1L-101.3 -15.4L-102.1 -15.1L-107.0 -15.3L-107.1 -28.1L-125.1 -28.0L-126.8 -27.2L-126.8 -24.1L-125.9 -23.9L-125.9 -20.3L-126.8 -20.1L-126.8 -17.4L-125.9 -17.2L-125.9 -13.6Z"

/** Rotating drum: two headstocks with discs, a rotating fixture frame and the clamped beam. */
function Drum() {
  return (
    <g>
      <path d="M20 400H740" stroke="#d1d5db" strokeWidth="2" />
      {/* headstocks */}
      <path d="M130 400V280h52V400ZM578 400V280h52V400Z" fill={LIGHT} />
      <rect x="120" y="212" width="70" height="78" rx="6" fill={STEEL} />
      <rect x="570" y="212" width="70" height="78" rx="6" fill={STEEL} />
      {/* fixture frame */}
      <path d="M196 172H564M196 328H564" stroke={LIGHT} strokeWidth="7" strokeLinecap="round" />
      {/* beam */}
      <path d={BEAM_PATH} transform="translate(380 250)" fillRule="evenodd" fill={STEEL} />
      {/* drum discs */}
      <ellipse cx="196" cy="250" rx="9" ry="82" fill={DARK} />
      <ellipse cx="564" cy="250" rx="9" ry="82" fill={DARK} />
      {/* rotation */}
      <path d="M362 356a14 14 0 1 0 6 12" fill="none" stroke={DARK} strokeWidth="3" strokeLinecap="round" />
      <path d="M354 350l9 6-5 10" fill="none" stroke={DARK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="400" y="375" fontFamily="inherit" fontSize="20" fontWeight="600" fill={DARK} textAnchor="middle">
        360°
      </text>
    </g>
  )
}

/** Camera at the origin looking along +y, optionally with a ring light, plus its view cone. */
function Camera({ x, y, angle = 0, reach, ring }: { x: number; y: number; angle?: number; reach: number; ring?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0 12L-${reach * 0.4} ${reach + 12}H${reach * 0.4}Z`} fill="#f59e0b" fillOpacity="0.22" />
      <rect x="-11" y="-16" width="22" height="24" rx="3" fill={DARK} />
      <rect x="-6" y="8" width="12" height="8" rx="2" fill={STEEL} />
      {ring && <ellipse cx="0" cy="18" rx="24" ry="6" fill="#fff" stroke="#f59e0b" strokeWidth="3" />}
    </g>
  )
}

/** Six-axis industrial robot standing in the foreground, reaching over the drum from the left. */
function Robot({ mirror }: { mirror?: boolean }) {
  return (
    <g transform={mirror ? "translate(760 0) scale(-1 1)" : undefined}>
      <rect x="28" y="420" width="88" height="18" rx="4" fill={DARK} />
      <path d="M44 420l8-62h40l8 62Z" fill={YELLOW} />
      <path d="M72 345L118 118" stroke={YELLOW} strokeWidth="38" strokeLinecap="round" />
      <path d="M118 118L288 104" stroke={YELLOW} strokeWidth="28" strokeLinecap="round" />
      <circle cx="72" cy="345" r="25" fill={DARK} />
      <circle cx="72" cy="345" r="9" fill={LIGHT} />
      <circle cx="118" cy="118" r="23" fill={DARK} />
      <circle cx="118" cy="118" r="8" fill={LIGHT} />
      <path d="M288 104L300 132" stroke={DARK} strokeWidth="12" strokeLinecap="round" />
      <circle cx="288" cy="104" r="14" fill={DARK} />
      <Camera x={302} y={150} reach={44} ring />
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
          <svg viewBox="0 30 760 455" role="img" aria-label={robots.alt} className="h-auto w-full">
            <title>{robots.alt}</title>
            <Drum />
            <Robot />
            <Robot mirror />
            <text x="380" y="62" {...label}>
              {t.robots}
            </text>
            <text x="380" y="470" {...label}>
              {t.drum}
            </text>
          </svg>
          <figcaption className="mt-4">
            <p className="text-lg font-semibold text-gray-900">{robots.title}</p>
            <p className="mt-2 text-gray-600">{robots.text}</p>
          </figcaption>
        </figure>
        <figure className="rounded-lg border border-gray-200 bg-gray-50 p-6">
          <svg viewBox="0 30 760 455" role="img" aria-label={array.alt} className="h-auto w-full">
            <title>{array.alt}</title>
            {/* camera portal */}
            <path d="M60 400V84H700V400" fill="none" stroke={LIGHT} strokeWidth="8" strokeLinejoin="round" />
            {[240, 310, 380, 450, 520].map((x) => (
              <Camera key={`t${x}`} x={x} y={104} reach={64} />
            ))}
            <Camera x={98} y={150} angle={-62} reach={60} />
            <Camera x={662} y={150} angle={62} reach={60} />
            <Drum />
            {[250, 315, 445, 510].map((x) => (
              <Camera key={`b${x}`} x={x} y={384} angle={180} reach={34} />
            ))}
            <text x="380" y="62" {...label}>
              {t.cameras}
            </text>
            <text x="380" y="470" {...label}>
              {t.drum}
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
