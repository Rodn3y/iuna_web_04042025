import type { Locale } from "@/lib/seo"

export interface FaqEntry {
  question: string
  answer: string
}

/** FAQ of the product pages. Rendered visibly and as FAQPage structured data. */
export const productFaq: Record<
  "weld-inspector" | "assembly-inspector",
  Record<Locale, { title: string; entries: FaqEntry[] }>
> = {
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
          question: "How does automated visual weld inspection differ from manual visual inspection (VT)?",
          answer:
            "In manual visual weld inspection, a trained inspector looks at the weld, often only on samples, and the result depends on the person, the lighting and the time available. Automated visual weld inspection with the IUNA Weld Inspector checks every weld inline with a camera and AI. The image is captured in less than 0.5 seconds, each weld is evaluated against the same criteria based on ISO 5817, and the result goes directly to the line control.",
        },
        {
          question: "Which welding processes and standards does the weld inspection system cover?",
          answer:
            "Arc welds such as MAG and MIG are evaluated according to ISO 5817 for steel and ISO 10042 for aluminium, laser and beam welds according to ISO 13919, resistance spot welds according to ISO 14373 and ISO 18595, and brazed joints according to ISO 18279. Defects are named according to ISO 6520-1.",
        },
        {
          question: "How small are the deviations the system detects?",
          answer:
            "The tolerance zone is set per weld according to your specification. The system reliably detects deviations of approx. 1 mm or more. Under ideal conditions and at the most sensitive setting, deviations down to approx. 0.5 mm are possible.",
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
            "Yes. We supply the PLC and support PROFINET and EtherNet/IP as well as all major robot brands such as KUKA, FANUC, ABB, Yaskawa, Universal Robots (UR) and Dobot. The camera can be mounted on a robot, inspect parts presented by a handling robot, or work in a fully static multi-camera setup without any robot.",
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
          question: "Worin unterscheidet sich die automatisierte Sichtprüfung von der manuellen Sichtprüfung (VT)?",
          answer:
            "Bei der manuellen Sichtprüfung beurteilt ein geschulter Prüfer die Schweißnaht, oft nur in Stichproben, und das Ergebnis hängt von Person, Licht und verfügbarer Zeit ab. Die automatisierte Sichtprüfung mit dem IUNA Weld Inspector prüft jede Naht inline mit Kamera und KI. Die Aufnahme dauert weniger als 0,5 Sekunden, jede Naht wird nach denselben Kriterien auf Basis der DIN EN ISO 5817 bewertet, und das Ergebnis geht direkt an die Anlagensteuerung.",
        },
        {
          question: "Welche Schweißverfahren und Normen deckt die Schweißnahtkontrolle ab?",
          answer:
            "Lichtbogennähte wie MAG und MIG werden nach DIN EN ISO 5817 für Stahl und DIN EN ISO 10042 für Aluminium bewertet, Laser- und Strahlschweißnähte nach ISO 13919, Widerstandspunktschweißungen nach ISO 14373 und ISO 18595 und Lötverbindungen nach DIN EN ISO 18279. Die Fehler werden nach ISO 6520-1 benannt.",
        },
        {
          question: "Wie kleine Abweichungen erkennt das System?",
          answer:
            "Die Toleranzzone wird je Naht nach Ihrer Spezifikation eingestellt. Das System erkennt Abweichungen ab ca. 1 mm zuverlässig. Bei idealen Bedingungen und maximal empfindlicher Einstellung sind Abweichungen bis ca. 0,5 mm erkennbar.",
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
            "Ja. Wir liefern die SPS mit und unterstützen PROFINET und EtherNet/IP sowie alle großen Roboterhersteller wie KUKA, FANUC, ABB, Yaskawa, Universal Robots (UR) und Dobot. Die Kamera kann am Roboter montiert sein, Teile prüfen, die ein Handling-Roboter präsentiert, oder als rein statisches Multi-Kamera-Setup ganz ohne Roboter arbeiten.",
        },
      ],
    },
  },
  "assembly-inspector": {
    en: {
      title: "Frequently asked questions about automated assembly inspection",
      entries: [
        {
          question: "What does the IUNA Assembly Inspector check?",
          answer:
            "The IUNA Assembly Inspector is a complete camera-based system for automated assembly inspection. It checks whether components are present and correctly positioned, measures dimensions, reads text with OCR and reads codes, inline in production.",
        },
        {
          question: "How does it differ from a smart camera or an AI software framework?",
          answer:
            "With a smart camera or a software framework you configure the inspection yourself: select cameras and lighting, collect and label images and train the models. A smart camera also has limited computing power for large AI models. With the IUNA Assembly Inspector you get hardware, software and AI models trained for your parts from one source. The IUNA AI Server uses a powerful NVIDIA GPU.",
        },
        {
          question: "How many parts does the AI need for training?",
          answer:
            "It depends on the inspection task. Ideally we receive about 10 good parts and 10 defective parts, if they are available. We label the images with our own tools and train the AI models for you.",
        },
        {
          question: "Who commissions the system?",
          answer:
            "Commissioning is done by us or by one of our integration partners. It is only complete when the automated inspection is running in your production.",
        },
        {
          question: "Can the system be integrated into existing production lines?",
          answer:
            "Yes. We supply the PLC and support PROFINET and EtherNet/IP as well as all major robot brands such as KUKA, FANUC, ABB, Yaskawa, Universal Robots (UR) and Dobot. The camera can be mounted on a robot or work in a static multi-camera setup without any robot.",
        },
        {
          question: "Is the system fast enough for short cycle times?",
          answer:
            "Yes. You tell us your cycle time and we design the system to meet it. There are several ways to increase the data throughput, for example a powerful NVIDIA GPU, a direct 5GigE connection to the camera or a CoaXPress camera.",
        },
      ],
    },
    de: {
      title: "Häufige Fragen zur automatisierten Montagekontrolle",
      entries: [
        {
          question: "Was prüft der IUNA Assembly Inspector?",
          answer:
            "Der IUNA Assembly Inspector ist ein kamerabasiertes Komplettsystem für die automatisierte Montagekontrolle. Er prüft, ob Bauteile vorhanden und richtig positioniert sind, misst Maße, liest Schrift per OCR und liest Codes, inline in der Produktion.",
        },
        {
          question: "Was ist der Unterschied zu einer Smart-Kamera oder einem KI-Software-Framework?",
          answer:
            "Mit einer Smart-Kamera oder einem Software-Framework richten Sie die Prüfung selbst ein: Kameras und Beleuchtung auswählen, Bilder sammeln und labeln und die Modelle trainieren. Eine Smart-Kamera hat zudem nur begrenzte Rechenleistung für große KI-Modelle. Mit dem IUNA Assembly Inspector bekommen Sie Hardware, Software und für Ihre Teile trainierte KI-Modelle aus einer Hand. Der IUNA AI Server nutzt eine starke NVIDIA-GPU.",
        },
        {
          question: "Wie viele Teile braucht die KI für das Training?",
          answer:
            "Das hängt von der Prüfaufgabe ab. Im Idealfall erhalten wir rund 10 Gutteile und 10 Fehlerteile, sofern sie verfügbar sind. Wir labeln die Bilder mit unseren eigenen Werkzeugen und trainieren die KI-Modelle für Sie.",
        },
        {
          question: "Wer nimmt das System in Betrieb?",
          answer:
            "Die Inbetriebnahme übernehmen wir oder einer unserer Integrationspartner. Sie endet erst, wenn die automatisierte Prüfung in Ihrer Produktion läuft.",
        },
        {
          question: "Lässt sich das System in bestehende Produktionslinien integrieren?",
          answer:
            "Ja. Wir liefern die SPS mit und unterstützen PROFINET und EtherNet/IP sowie alle großen Robotermarken wie KUKA, FANUC, ABB, Yaskawa, Universal Robots (UR) und Dobot. Die Kamera kann am Roboter montiert sein oder in einem statischen Mehrkamera-Aufbau ohne Roboter arbeiten.",
        },
        {
          question: "Ist das System schnell genug für kurze Taktzeiten?",
          answer:
            "Ja. Sie nennen uns Ihre Taktzeit, und wir legen das System so aus, dass es sie einhält. Dafür gibt es mehrere Möglichkeiten, den Datendurchsatz zu erhöhen, zum Beispiel eine starke NVIDIA-GPU, eine 5GigE-Direktverbindung zur Kamera oder eine CoaXPress-Kamera.",
        },
      ],
    },
  },
}
