import type { Locale } from "@/lib/seo"

// Definition of the online weld inspection questionnaire ("request a budget quote").
// It mirrors the PDF questionnaire in public/documents. The form component renders it and the
// API route uses the same definition to build the email, so both always stay in sync.

type Text = Record<Locale, string>

export const QUOTE_PATHS: Record<Locale, string> = {
  en: "/request-quote",
  de: "/de/angebot-anfragen",
}

/** Returns the same page in the other language, or undefined if the path is not the quote page. */
export function translateQuotePath(pathname: string): string | undefined {
  const path = pathname.replace(/\/$/, "")
  if (path === QUOTE_PATHS.en) return QUOTE_PATHS.de
  if (path === QUOTE_PATHS.de) return QUOTE_PATHS.en
  return undefined
}

export interface QuoteOption {
  id: string
  label: Text
}

interface BaseField {
  id: string
  label: Text
  hint?: Text
  required?: boolean
}

export interface InputField extends BaseField {
  type: "text" | "email" | "tel" | "textarea"
  placeholder?: Text
  /** Columns the field spans in the six column grid on desktop. Defaults to 3 (half width). */
  span?: 2 | 3 | 4 | 6
  autoComplete?: string
}

export interface ChoiceField extends BaseField {
  /** "single" lets the visitor pick one option, "multi" any number. */
  type: "single" | "multi"
  options: QuoteOption[]
  /** Adds a free text field "Other / details" below the options. */
  other?: boolean
}

export interface SetupField extends BaseField {
  type: "setup"
  options: QuoteOption[]
}

export type QuoteField = InputField | ChoiceField | SetupField

export interface QuoteStep {
  id: string
  title: Text
  /** Short name for the progress bar. */
  short: Text
  intro?: Text
  groups: { title?: Text; intro?: Text; fields: QuoteField[] }[]
}

/** Suffix of the form value that holds the "Other / details" text of a choice field. */
export const OTHER_SUFFIX = "_other"

const o = (id: string, en: string, de: string): QuoteOption => ({ id, label: { en, de } })

/** Order as in the PDF: separate inspection cell first, camera on the robot last. */
export const SETUP_OPTIONS: QuoteOption[] = [
  o("cell", "Separate inspection cell with dedicated camera robot(s)", "Separate Prüfzelle mit eigenem Kameraroboter (einem oder mehreren)"),
  o("presented", "Static camera, part presented by a robot", "Statische Kamera, Roboter präsentiert das Bauteil"),
  o("static", "Static multi-camera setup (no robot)", "Statisches Mehrkamera-Setup (ohne Roboter)"),
  o("on-robot", "Camera on the welding or handling robot", "Kamera am Schweiß- oder Handlingroboter"),
  o("open", "Open / please recommend", "Offen / bitte empfehlen"),
]

export const quoteSteps: QuoteStep[] = [
  {
    id: "contact",
    title: { en: "Contact and project", de: "Kontakt und Projekt" },
    short: { en: "Contact", de: "Kontakt" },
    groups: [
      {
        fields: [
          { id: "company", type: "text", label: { en: "Company", de: "Firma" }, required: true, autoComplete: "organization" },
          { id: "name", type: "text", label: { en: "Contact person", de: "Ansprechpartner" }, required: true, autoComplete: "name" },
          { id: "email", type: "email", label: { en: "Work email", de: "Geschäftliche E-Mail" }, required: true, autoComplete: "email" },
          { id: "phone", type: "tel", label: { en: "Phone", de: "Telefon" }, autoComplete: "tel" },
          { id: "role", type: "text", label: { en: "Role / department", de: "Funktion / Abteilung" }, autoComplete: "organization-title" },
          {
            id: "site",
            type: "text",
            label: { en: "Final installation site", de: "Endgültiger Aufstellort" },
            placeholder: { en: "End customer and plant (city, country)", de: "Endkunde und Werk (Stadt, Land)" },
          },
        ],
      },
      {
        fields: [
          {
            id: "customerType",
            type: "single",
            label: { en: "We are", de: "Wir sind" },
            options: [
              o("end-customer", "End customer (we manufacture the part)", "Endkunde (wir fertigen das Bauteil)"),
              o("integrator", "System integrator / machine builder", "Systemintegrator / Anlagenbauer"),
            ],
          },
          {
            id: "fat",
            type: "single",
            label: { en: "Factory acceptance test (FAT) should take place at", de: "Die Werksabnahme (FAT) soll stattfinden bei" },
            hint: {
              en: "The site acceptance test (SAT) takes place at the final installation site.",
              de: "Die Abnahme vor Ort (SAT) findet am endgültigen Aufstellort statt.",
            },
            options: [
              o("iuna", "IUNA AI, Heilbronn", "IUNA AI, Heilbronn"),
              o("integrator", "System integrator's site", "Beim Systemintegrator"),
              o("final", "Final installation site", "Am endgültigen Aufstellort"),
              o("open", "Not decided yet", "Noch offen"),
            ],
          },
          {
            id: "stage",
            type: "single",
            label: { en: "Project stage", de: "Projektphase" },
            options: [
              o("budget", "Collecting budget figures", "Budgetzahlen sammeln"),
              o("concept", "Feasibility / concept phase", "Machbarkeit / Konzeptphase"),
              o("rfq", "Request for quotation (RFQ)", "Angebotsanfrage (RFQ)"),
              o("planning", "Line or cell already in planning", "Linie oder Zelle bereits in Planung"),
              o("retrofit", "Retrofit of an existing line", "Nachrüstung einer bestehenden Linie"),
              o("replace", "Replacing an existing system", "Ersatz eines bestehenden Systems"),
            ],
          },
        ],
      },
      {
        fields: [
          { id: "sop", type: "text", span: 2, label: { en: "Planned start of production (SOP) / target date", de: "Geplanter Produktionsstart (SOP) / Zieltermin" } },
          { id: "decision", type: "text", span: 2, label: { en: "Decision expected by", de: "Entscheidung erwartet bis" } },
          { id: "budget", type: "text", span: 2, label: { en: "Budget range (if known)", de: "Budgetrahmen (falls bekannt)" } },
        ],
      },
    ],
  },
  {
    id: "part",
    title: { en: "Part and material", de: "Bauteil und Werkstoff" },
    short: { en: "Part", de: "Bauteil" },
    groups: [
      {
        fields: [
          {
            id: "part",
            type: "text",
            span: 4,
            required: true,
            label: { en: "Part name / description", de: "Bauteil / Beschreibung" },
            placeholder: { en: "e.g. seat structure, cross car beam, axle", de: "z. B. Sitzstruktur, Cockpitträger, Achse" },
          },
          { id: "variants", type: "text", span: 2, label: { en: "Number of part variants", de: "Anzahl Bauteilvarianten" } },
          {
            id: "industry",
            type: "multi",
            label: { en: "Industry / application", de: "Branche / Anwendung" },
            options: [
              o("biw", "Automotive body in white", "Karosseriebau"),
              o("seat", "Seat structure", "Sitzstruktur"),
              o("ccb", "Cross car beam (CCB)", "Cockpitträger (CCB)"),
              o("bumper", "Bumper / crash beam", "Stoßfängerquerträger"),
              o("chassis", "Chassis / axle", "Fahrwerk / Achse"),
              o("cabin", "Construction machinery / cabin", "Baumaschinen / Kabine"),
              o("battery", "Battery / e-mobility", "Batterie / E-Mobilität"),
              o("steel", "Steel construction", "Stahlbau"),
              o("other", "Other", "Sonstiges"),
            ],
          },
          {
            id: "material",
            type: "multi",
            other: true,
            label: { en: "Material", de: "Werkstoff" },
            options: [
              o("steel", "Steel, uncoated", "Stahl, unbeschichtet"),
              o("galvanized", "Steel, galvanized", "Stahl, verzinkt"),
              o("aluminium", "Aluminium", "Aluminium"),
              o("stainless", "Stainless steel", "Edelstahl"),
              o("mixed", "Mixed", "Gemischt"),
            ],
          },
          { id: "sizeLargest", type: "text", label: { en: "Largest part: L x W x H (mm)", de: "Größtes Bauteil: L x B x H (mm)" } },
          {
            id: "sizeSmallest",
            type: "text",
            label: { en: "Smallest part: L x W x H (mm)", de: "Kleinstes Bauteil: L x B x H (mm)" },
            placeholder: { en: "If there are several variants", de: "Bei mehreren Varianten" },
          },
          {
            id: "condition",
            type: "multi",
            other: true,
            label: { en: "Part condition at the inspection point", de: "Zustand des Bauteils am Prüfort" },
            hint: {
              en: "Dirt and soot can cause false rejects, so this matters for the setup.",
              de: "Verschmutzung und Schmauch können Pseudofehler verursachen und sind deshalb für die Auslegung wichtig.",
            },
            options: [
              o("clean", "Clean and dry", "Sauber und trocken"),
              o("oiled", "Oiled / greasy", "Geölt / fettig"),
              o("dirt", "Dust or dirt possible", "Staub oder Schmutz möglich"),
              o("soot-low", "Little or no soot on the welds", "Kaum oder kein Schmauch auf den Nähten"),
              o("soot-some", "Some black soot on the welds", "Etwas schwarzer Schmauch auf den Nähten"),
              o("soot-heavy", "Heavy soot, welds mostly black", "Starker Schmauch, Nähte überwiegend schwarz"),
            ],
          },
        ],
      },
    ],
  },
  {
    id: "welds",
    title: { en: "Weld seams and cycle time", de: "Schweißnähte und Taktzeit" },
    short: { en: "Welds", de: "Nähte" },
    groups: [
      {
        title: { en: "Weld seams", de: "Schweißnähte" },
        fields: [
          {
            id: "process",
            type: "multi",
            other: true,
            required: true,
            label: { en: "Welding process", de: "Schweißverfahren" },
            options: [
              o("mag", "MAG", "MAG"),
              o("mig", "MIG", "MIG"),
              o("laser", "Laser welding", "Laserschweißen"),
              o("spot", "Spot welding", "Punktschweißen"),
              o("brazing", "Brazing", "Hartlöten"),
              o("tig", "TIG", "WIG"),
            ],
          },
          { id: "seamCount", type: "text", required: true, label: { en: "Number of weld seams per part", de: "Anzahl Schweißnähte pro Bauteil" } },
          { id: "seamTypical", type: "text", label: { en: "Typical seam length (mm)", de: "Typische Nahtlänge (mm)" } },
          { id: "seamShortest", type: "text", label: { en: "Shortest seam (mm)", de: "Kürzeste Naht (mm)" } },
          { id: "seamLongest", type: "text", label: { en: "Longest seam (mm)", de: "Längste Naht (mm)" } },
          {
            id: "seamTypes",
            type: "multi",
            label: { en: "Seam types", de: "Nahtarten" },
            options: [
              o("fillet", "Fillet weld", "Kehlnaht"),
              o("lap", "Lap weld", "Überlappnaht"),
              o("butt", "Butt weld", "Stumpfnaht"),
              o("corner", "Corner weld", "Ecknaht"),
              o("stitch", "Stitch / interrupted", "Steppnaht / unterbrochen"),
            ],
          },
          {
            id: "quality",
            type: "multi",
            other: true,
            label: { en: "Required quality level", de: "Geforderte Bewertungsgruppe" },
            options: [
              o("b", "ISO 5817 level B", "ISO 5817 Gruppe B"),
              o("c", "ISO 5817 level C", "ISO 5817 Gruppe C"),
              o("d", "ISO 5817 level D", "ISO 5817 Gruppe D"),
              o("10042", "ISO 10042 (aluminium)", "ISO 10042 (Aluminium)"),
              o("oem", "Customer / OEM standard", "Kunden- / OEM-Norm"),
              o("open", "Not defined yet", "Noch nicht festgelegt"),
            ],
          },
          {
            id: "visibility",
            type: "multi",
            label: { en: "Visibility of the seams at the inspection point", de: "Sichtbarkeit der Nähte am Prüfort" },
            options: [
              o("all", "All seams visible from outside", "Alle Nähte von außen sichtbar"),
              o("hidden", "Some seams hidden or hard to reach", "Einige Nähte verdeckt oder schwer zugänglich"),
              o("sides", "Seams on several sides (part must be turned)", "Nähte auf mehreren Seiten (Bauteil muss gedreht werden)"),
            ],
          },
        ],
      },
      {
        title: { en: "Production and cycle time", de: "Produktion und Taktzeit" },
        fields: [
          {
            id: "cycleTime",
            type: "text",
            span: 2,
            required: true,
            label: { en: "Cycle time available for inspection (s)", de: "Verfügbare Taktzeit für die Prüfung (s)" },
          },
          { id: "volume", type: "text", span: 2, label: { en: "Parts per year", de: "Bauteile pro Jahr" } },
          { id: "shifts", type: "text", span: 2, label: { en: "Shifts per day / days per week", de: "Schichten pro Tag / Tage pro Woche" } },
          { id: "lines", type: "text", span: 2, label: { en: "Number of lines / stations to equip", de: "Anzahl auszurüstender Linien / Stationen" } },
          {
            id: "location",
            type: "text",
            span: 4,
            label: { en: "Where should inspection take place?", de: "Wo soll geprüft werden?" },
            placeholder: { en: "In the welding cell, after the cell, end of line ...", de: "In der Schweißzelle, nach der Zelle, am Linienende ..." },
          },
        ],
      },
    ],
  },
  {
    id: "defects",
    title: { en: "Defects to detect", de: "Zu erkennende Fehler" },
    short: { en: "Defects", de: "Fehler" },
    intro: {
      en: "Select the defects that matter to you. The list follows ISO 5817 / ISO 6520-1 and shows what camera based inspection can see on the surface. Internal defects (e.g. internal pores, lack of penetration) and height measurements such as excess weld metal cannot be judged by any optical surface inspection.",
      de: "Wählen Sie die Fehler aus, die für Sie wichtig sind. Die Liste orientiert sich an ISO 5817 / ISO 6520-1 und zeigt, was eine kamerabasierte Prüfung an der Oberfläche erkennen kann. Innere Fehler (z. B. innere Poren, ungenügende Durchschweißung) und Höhenmessungen wie die Nahtüberhöhung kann keine optische Oberflächenprüfung beurteilen.",
    },
    groups: [
      {
        fields: [
          {
            id: "defects",
            type: "multi",
            other: true,
            label: { en: "Defects", de: "Fehler" },
            options: [
              o("missing", "Missing weld seam", "Fehlende Naht"),
              o("interrupted", "Interrupted seam / seam length", "Nahtunterbrechung / Nahtlänge"),
              o("position", "Seam position / tolerance band", "Nahtlage / Toleranzzone"),
              o("offset", "Seam offset to the part edge", "Nahtversatz zur Bauteilkante"),
              o("100", "Surface cracks (100)", "Oberflächenrisse (100)"),
              o("104", "End crater crack (104)", "Endkraterriss (104)"),
              o("2017", "Surface pores (2017)", "Oberflächenporen (2017)"),
              o("2024", "Open crater pipe (2024/2025)", "Offener Endkraterlunker (2024/2025)"),
              o("401", "Visible lack of fusion (401)", "Sichtbarer Bindefehler (401)"),
              o("5011", "Undercut (5011/5012)", "Einbrandkerbe (5011/5012)"),
              o("506", "Overlap / overflow (506)", "Schweißgutüberlauf (506)"),
              o("510", "Burn through (510)", "Durchbrand (510)"),
              o("512", "Asymmetric fillet weld (512)", "Ungleichschenklige Kehlnaht (512)"),
              o("5213", "Throat too small / large (5213/5214)", "Kehlnahtdicke zu klein / zu groß (5213/5214)"),
              o("601", "Stray arc (601)", "Zündstelle (601)"),
              o("602", "Spatter (602)", "Schweißspritzer (602)"),
              o("610", "Temper colours (610)", "Anlauffarben (610)"),
              o("width", "Seam width", "Nahtbreite"),
            ],
          },
          {
            id: "defectProblems",
            type: "textarea",
            span: 6,
            label: {
              en: "Which defects cause the most problems today? Any known minimum defect size?",
              de: "Welche Fehler machen heute die meisten Probleme? Gibt es eine bekannte Mindestfehlergröße?",
            },
          },
        ],
      },
    ],
  },
  {
    id: "integration",
    title: { en: "Integration and today's inspection", de: "Integration und heutige Prüfung" },
    short: { en: "Integration", de: "Integration" },
    groups: [
      {
        title: { en: "Integration", de: "Integration" },
        fields: [
          {
            id: "setup",
            type: "setup",
            label: { en: "Preferred setup", de: "Bevorzugter Aufbau" },
            hint: { en: "We are happy to recommend one. You can select more than one.", de: "Wir empfehlen gern einen passenden Aufbau. Mehrfachauswahl ist möglich." },
            options: SETUP_OPTIONS,
          },
          { id: "cameras", type: "text", span: 2, label: { en: "Expected number of cameras (if known)", de: "Erwartete Anzahl Kameras (falls bekannt)" } },
          {
            id: "builder",
            type: "single",
            label: { en: "Who builds or modifies the cell?", de: "Wer baut die Zelle oder baut sie um?" },
            options: [
              o("iuna", "IUNA AI (complete cell)", "IUNA AI (komplette Zelle)"),
              o("integrator", "Our system integrator", "Unser Systemintegrator"),
              o("self", "We do it ourselves", "Wir selbst"),
              o("open", "Not decided yet", "Noch offen"),
            ],
          },
          { id: "robots", type: "text", label: { en: "Robot brand(s) in the cell", de: "Robotermarke(n) in der Zelle" } },
          {
            id: "plc",
            type: "text",
            label: { en: "PLC and fieldbus", de: "SPS und Feldbus" },
            placeholder: { en: "e.g. Siemens / PROFINET", de: "z. B. Siemens / PROFINET" },
          },
          {
            id: "extras",
            type: "multi",
            label: { en: "Additional requirements", de: "Zusätzliche Anforderungen" },
            options: [
              o("rework", "Rework / repair station with display", "Nacharbeitsplatz mit Bildschirm"),
              o("mes", "Data connection to MES / database", "Datenanbindung an MES / Datenbank"),
              o("tracking", "Part tracking (QR / Data Matrix)", "Bauteilverfolgung (QR / Data Matrix)"),
              o("assembly", "Assembly checks (holes, nuts, clips ...)", "Montagekontrolle (Löcher, Muttern, Clips ...)"),
            ],
          },
          {
            id: "imageStorage",
            type: "single",
            label: { en: "Which inspection images should be stored?", de: "Welche Prüfbilder sollen gespeichert werden?" },
            options: [
              o("all", "All images", "Alle Bilder"),
              o("nok", "NOK images only", "Nur n. i. O.-Bilder"),
              o("open", "Not decided yet", "Noch offen"),
            ],
          },
          {
            id: "imageRetention",
            type: "text",
            label: { en: "How long should the images be kept?", de: "Wie lange sollen die Bilder aufbewahrt werden?" },
            placeholder: { en: "e.g. 3 months, 1 year, 10 years", de: "z. B. 3 Monate, 1 Jahr, 10 Jahre" },
          },
          {
            id: "remarks",
            type: "textarea",
            span: 6,
            label: { en: "Space constraints, light conditions, other remarks", de: "Platzverhältnisse, Lichtverhältnisse, sonstige Anmerkungen" },
          },
        ],
      },
      {
        title: { en: "Today's inspection", de: "Heutige Prüfung" },
        fields: [
          {
            id: "today",
            type: "multi",
            other: true,
            label: { en: "How are the welds inspected today?", de: "Wie werden die Nähte heute geprüft?" },
            options: [
              o("visual", "Visual check by operators", "Sichtprüfung durch Werker"),
              o("sampling", "Random sampling / cut sections", "Stichproben / Schliffbilder"),
              o("laser", "Laser / 3D system", "Laser- / 3D-System"),
              o("camera", "Camera system", "Kamerasystem"),
              o("none", "Not inspected", "Keine Prüfung"),
            ],
          },
          { id: "inspectors", type: "text", span: 2, label: { en: "Number of inspectors per shift (approx.)", de: "Anzahl Prüfer pro Schicht (ca.)" } },
          {
            id: "issue",
            type: "text",
            span: 4,
            label: { en: "Main issue today", de: "Größtes Problem heute" },
            placeholder: { en: "Escapes, false rejects, cost, documentation ...", de: "Schlupf, Pseudofehler, Kosten, Dokumentation ..." },
          },
        ],
      },
    ],
  },
  {
    id: "documents",
    title: { en: "Documents and sending", de: "Unterlagen und Absenden" },
    short: { en: "Send", de: "Absenden" },
    intro: {
      en: "No confidential data is needed for a budget quote. The more we see, the more precise it gets.",
      de: "Für ein Budgetangebot brauchen wir keine vertraulichen Daten. Je mehr wir sehen, desto genauer wird es.",
    },
    groups: [
      {
        fields: [
          {
            id: "samples",
            type: "single",
            label: { en: "Sample parts for a free demo at our site", de: "Musterteile für eine kostenlose Demo bei uns" },
            hint: {
              en: "Our foundation model detects most defects on your parts right away, without training. For customer-specific training we recommend, where possible, about 10 real welds with defects per relevant defect class.",
              de: "Unser Foundation-Modell erkennt die meisten Fehler an Ihren Bauteilen sofort, ohne Anlernen. Für ein kundenspezifisches Anlernen empfehlen wir, wenn möglich, etwa 10 reale Nähte mit Fehler je relevanter Fehlerklasse.",
            },
            options: [
              o("defects", "Parts with real weld defects", "Bauteile mit echten Schweißfehlern"),
              o("ok-only", "Can provide OK parts only", "Nur Gutteile verfügbar"),
              o("none", "No samples available yet", "Noch keine Musterteile verfügbar"),
            ],
          },
          {
            id: "nda",
            type: "single",
            label: {
              en: "Non-disclosure agreement (NDA) before sharing drawings, CAD or images",
              de: "Geheimhaltungsvereinbarung (NDA) vor dem Austausch von Zeichnungen, CAD oder Bildern",
            },
            options: [
              o("no", "Not required at this stage", "Derzeit nicht erforderlich"),
              o("ours", "We will send you our NDA", "Wir senden Ihnen unsere NDA"),
              o("iuna", "We use the IUNA AI NDA template", "Wir nutzen die NDA-Vorlage von IUNA AI"),
            ],
          },
        ],
      },
    ],
  },
]

export type QuoteValues = Record<string, string | string[]>

export function isChoice(field: QuoteField): field is ChoiceField | SetupField {
  return field.type === "single" || field.type === "multi" || field.type === "setup"
}

export const allQuoteFields: QuoteField[] = quoteSteps.flatMap((step) => step.groups.flatMap((group) => group.fields))

export const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/

/** True if a required field has no usable value. Shared by the form and the API route. */
export function isMissing(field: QuoteField, values: QuoteValues): boolean {
  const value = values[field.id]
  if (isChoice(field)) {
    const other = values[field.id + OTHER_SUFFIX]
    const hasOther = typeof other === "string" && other.trim() !== ""
    return !(Array.isArray(value) && value.length > 0) && !hasOther
  }
  if (typeof value !== "string" || value.trim() === "") return true
  return field.type === "email" && !EMAIL_PATTERN.test(value.trim())
}

// Uploads travel through a Vercel function, which accepts at most 4.5 MB per request.
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024
export const MAX_UPLOAD_FILES = 8
export const UPLOAD_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "heic", "pdf", "step", "stp", "dxf", "dwg", "zip"]
