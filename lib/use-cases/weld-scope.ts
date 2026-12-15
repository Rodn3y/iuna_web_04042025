import type { Locale } from "@/lib/seo"

/**
 * Inspection scope of the IUNA Weld Inspector, based on the evaluation sheet
 * "Evaluation of welding standard DIN EN ISO 5817 / ISO 10042" that IUNA shares with customers
 * (as of 15.05.2026). Limit values are the assumed values for quality levels C and D.
 */

interface ScopeItem {
  /** Reference number according to ISO 6520-1, if the irregularity is part of the standard. */
  iso?: string
  name: Record<Locale, string>
  /** What is checked or which limit applies. Never empty, so no row reads as "not inspected". */
  limit: Record<Locale, string>
}

const toleranceZone: Record<Locale, string> = {
  en: "Tolerance zone set per weld; deviations of approx. 1 mm or more are detectable",
  de: "Toleranzzone je Naht einstellbar; Abweichungen ab ca. 1 mm erkennbar",
}
const maxOneMm: Record<Locale, string> = { en: "d ≤ 1 mm", de: "d ≤ 1 mm" }
const crackLimit: Record<Locale, string> = {
  en: "Not permitted",
  de: "Nicht zulässig",
}

export const coveredIrregularities: ScopeItem[] = [
  {
    iso: "100",
    name: { en: "Crack", de: "Riss" },
    limit: crackLimit,
  },
  { iso: "104", name: { en: "End crater crack", de: "Endkraterriss" }, limit: crackLimit },
  {
    iso: "2017",
    name: { en: "Surface pore", de: "Oberflächenpore" },
    limit: {
      en: "Locally max. 5 pores with d ≤ 1.0 mm within 20 mm",
      de: "Örtlich max. 5 Poren mit d ≤ 1,0 mm auf 20 mm Länge",
    },
  },
  {
    iso: "2024 / 2025",
    name: { en: "End crater pipe, open end crater pipe", de: "Endkraterlunker, offener Endkraterlunker" },
    limit: maxOneMm,
  },
  { iso: "401", name: { en: "Lack of fusion (visible at the surface)", de: "Bindefehler (an der Oberfläche sichtbar)" }, limit: toleranceZone },
  {
    iso: "5011 / 5012",
    name: { en: "Undercut, continuous or intermittent", de: "Einbrandkerbe, durchlaufend oder nicht durchlaufend" },
    limit: {
      en: "Clearly visible, deeper undercuts that cast a shadow",
      de: "Deutlich sichtbare, tiefere Kerben mit Schattenwurf",
    },
  },
  { iso: "506", name: { en: "Overlap", de: "Schweißgutüberlauf" }, limit: toleranceZone },
  { iso: "510", name: { en: "Burn-through", de: "Durchbrand" }, limit: maxOneMm },
  {
    iso: "512",
    name: { en: "Excessive asymmetry of fillet weld", de: "Übermäßige Ungleichschenkligkeit bei Kehlnähten" },
    limit: toleranceZone,
  },
  {
    iso: "5213 / 5214",
    name: { en: "Fillet weld throat too small or too large", de: "Kehlnahtdicke zu klein oder zu groß" },
    limit: toleranceZone,
  },
  {
    iso: "601",
    name: { en: "Stray arc", de: "Zündstelle" },
    limit: { en: "Detected; acceptance per weld specification", de: "Wird erkannt; Zulässigkeit nach Schweißnahtspezifikation" },
  },
  { iso: "602", name: { en: "Spatter", de: "Schweißspritzer" }, limit: maxOneMm },
  {
    name: { en: "Missing weld", de: "Fehlende Naht" },
    limit: { en: "Every specified weld must be present", de: "Jede vorgegebene Naht muss vorhanden sein" },
  },
  { name: { en: "Weld interruption", de: "Nahtunterbrechung" }, limit: toleranceZone },
  {
    name: { en: "Weld length", de: "Nahtlänge" },
    limit: { en: "Measured against the specified length; deviations of approx. 1 mm or more are detectable", de: "Messung gegen die Solllänge; Abweichungen ab ca. 1 mm erkennbar" },
  },
  {
    name: { en: "Weld position and contour (tolerance zone)", de: "Nahtlage und Nahtkontur (Toleranzzone)" },
    limit: {
      en: "Weld contour must stay inside the tolerance zone; deviations of approx. 1 mm or more are detectable",
      de: "Nahtkontur muss innerhalb der Toleranzzone liegen; Abweichungen ab ca. 1 mm erkennbar",
    },
  },
  {
    name: { en: "Weld offset from the component", de: "Naht nicht symmetrisch zum Bauteil (Versatz)" },
    limit: toleranceZone,
  },
]

export const notCovered: Record<Locale, string[]> = {
  en: [
    "Internal irregularities such as internal cracks, pores, inclusions, lack of fusion inside the weld and insufficient penetration",
    "Excess weld metal and incorrect weld toe (ISO 6520-1: 502, 503, 505)",
    "Root-side irregularities such as excessive penetration, root concavity and root porosity (504, 515, 516)",
    "Sagging and incompletely filled groove (509, 511)",
    "Linear misalignment and incorrect root gap in fillet welds (507, 617)",
  ],
  de: [
    "Innere Unregelmäßigkeiten wie innere Risse, Poren, Einschlüsse, Bindefehler im Nahtinneren und ungenügende Durchschweißung",
    "Nahtüberhöhung und schroffer Nahtübergang (ISO 6520-1: 502, 503, 505)",
    "Wurzelseitige Unregelmäßigkeiten wie Wurzelüberhöhung, Wurzelrückfall und Wurzelporosität (504, 515, 516)",
    "Verlaufenes Schweißgut und Decklagenunterwölbung (509, 511)",
    "Kantenversatz und schlechte Passung bei Kehlnähten (507, 617)",
  ],
}

export const scopeCopy: Record<
  Locale,
  {
    title: string
    intro: string
    colIso: string
    colName: string
    colLimit: string
    colChecked: string
    yes: string
    noIso: string
    toleranceNote: string
    assumptionsTitle: string
    assumptionsNote: string
    assumptions: string[]
    notCoveredTitle: string
    notCoveredIntro: string
  }
> = {
  en: {
    title: "Inspection scope according to DIN EN ISO 5817",
    intro:
      "The Weld Inspector evaluates the visible weld surface. All irregularities in the table are inspected automatically. It lists their order numbers according to ISO 6520-1 and the limit values we assume for quality levels C and D of DIN EN ISO 5817 (ISO 10042 for aluminium). Limit values are adapted to your weld specification in the project.",
    colIso: "ISO 6520-1 order no.",
    colName: "Irregularity",
    colLimit: "Assumed limit value (quality levels C, D)",
    colChecked: "Inspected automatically",
    yes: "Yes",
    noIso: "Additional check (not in ISO)",
    toleranceNote:
      "Tolerance zone: for every weld, an inner and an outer boundary are defined around the nominal contour. The system checks whether the detected weld contour stays between them. The width of the zone is set per weld according to your specification. The system reliably detects deviations of approx. 1 mm or more, for example a weld that is 1 mm too short. Under ideal conditions and at the most sensitive setting, deviations down to approx. 0.5 mm are possible. These values apply at a resolution of 20 pixels per millimetre.",
    assumptionsTitle: "Ideal conditions for the image acquisition",
    assumptionsNote:
      "These are ideal conditions. Seams that do not meet them can still be checked for presence, but small defects may be poorly visible or not visible there and may go undetected.",
    assumptions: [
      "Viewing angle for butt welds: 90° ± 15°",
      "Viewing angle for fillet welds: 45° ± 15°",
      "Spatial resolution of at least 20 pixels per millimetre",
    ],
    notCoveredTitle: "What a camera-based surface inspection does not cover",
    notCoveredIntro:
      "A camera sees the surface of the weld. The following irregularities need other methods such as macro sections, ultrasonic or X-ray testing:",
  },
  de: {
    title: "Prüfumfang nach DIN EN ISO 5817",
    intro:
      "Der Weld Inspector bewertet die sichtbare Nahtoberfläche. Alle Unregelmäßigkeiten in der Tabelle werden automatisch geprüft. Sie nennt die Ordnungsnummern nach ISO 6520-1 und die Grenzwerte, die wir für die Bewertungsgruppen C und D der DIN EN ISO 5817 (ISO 10042 bei Aluminium) annehmen. Im Projekt passen wir die Grenzwerte an Ihre Schweißnahtspezifikation an.",
    colIso: "Ordnungsnr. nach ISO 6520-1",
    colName: "Unregelmäßigkeit",
    colLimit: "Angenommener Grenzwert (Bewertungsgruppen C, D)",
    colChecked: "Automatisch geprüft",
    yes: "Ja",
    noIso: "Zusatzprüfung (nicht in ISO)",
    toleranceNote:
      "Toleranzzone: Für jede Naht werden eine innere und eine äußere Grenze um die Sollkontur festgelegt. Das System prüft, ob die erkannte Nahtkontur dazwischen liegt. Die Breite der Zone wird je Naht nach Ihrer Spezifikation eingestellt. Das System erkennt Abweichungen ab ca. 1 mm zuverlässig, zum Beispiel eine um 1 mm zu kurze Naht. Bei idealen Bedingungen und maximal empfindlicher Einstellung sind Abweichungen bis ca. 0,5 mm erkennbar. Diese Werte gelten bei einer Auflösung von 20 Pixel pro Millimeter.",
    assumptionsTitle: "Idealbedingungen für die Bildaufnahme",
    assumptionsNote:
      "Das sind die Idealbedingungen. Nähte, die sie nicht erfüllen, prüfen wir trotzdem auf Anwesenheit. Kleine Fehler können dort aber schlecht oder gar nicht sichtbar sein und unerkannt bleiben.",
    assumptions: [
      "Blickwinkel bei Stumpfnähten: 90° ± 15°",
      "Blickwinkel bei Kehlnähten: 45° ± 15°",
      "Ortsauflösung von mindestens 20 Pixel pro Millimeter",
    ],
    notCoveredTitle: "Was eine kamerabasierte Oberflächenprüfung nicht abdeckt",
    notCoveredIntro:
      "Eine Kamera sieht die Oberfläche der Naht. Für die folgenden Unregelmäßigkeiten braucht es andere Verfahren wie Schliffbild, Ultraschall- oder Röntgenprüfung:",
  },
}
