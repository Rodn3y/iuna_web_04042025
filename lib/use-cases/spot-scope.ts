import type { Locale } from "@/lib/seo"

/**
 * Inspection scope of the IUNA Weld Inspector for resistance spot welds. The features follow the
 * external quality features that OEM test specifications define for spot welds. Limit values
 * differ per OEM and are confidential, so this table only names what is checked.
 */

interface SpotScopeItem {
  name: Record<Locale, string>
  explanation: Record<Locale, string>
  requirement: Record<Locale, string>
}

export const spotFeatures: SpotScopeItem[] = [
  {
    name: { en: "Spot weld present", de: "Schweißpunkt vorhanden" },
    explanation: {
      en: "Every spot weld specified in the drawing has actually been set",
      de: "Jeder in der Zeichnung geforderte Schweißpunkt ist tatsächlich gesetzt",
    },
    requirement: {
      en: "Present; a missing spot weld is NOK. The number of spot welds is checked at the same time",
      de: "Vorhanden; ein fehlender Schweißpunkt ist n. i. O. Die Anzahl der Schweißpunkte wird dabei mitgeprüft",
    },
  },
  {
    name: { en: "Position", de: "Position" },
    explanation: {
      en: "Location of the spot weld on the part compared to the drawing",
      de: "Lage des Schweißpunkts am Bauteil im Vergleich zur Zeichnung",
    },
    requirement: {
      en: "Inside the position tolerance of your standard; the tolerance is set per spot weld",
      de: "Innerhalb der Lagetoleranz Ihrer Norm; die Toleranz ist je Schweißpunkt einstellbar",
    },
  },
  {
    name: { en: "Distance to the part edge", de: "Abstand zum Bauteilrand" },
    explanation: {
      en: "Smallest distance from the centre of the electrode indentation to the edge of the sheet",
      de: "Kleinster Abstand von der Mitte des Elektrodeneindrucks zum Blechrand",
    },
    requirement: {
      en: "Minimum distance according to your standard, depending on the indentation diameter and the steel grade",
      de: "Mindestabstand nach Ihrer Norm, abhängig vom Eindruckdurchmesser und von der Stahlgüte",
    },
  },
  {
    name: { en: "Distance to the bend radius", de: "Abstand zum Radius" },
    explanation: {
      en: "Smallest distance from the centre of the spot weld to the point where the nearest radius of the part begins",
      de: "Kleinster Abstand von der Mitte des Schweißpunkts zum Beginn des nächsten Bauteilradius",
    },
    requirement: {
      en: "Minimum distance according to your standard; the spot weld must sit on the flat flange",
      de: "Mindestabstand nach Ihrer Norm; der Schweißpunkt muss auf dem ebenen Flansch sitzen",
    },
  },
  {
    name: { en: "Distance to the neighbouring spot weld", de: "Abstand zum benachbarten Schweißpunkt" },
    explanation: {
      en: "Distance between two electrode indentations, measured from centre to centre",
      de: "Abstand zwischen zwei Elektrodeneindrücken, gemessen von Mitte zu Mitte",
    },
    requirement: {
      en: "Minimum distance according to your standard; the indentations must not overlap",
      de: "Mindestabstand nach Ihrer Norm; die Eindrücke dürfen sich nicht überschneiden",
    },
  },
  {
    name: { en: "Distance to other joints", de: "Abstand zu anderen Fügeverbindungen" },
    explanation: {
      en: "Distance from the spot weld to a neighbouring joint of another type, for example a weld seam or a clinch joint",
      de: "Abstand des Schweißpunkts zu einer benachbarten Fügeverbindung anderer Art, zum Beispiel einer Schweißnaht oder einem Clinchpunkt",
    },
    requirement: {
      en: "Minimum distance according to your standard; the joints must not overlap",
      de: "Mindestabstand nach Ihrer Norm; die Verbindungen dürfen sich nicht überschneiden",
    },
  },
]

export const spotNotCovered: Record<Locale, string[]> = {
  en: [
    "Nugget diameter and internal defects such as pores or cracks inside the joint",
    "Strength of the joint, which is still proven by chisel test, ultrasonic test or destructive test",
    "Depth of the electrode indentation and other height measurements",
    "Spot welds that are hidden from the cameras",
  ],
  de: [
    "Linsendurchmesser und innere Fehler wie Poren oder Risse im Inneren der Verbindung",
    "Festigkeit der Verbindung, die weiterhin per Meißelprüfung, Ultraschall oder zerstörender Prüfung nachgewiesen wird",
    "Tiefe des Elektrodeneindrucks und andere Höhenmessungen",
    "Schweißpunkte, die für die Kameras verdeckt sind",
  ],
}

export const spotScopeCopy = {
  en: {
    title: "Inspection scope for spot welds",
    intro:
      "Car makers describe in their own test specifications which external features a spot weld has to meet. The IUNA Weld Inspector checks these features on every part. The table shows what is checked. The limit values come from your standard or drawing and are set per spot weld during commissioning.",
    colNo: "No.",
    colName: "Feature",
    colExplanation: "What is measured",
    colChecked: "Inspected",
    colRequirement: "Requirement",
    yes: "Yes",
    sketchNote:
      "All features in the table are positions and distances on the surface of the part. The system finds the electrode indentation of each spot weld in the image, determines its centre and diameter and measures against the part edge, the neighbouring spot welds and the specified position. A missing spot weld or one that is too close to the edge is reported with its number, so rework knows exactly where to look.",
    assumptionsTitle: "Ideal conditions for image acquisition",
    assumptions: [
      "Camera roughly perpendicular to the flange, so that the indentation appears round",
      "Electrode indentation visible at the surface, not covered by sealant, adhesive or other parts",
      "Part held in a fixture or located by reference features, so that positions can be compared with the drawing",
    ],
    assumptionsNote:
      "Whether all spot welds of your part can be seen and the cycle time can be met is checked in the technical check on the basis of your CAD data.",
    notCoveredTitle: "What a camera cannot inspect",
    notCoveredIntro:
      "Camera based inspection evaluates the surface. It complements the destructive and non-destructive tests of the joint, it does not replace them:",
  },
  de: {
    title: "Prüfumfang bei Schweißpunkten",
    intro:
      "Automobilhersteller legen in eigenen Prüfvorschriften fest, welche äußeren Merkmale ein Schweißpunkt erfüllen muss. Der IUNA Weld Inspector prüft diese Merkmale an jedem Bauteil. Die Tabelle zeigt, was geprüft wird. Die Grenzwerte stammen aus Ihrer Norm oder Zeichnung und werden bei der Inbetriebnahme je Schweißpunkt eingestellt.",
    colNo: "Nr.",
    colName: "Merkmal",
    colExplanation: "Was gemessen wird",
    colChecked: "Geprüft",
    colRequirement: "Anforderung",
    yes: "Ja",
    sketchNote:
      "Alle Merkmale der Tabelle sind Lagen und Abstände auf der Bauteiloberfläche. Das System findet den Elektrodeneindruck jedes Schweißpunkts im Bild, bestimmt Mittelpunkt und Durchmesser und misst gegen den Bauteilrand, die benachbarten Schweißpunkte und die Sollposition. Ein fehlender oder zu nah am Rand sitzender Schweißpunkt wird mit seiner Nummer gemeldet, damit die Nacharbeit genau weiß, wo sie hinschauen muss.",
    assumptionsTitle: "Idealbedingungen für die Bildaufnahme",
    assumptions: [
      "Kamera ungefähr senkrecht zum Flansch, damit der Eindruck rund erscheint",
      "Elektrodeneindruck an der Oberfläche sichtbar, nicht durch Dichtmasse, Kleber oder andere Bauteile verdeckt",
      "Bauteil in einer Vorrichtung gespannt oder über Referenzmerkmale ausgerichtet, damit Positionen mit der Zeichnung verglichen werden können",
    ],
    assumptionsNote:
      "Ob alle Schweißpunkte Ihres Bauteils sichtbar sind und die Taktzeit erreicht wird, klären wir im Technical Check auf Basis Ihrer CAD-Daten.",
    notCoveredTitle: "Was eine Kamera nicht prüfen kann",
    notCoveredIntro:
      "Die kamerabasierte Prüfung bewertet die Oberfläche. Sie ergänzt die zerstörenden und zerstörungsfreien Prüfungen der Verbindung, ersetzt sie aber nicht:",
  },
} satisfies Record<Locale, unknown>
