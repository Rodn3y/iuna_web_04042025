import { Check, X } from "lucide-react"
import type { Locale } from "@/lib/seo"
import { spotFeatures, spotNotCovered, spotScopeCopy } from "@/lib/use-cases/spot-scope"

const GREEN = "#16a34a"
const RED = "#dc2626"
const DIM = "#2563eb"

const sketchLabels = {
  en: {
    title: "Sketch: features checked on spot welds along a flange",
    edge: "Part edge",
    radius: "Start of radius",
    position: "Position tolerance",
    spacing: "Distance to neighbour",
    edgeDistance: "Distance to edge",
    missing: "Missing",
    tooClose: "Too close to the edge",
  },
  de: {
    title: "Skizze: geprüfte Merkmale an Schweißpunkten auf einem Flansch",
    edge: "Bauteilrand",
    radius: "Beginn Radius",
    position: "Lagetoleranz",
    spacing: "Abstand zum Nachbarpunkt",
    edgeDistance: "Abstand zum Rand",
    missing: "Fehlt",
    tooClose: "Zu nah am Rand",
  },
}

function Spot({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="17" fill="#9ca3af" stroke="#4b5563" strokeWidth="2" />
      <circle cx={x} cy={y} r="2.5" fill="#111827" />
    </g>
  )
}

/** Simplified top view of a flange with spot welds and the distances that are measured. */
function SpotWeldSketch({ locale }: { locale: Locale }) {
  const t = sketchLabels[locale]
  return (
    <svg viewBox="0 0 760 300" role="img" aria-label={t.title} className="h-auto w-full">
      <title>{t.title}</title>
      <defs>
        <marker id="spot-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill={DIM} />
        </marker>
      </defs>
      {/* flange (flat) and the area beyond the radius */}
      <rect x="20" y="40" width="720" height="70" fill="#e5e7eb" />
      <rect x="20" y="110" width="720" height="130" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="2" />
      <line x1="20" y1="110" x2="740" y2="110" stroke="#6b7280" strokeWidth="2" strokeDasharray="8 6" />
      <line x1="20" y1="240" x2="740" y2="240" stroke="#111827" strokeWidth="3" />
      <g fontFamily="Arial, Helvetica, sans-serif" fontSize="14" fill="#374151">
        <text x="28" y="100">{t.radius}</text>
        <text x="28" y="262">{t.edge}</text>
      </g>

      {/* spot 1: OK with position tolerance */}
      <circle cx="130" cy="175" r="38" fill={GREEN} fillOpacity="0.12" stroke={GREEN} strokeWidth="2" strokeDasharray="6 5" />
      <Spot x={136} y={171} />
      {/* spot 2: OK */}
      <Spot x={290} y={175} />
      {/* spacing between 1 and 2 */}
      <line x1="140" y1="140" x2="286" y2="140" stroke={DIM} strokeWidth="2" markerStart="url(#spot-arrow)" markerEnd="url(#spot-arrow)" />
      {/* edge distance at spot 2 */}
      <line x1="290" y1="179" x2="290" y2="236" stroke={DIM} strokeWidth="2" markerStart="url(#spot-arrow)" markerEnd="url(#spot-arrow)" />
      {/* spot 3: missing */}
      <circle cx="450" cy="175" r="24" fill="none" stroke={RED} strokeWidth="3" strokeDasharray="7 6" />
      <path d="M440 165L460 185M460 165L440 185" stroke={RED} strokeWidth="3" strokeLinecap="round" />
      {/* spot 4: too close to the edge */}
      <Spot x={610} y={222} />
      <circle cx="610" cy="222" r="26" fill="none" stroke={RED} strokeWidth="3" />

      <g fontFamily="Arial, Helvetica, sans-serif" fontSize="14">
        <text x="130" y="232" textAnchor="middle" fill={GREEN} fontWeight="700">{t.position}</text>
        <text x="213" y="127" textAnchor="middle" fill={DIM} fontWeight="700">{t.spacing}</text>
        <text x="300" y="214" fill={DIM} fontWeight="700">{t.edgeDistance}</text>
        <text x="450" y="140" textAnchor="middle" fill={RED} fontWeight="700">{t.missing}</text>
        <text x="610" y="182" textAnchor="middle" fill={RED} fontWeight="700">{t.tooClose}</text>
      </g>
    </svg>
  )
}

/** Inspection scope for resistance spot welds: feature table, sketch, ideal conditions and limits. */
export function SpotWeldScope({ locale }: { locale: Locale }) {
  const copy = spotScopeCopy[locale]
  return (
    <section className="bg-white py-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">{copy.title}</h2>
        <p className="mt-6 max-w-4xl text-lg text-gray-600">{copy.intro}</p>
        <div className="mt-8 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">{copy.colNo}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{copy.colName}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{copy.colExplanation}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{copy.colChecked}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{copy.colRequirement}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {spotFeatures.map((item, index) => (
                <tr key={item.name.en} className="even:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{item.name[locale]}</td>
                  <td className="px-4 py-3 text-gray-600">{item.explanation[locale]}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-900">
                    <span className="inline-flex items-center">
                      <Check className="mr-1.5 h-4 w-4 text-green-600" />
                      {copy.yes}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{item.requirement[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid items-center gap-8 rounded-lg border border-gray-200 bg-gray-50 p-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <SpotWeldSketch locale={locale} />
          </div>
          <p className="text-sm text-gray-600 lg:col-span-2">{copy.sketchNote}</p>
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{copy.assumptionsTitle}</h3>
            <ul className="mt-4 space-y-3">
              {copy.assumptions.map((text) => (
                <li key={text} className="flex items-start">
                  <Check className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                  <span className="ml-3 text-gray-600">{text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-gray-600">{copy.assumptionsNote}</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{copy.notCoveredTitle}</h3>
            <p className="mt-4 text-gray-600">{copy.notCoveredIntro}</p>
            <ul className="mt-4 space-y-3">
              {spotNotCovered[locale].map((text) => (
                <li key={text} className="flex items-start">
                  <X className="mt-1 h-4 w-4 flex-shrink-0 text-gray-400" />
                  <span className="ml-3 text-gray-600">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
