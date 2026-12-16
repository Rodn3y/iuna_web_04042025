import type { Locale } from "@/lib/seo"

export interface FaqEntry {
  question: string
  answer: string
}

/** FAQ of the product pages. Rendered visibly and as FAQPage structured data. */
export const productFaq: Record<"weld-inspector", Record<Locale, { title: string; entries: FaqEntry[] }>> = {
  "weld-inspector": {
    en: {
      title: "Frequently asked questions about automated weld inspection",
      entries: [
        {
          question: "What is the IUNA Weld Inspector?",
          answer:
            "The IUNA Weld Inspector is a complete automated weld inspection system: industrial camera, lighting, IUNA AI Server, PLC, inspection software and pre-trained AI models from one source. We or our integration partners commission it in your line. It inspects every weld inline in production and reports the result directly to the line control.",
        },
        {
          question: "How does it differ from an AI software framework or a smart camera?",
          answer:
            "With a software framework or a smart camera you configure the inspection yourself: select cameras and lighting, collect and label images, train models and integrate them into your line. A smart camera also has limited computing power for large AI models. The IUNA AI Server uses an NVIDIA GPU. With the IUNA Weld Inspector you get hardware, software and pre-trained foundation models from one source, and commissioning by us or our integration partners until the inspection is running in your production.",
        },
        {
          question: "Which welding processes and standards does the weld inspection system cover?",
          answer:
            "Arc welds such as MAG and MIG are evaluated according to ISO 5817 for steel and ISO 10042 for aluminium, laser and beam welds according to ISO 13919, resistance spot welds according to ISO 14373 and ISO 18595, and brazed joints according to ISO 18279. Defects are named according to ISO 6520-1.",
        },
        {
          question: "How small are the deviations the system detects?",
          answer:
            "The tolerance zone is set per weld according to your specification. The system reliably detects deviations of approx. 1 mm or more. Under ideal conditions and at the most sensitive setting, deviations down to approx. 0.5 mm are possible. These values apply at a resolution of 20 pixels per millimetre.",
        },
        {
          question: "Why is a camera-based weld inspection faster than a laser sensor?",
          answer:
            "A laser sensor scans a seam line by line. A camera captures the whole seam in a single image in less than 0.5 seconds, often even several seams at once. With many welds per part this saves a lot of cycle time.",
        },
        {
          question: "How many parts does the AI need for training?",
          answer:
            "Our foundation model detects most irregularities on your parts right away, without any training. For customer-specific training we recommend, where possible, about 10 real welds with defects per relevant defect class. The more, the better.",
        },
        {
          question: "Can we test the system on our own parts first?",
          answer:
            "Yes. Send us sample parts and we prepare a free demo at our site. An optional, paid feasibility study is also possible. Its scope depends on your product, volume and requirements.",
        },
        {
          question: "Can the system be integrated into existing production lines?",
          answer:
            "Yes. We supply the PLC and support PROFINET and EtherNet/IP as well as all major robot brands. The camera can be mounted on a robot, inspect parts presented by a handling robot, or work in a fully static multi-camera setup without any robot.",
        },
      ],
    },
    de: {
      title: "Häufige Fragen zur automatisierten Schweißnahtprüfung",
      entries: [
        {
          question: "Was ist der IUNA Weld Inspector?",
          answer:
            "Der IUNA Weld Inspector ist ein Komplettsystem für die automatisierte Schweißnahtprüfung: Industriekamera, Beleuchtung, IUNA AI Server, SPS, Prüfsoftware und vortrainierte KI-Modelle aus einer Hand. Wir oder unsere Integrationspartner nehmen es in Ihrer Linie in Betrieb. Es prüft jede Naht inline in der Produktion und meldet das Ergebnis direkt an die Anlagensteuerung.",
        },
        {
          question: "Was ist der Unterschied zu einem KI-Software-Framework oder einer Smart-Kamera?",
          answer:
            "Mit einem Software-Framework oder einer Smart-Kamera richten Sie die Prüfung selbst ein: Kameras und Beleuchtung auswählen, Bilder sammeln und labeln, Modelle trainieren und in die Linie integrieren. Eine Smart-Kamera hat zudem nur begrenzte Rechenleistung für große KI-Modelle, der IUNA AI Server nutzt eine NVIDIA-GPU. Mit dem IUNA Weld Inspector bekommen Sie Hardware, Software und vortrainierte Foundation-Modelle aus einer Hand, dazu die Inbetriebnahme durch uns oder unsere Integrationspartner bis zur laufenden Prüfung in Ihrer Produktion.",
        },
        {
          question: "Welche Schweißverfahren und Normen deckt die Schweißnahtkontrolle ab?",
          answer:
            "Lichtbogennähte wie MAG und MIG werden nach DIN EN ISO 5817 für Stahl und DIN EN ISO 10042 für Aluminium bewertet, Laser- und Strahlschweißnähte nach ISO 13919, Widerstandspunktschweißungen nach ISO 14373 und ISO 18595 und Lötverbindungen nach DIN EN ISO 18279. Die Fehler werden nach ISO 6520-1 benannt.",
        },
        {
          question: "Wie kleine Abweichungen erkennt das System?",
          answer:
            "Die Toleranzzone wird je Naht nach Ihrer Spezifikation eingestellt. Das System erkennt Abweichungen ab ca. 1 mm zuverlässig. Bei idealen Bedingungen und maximal empfindlicher Einstellung sind Abweichungen bis ca. 0,5 mm erkennbar. Diese Werte gelten bei einer Auflösung von 20 Pixel pro Millimeter.",
        },
        {
          question: "Warum ist die Schweißnahtkontrolle mit Kamera schneller als mit Lasersensor?",
          answer:
            "Ein Lasersensor tastet eine Naht Linie für Linie ab. Eine Kamera erfasst die ganze Naht mit einer Aufnahme in weniger als 0,5 Sekunden, häufig sogar mehrere Nähte auf einmal. Bei vielen Nähten pro Bauteil spart das viel Taktzeit.",
        },
        {
          question: "Wie viele Teile braucht die KI zum Einlernen?",
          answer:
            "Die meisten Unregelmäßigkeiten erkennt unser Foundation-Modell an Ihren Teilen sofort, ganz ohne Einlernen. Für das kundenspezifische Einlernen empfehlen wir, wenn möglich, etwa 10 reale Schweißnähte mit Fehlern je relevanter Fehlerklasse. Je mehr, desto besser.",
        },
        {
          question: "Können wir das System vorab an unseren eigenen Teilen testen?",
          answer:
            "Ja. Schicken Sie uns Musterteile, wir bereiten bei uns eine kostenlose Demo vor. Optional ist eine kostenpflichtige Machbarkeitsstudie möglich. Ihr Umfang hängt von Produkt, Stückzahl und Anforderungen ab.",
        },
        {
          question: "Lässt sich das System in bestehende Anlagen integrieren?",
          answer:
            "Ja. Wir liefern die SPS mit und unterstützen PROFINET und EtherNet/IP sowie alle großen Roboterhersteller. Die Kamera kann am Roboter montiert sein, Teile prüfen, die ein Handling-Roboter präsentiert, oder als rein statisches Multi-Kamera-Setup ganz ohne Roboter arbeiten.",
        },
      ],
    },
  },
}
