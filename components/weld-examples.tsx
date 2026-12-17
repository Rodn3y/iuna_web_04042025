import { Ruler, ScanLine, ScanSearch } from "lucide-react"
import "./weld-examples.css"

type Region = [number, number, number, number]
type Locale = "en" | "de"
type Example = {
  id: string
  frame?: Region
  crop?: Region
  detail?: Region
  fail?: boolean
  method: MethodId
}
type MethodId = "detection" | "tolerance" | "dimensions"
type ExampleText = { name: string; title: string; description: string; feature?: string }
type Sample = Example & ExampleText

const examples: Example[] = [
  { id: "spatter", method: "detection", frame: [572, 504, 1196, 638], fail: true },
  { id: "porosity", method: "detection", frame: [755, 218, 516, 1220], detail: [756, 386, 513, 422], fail: true },
  { id: "interruption", method: "tolerance", frame: [557, 554, 1041, 506], fail: true },
  { id: "crack", method: "detection", frame: [831, 219, 523, 1220], detail: [970, 1058, 212, 175], fail: true },
  { id: "burn-through", method: "detection", frame: [0, 0, 1017, 565], crop: [74, 20, 844, 490], fail: true },
  { id: "missing-weld", method: "tolerance", fail: true },
  { id: "short-weld", method: "dimensions", frame: [0, 0, 1501, 484], crop: [75, 0, 1330, 484], fail: true },
  {
    id: "asymmetry", method: "tolerance", frame: [0, 0, 490, 1839], crop: [31, 238, 440, 1190],
    detail: [74, 317, 374, 342], fail: true,
  },
]

const en = {
  examples: {
    spatter: {
      name: "Spatter", title: "Weld spatter", feature: "Spatter",
      description: "Spatter is visible on the weld and surrounding metal, especially along the lower edge.",
    },
    porosity: {
      name: "Porosity", title: "Surface pores in the weld", feature: "Openings",
      description: "The close-up shows seven small openings in the weld surface. They cluster near the top of the seam.",
    },
    interruption: {
      name: "Weld interruption", title: "Gap between two weld segments", feature: "Exposed joint",
      description: "The joint is exposed between two weld segments.",
    },
    crack: {
      name: "Crack", title: "Crack in the weld", feature: "Crack",
      description: "The close-up shows a crack in the weld surface near the lower end of the seam. Cracks are not permitted.",
    },
    "burn-through": {
      name: "Burn-through", title: "Burn-through at the weld edge", feature: "Burn-through",
      description: "A hole just left of center extends to the lower edge of the weld.",
    },
    "missing-weld": {
      name: "Missing weld", title: "No weld at the tube joint",
      description: "The same joint is shown on two parts. The right part fails because no weld covers the required area.",
    },
    "short-weld": {
      name: "Short weld", title: "0.9 mm below the minimum length", feature: "Measured length",
      description: "The weld measures 24.1 mm between the markers. This joint requires a minimum length of 25 mm.",
    },
    asymmetry: {
      name: "Asymmetry", title: "Weld offset to the left", feature: "Reference centerline",
      description: "The solid line tracks the center of the weld. It stays to the left of the dashed reference line along the joint.",
    },
  } as Record<string, ExampleText>,
  // The same eight examples illustrate the three inspection methods.
  methods: {
    detection: {
      title: "Automated defect detection",
      text: "Trained AI models locate visible defects such as pores, cracks, spatter and burn-through. The inspection rules determine whether the weld passes.",
    },
    tolerance: {
      title: "Segmentation & tolerance checks",
      text: "AI traces the weld outline. The system compares its position and coverage with the limits set for this joint, including the distance to the component edge.",
    },
    dimensions: {
      title: "Precision measurement",
      text: "The system measures weld length and width in millimeters, checks them against the drawing and records the results for quality documentation.",
    },
  },
  sectionLabel: "IUNA Weld Inspector inspection examples",
  heading: "Intelligent Weld Seam Analysis",
  intro: "Choose a weld defect example and compare the camera image with the AI annotation. See how our automated weld inspection system detects defects, measures welds and checks tolerances.",
  exampleGroup: "Inspection example",
  viewGroup: "Image view",
  camera: "Camera image",
  annotation: "AI annotation",
  detail: " detail",
  overview: " overview",
  fail: "× Fail",
  example: "Inspection example",
  weldOutline: "Weld outline",
  weldCenterline: "Weld centerline",
  weldPresent: "Weld present",
  missingWeld: "Missing weld",
  reference: "Reference",
  inspectionImage: "Inspection image",
  altReference: "Weld around the same joint on a reference part",
  altMissing: "Exposed tube joint",
  lengthLabel: "Weld length between the markers",
  measured: "Measured",
  minimum: "Minimum",
  measuredValue: "24.1 mm",
}

const de: typeof en = {
  examples: {
    spatter: {
      name: "Spritzer", title: "Schweißspritzer", feature: "Spritzer",
      description: "Auf der Naht und dem umliegenden Blech sind Spritzer zu sehen, vor allem entlang der unteren Kante.",
    },
    porosity: {
      name: "Poren", title: "Oberflächenporen in der Naht", feature: "Öffnungen",
      description: "Die Nahaufnahme zeigt sieben kleine Öffnungen in der Nahtoberfläche. Sie häufen sich am oberen Nahtende.",
    },
    interruption: {
      name: "Naht\u00ADunter\u00ADbrechung", title: "Lücke zwischen zwei Nahtabschnitten", feature: "Offener Fügespalt",
      description: "Zwischen zwei Nahtabschnitten liegt der Fügespalt offen.",
    },
    crack: {
      name: "Riss", title: "Riss in der Naht", feature: "Riss",
      description: "Die Nahaufnahme zeigt einen Riss in der Nahtoberfläche nahe dem unteren Nahtende. Risse sind nicht zulässig.",
    },
    "burn-through": {
      name: "Durchbrand", title: "Durchbrand an der Nahtkante", feature: "Durchbrand",
      description: "Ein Loch knapp links der Mitte reicht bis an die untere Nahtkante.",
    },
    "missing-weld": {
      name: "Fehlende Naht", title: "Keine Naht am Rohranschluss",
      description: "Zu sehen ist dieselbe Fügestelle an zwei Bauteilen. Das rechte Bauteil ist n. i. O., weil im geforderten Bereich keine Naht vorhanden ist.",
    },
    "short-weld": {
      name: "Naht zu kurz", title: "0,9 mm unter der Mindestlänge", feature: "Gemessene Länge",
      description: "Die Naht misst zwischen den Markierungen 24,1 mm. Für diese Fügestelle sind mindestens 25 mm gefordert.",
    },
    asymmetry: {
      name: "Asymmetrie", title: "Naht nach links versetzt", feature: "Soll-Mittellinie",
      description: "Die durchgezogene Linie folgt der Nahtmitte. Sie liegt entlang der Fügestelle links von der gestrichelten Soll-Linie.",
    },
  },
  methods: {
    detection: {
      title: "Automatische Fehlererkennung",
      text: "Trainierte KI-Modelle finden sichtbare Fehler wie Poren, Risse, Spritzer und Durchbrand. Die Prüfregeln entscheiden, ob die Naht i. O. ist.",
    },
    tolerance: {
      title: "Segmentierung & Toleranzprüfung",
      text: "Die KI zeichnet die Nahtkontur nach. Das System vergleicht Lage und Abdeckung mit den Grenzwerten dieser Fügestelle, einschließlich des Abstands zur Bauteilkante.",
    },
    dimensions: {
      title: "Präzisionsmessung",
      text: "Das System misst Nahtlänge und Nahtbreite in Millimetern, gleicht sie mit der Zeichnung ab und dokumentiert die Ergebnisse für die Qualitätssicherung.",
    },
  },
  sectionLabel: "Prüfbeispiele des IUNA Weld Inspector",
  heading: "Intelligente Schweißnahtanalyse",
  intro: "Wählen Sie ein Fehlerbeispiel und vergleichen Sie das Kamerabild mit der KI-Annotation. So erkennt unsere automatisierte Schweißnahtkontrolle Fehler, vermisst Schweißnähte und prüft Toleranzen.",
  exampleGroup: "Prüfbeispiel",
  viewGroup: "Bildansicht",
  camera: "Kamerabild",
  annotation: "KI-Annotation",
  detail: " Detail",
  overview: " Übersicht",
  fail: "× n. i. O.",
  example: "Prüfbeispiel",
  weldOutline: "Nahtkontur",
  weldCenterline: "Nahtmitte",
  weldPresent: "Naht vorhanden",
  missingWeld: "Naht fehlt",
  reference: "Referenz",
  inspectionImage: "Prüfbild",
  altReference: "Schweißnaht an derselben Fügestelle eines Referenzteils",
  altMissing: "Offener Rohranschluss ohne Naht",
  lengthLabel: "Nahtlänge zwischen den Markierungen",
  measured: "Gemessen",
  minimum: "Minimum",
  measuredValue: "24,1 mm",
}

type Text = typeof en
const texts: Record<Locale, Text> = { en, de }
const icons = { detection: ScanSearch, tolerance: ScanLine, dimensions: Ruler }

const base = "/images/weld-examples/"

// Both layers use exactly the same camera coordinates, including in the detail view.
function WeldImage({ sample, box, t }: { sample: Sample; box: Region; t: Text }) {
  const [x, y, width, height] = sample.frame!
  const position = { x, y, width, height }
  return (
    <svg viewBox={box.join(" ")} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label={sample.name + (box === sample.detail ? t.detail : t.overview)}>
      <svg x={box[0]} y={box[1]} width={box[2]} height={box[3]} viewBox={box.join(" ")} overflow="hidden">
        <image {...position} href={base + sample.id + ".webp"} />
        <image {...position} href={base + sample.id + ".svg"} className="iw-overlay" />
      </svg>
    </svg>
  )
}

function JointPair({ t }: { t: Text }) {
  return (
    <div className="iw-frame iw-joints">
      {["reference", "missing-weld"].map((id, i) => (
        <div className="iw-joint" key={id}>
          <img width="492" height="630" src={base + id + ".webp"} loading="lazy"
            alt={i ? t.altMissing : t.altReference} />
          <span className="iw-original">{i ? t.inspectionImage : t.reference}</span>
          <span className="iw-overlay">{i ? "⚠ " + t.missingWeld : t.weldPresent}</span>
        </div>
      ))}
    </div>
  )
}

function ExampleImage({ sample, t }: { sample: Sample; t: Text }) {
  if (!sample.frame) return <JointPair t={t} />
  return (
    <div className={sample.detail ? "iw-frame iw-split" : "iw-frame"}>
      <WeldImage sample={sample} box={sample.crop || sample.frame} t={t} />
      {sample.detail && <WeldImage sample={sample} box={sample.detail} t={t} />}
      {sample.id === "short-weld" && (
        <div className="iw-overlay iw-length" role="group" aria-label={t.lengthLabel}>
          <span>{t.measured} <strong>{t.measuredValue}</strong></span>
          <span>{t.minimum} <strong>25 mm</strong></span>
        </div>
      )}
    </div>
  )
}

function Finding({ sample, t }: { sample: Sample; t: Text }) {
  const { title, text } = t.methods[sample.method]
  const Icon = icons[sample.method]
  return (
    <div className="iw-finding">
      <div className="iw-fact">
        <div className="iw-status">
          {sample.fail ? <span className="iw-flag">{t.fail}</span> : <span>{t.example}</span>}
        </div>
        <h3>{sample.title}</h3>
        <p>{sample.description}</p>
      </div>
      <div className="iw-method">
        <h4><Icon size={20} strokeWidth={1.8} aria-hidden="true" />{title}</h4>
        <p>{text}</p>
      </div>
    </div>
  )
}

// One comparison on the product page. Native radios work before hydration and without JS.
export function WeldExamples({ locale = "en" }: { locale?: Locale }) {
  const t = texts[locale]
  const samples: Sample[] = examples.map((e) => ({ ...e, ...t.examples[e.id] }))
  return (
    <div id="weld-examples" lang={locale}>
      <section className="iw-part" aria-label={t.sectionLabel}>
        <div className="iw-intro">
          <h2>{t.heading}</h2>
          <p>{t.intro}</p>
        </div>
        <div className="iw-types" role="group" aria-label={t.exampleGroup}>
          {samples.map((s, i) => (
            <label key={s.id} htmlFor={"iw-s" + i}>
              <input className="iw-choice" type="radio" name="iw-sample" id={"iw-s" + i} value={i} defaultChecked={i === 0} />
              <img src={base + s.id + "-thumb.webp"} width="180" height="84" alt="" loading="lazy" />
              <span>{s.name}</span>
            </label>
          ))}
        </div>
        <div className="iw-switch" role="group" aria-label={t.viewGroup}>
          <label htmlFor="iw-m0">
            <input className="iw-choice" type="radio" name="iw-mode" id="iw-m0" value="0" />
            {t.camera}
          </label>
          <label htmlFor="iw-m2">
            <input className="iw-choice" type="radio" name="iw-mode" id="iw-m2" value="1" defaultChecked />
            {t.annotation}
          </label>
        </div>
        <div className="iw-output" aria-live="polite">
          {samples.map((s, i) => (
            <section key={s.id} className="iw-content" data-i={i} aria-label={s.name}>
              <div className="iw-position"><span>0{i + 1}</span> / 08</div>
              <ExampleImage sample={s} t={t} />
              <div className="iw-legend">
                {s.feature ? (
                  <>
                    <span className="iw-key" data-kind={s.id === "asymmetry" ? "dash" : s.id === "short-weld" ? "gold" : "spot"}>{s.feature}</span>
                    <span className="iw-key">{s.id === "asymmetry" ? t.weldCenterline : t.weldOutline}</span>
                  </>
                ) : (
                  <>
                    <span className="iw-key" data-kind="present">{t.weldPresent}</span>
                    <span className="iw-key" data-kind="spot">{t.missingWeld}</span>
                  </>
                )}
              </div>
              <Finding sample={s} t={t} />
            </section>
          ))}
        </div>
      </section>
    </div>
  )
}
