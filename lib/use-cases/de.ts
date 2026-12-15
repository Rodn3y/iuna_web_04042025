import type { UseCaseContent, UseCaseId } from "./types"

export const useCasesDe: Record<UseCaseId, UseCaseContent> = {
  "seat-structure": {
    cardTitle: "Schweißnahtprüfung an Sitzstrukturen",
    cardTeaser:
      "Alle MAG-Schweißnähte eines Sitzgestells werden automatisch geprüft. Ein Roboter führt das Bauteil vor die fest montierte Kamera.",
    metaTitle: "Schweißnahtprüfung Sitzstruktur | IUNA AI",
    metaDescription:
      "Alle MAG-Schweißnähte am Sitzgestell automatisch prüfen: statische Kamera, Roboter-Handling, KI-Fehlerklassifikation. Jetzt Demo anfragen.",
    serviceType: "Schweißnahtprüfung an Sitzstrukturen mit KI-Bildverarbeitung",
    h1: "Automatische Schweißnahtprüfung für Sitzstrukturen",
    intro:
      "Sitzstrukturen gehören zu den sicherheitsrelevanten Baugruppen im Fahrzeug. Ein Sitzgestell hat je nach Variante Dutzende MAG-Schweißnähte, und jede einzelne muss im Crashfall halten. Mit dem IUNA Weld Inspector wird die Schweißnahtprüfung an Sitzstrukturen vollständig automatisiert: Jede Naht wird geprüft, jedes Ergebnis dokumentiert, in der Taktzeit der Linie.",
    heroAlt: "Schweißnahtprüfung Sitzstruktur: Roboter führt ein Sitzgestell vor die Kamera des IUNA Weld Inspector",
    galleryAlts: [
      "Bedienoberfläche des IUNA Weld Inspector mit 3D-Ansicht der Sitzstruktur und markierten Schweißnähten",
      "Detailansicht einer fehlerhaften Schweißnaht an der Sitzstruktur mit Fehlerklassifikation",
    ],
    challengeTitle: "Die Herausforderung: viele Nähte, wenig Zeit, hohe Verantwortung",
    challenge: [
      "In vielen Werken werden Sitzstrukturen heute stichprobenartig oder per Sichtprüfung durch Werker kontrolliert. Das hat drei Schwächen. Erstens ermüden Prüfer, gerade bei kleinen und ähnlich aussehenden Nähten. Zweitens unterscheiden sich die Bewertungen von Schicht zu Schicht. Drittens fehlt eine lückenlose Dokumentation, die OEMs zunehmend fordern.",
      "Zerstörende Prüfungen wie Schliffbilder liefern zwar exakte Ergebnisse, erfassen aber nur einzelne Teile.",
    ],
    solutionTitle: "Die Lösung: statische Kamera, Roboter-Handling, KI-Auswertung",
    solution: [
      "In dieser Anwendung ist die Industriekamera fest montiert. Ein Handling-Roboter führt die Sitzstruktur nacheinander in alle nötigen Prüfpositionen, sodass jede MAG-Schweißnaht optimal im Bild liegt. Eine Bildaufnahme dauert rund 0,5 Sekunden und kann mehrere Nähte gleichzeitig erfassen. Die gezeigte Prüfzelle haben wir gemeinsam mit unserem Partner AWL aufgebaut.",
      "Die Software kombiniert Deep-Learning-Modelle mit regelbasierten Algorithmen. Die KI erkennt und klassifiziert Fehler wie Poren, Risse, Durchbrand, Spritzer und Asymmetrie. Die regelbasierten Algorithmen messen Länge und Breite der Naht in Millimetern und prüfen, ob die Naht symmetrisch zur Bauteilkante liegt. Bewertet wird nach anerkannten Normen wie DIN EN ISO 5817 und DIN EN ISO 6520-1. Im Regelbetrieb liegt die Erkennungsgenauigkeit üblicherweise bei über 99 Prozent.",
    ],
    steps: [
      "Die Sitzstruktur kommt aus der Schweißzelle und wird vom Roboter gegriffen.",
      "Der Roboter positioniert das Bauteil vor der statischen Kamera, eine Bildaufnahme dauert rund 0,5 Sekunden.",
      "Der IUNA AI Server wertet jede Naht aus und vergibt ein Ergebnis: OK (i. O.) oder NG (n. i. O.).",
      "Die SPS erhält das Ergebnis über PROFINET oder EtherNet/IP und schleust fehlerhafte Teile aus.",
      "In der 3D-Ansicht der Bedienoberfläche sieht der Nacharbeiter sofort, welche Naht rot markiert ist und warum.",
    ],
    benefits: [
      "100 % Prüfung statt Stichprobe, für jede Naht und jedes Teil.",
      "Objektive, wiederholbare Bewertung unabhängig von Schicht und Prüfer.",
      "Lückenlose Dokumentation pro Seriennummer für Audits und OEM-Anforderungen.",
      "Weniger Nacharbeit und weniger Reklamationen, weil Fehler direkt nach dem Schweißen auffallen.",
      "Schlüsselfertige Lösung: Kamera, Beleuchtung, Server, SPS und auf Wunsch Prüfzelle aus einer Hand.",
    ],
    faq: [
      {
        question: "Welche Schweißverfahren kann der Weld Inspector an Sitzstrukturen prüfen?",
        answer:
          "In dieser Anwendung werden MAG-Schweißnähte geprüft. Das System unterstützt auch MIG und weitere Verfahren wie Laser- und Punktschweißen.",
      },
      {
        question: "Muss die Kamera fest montiert sein?",
        answer:
          "Nein. Neben der statischen Kamera mit Roboter-Handling sind robotergeführte Kameras und reine Multi-Kamera-Setups möglich. Welche Variante passt, klären wir in der Use-Case-Bewertung.",
      },
      {
        question: "Wie lange dauert es, bis das System neue Varianten kennt?",
        answer:
          "Mit unserem eigenen IUNA Label Toolkit trainieren wir neue KI-Modelle in Minuten statt Tagen. Neue Sitzvarianten lassen sich so schnell einlernen.",
      },
      {
        question: "Lässt sich das System in bestehende Anlagen integrieren?",
        answer:
          "Ja. Wir liefern die SPS mit, unterstützen PROFINET und EtherNet/IP sowie alle großen Roboterhersteller.",
      },
    ],
    ctaTitle: "Sie fertigen Sitzstrukturen und wollen jede Naht prüfen?",
  },

  "cross-car-beam": {
    cardTitle: "Schweißnahtprüfung am Cockpitträger",
    cardTeaser:
      "Rund 150 Nähte pro Cockpitträger, inline geprüft und deutlich schneller als mit laserbasierten Systemen.",
    metaTitle: "Schweißnahtprüfung Cockpitträger (CCB) | IUNA AI",
    metaDescription:
      "Inline-Prüfung aller Schweißnähte am Cockpitträger, schneller als laserbasierte Systeme. Kamera statisch oder am Roboter. Beratung anfragen.",
    serviceType: "Schweißnahtprüfung an Cockpitträgern mit KI-Bildverarbeitung",
    h1: "Inline-Schweißnahtprüfung für Cockpitträger",
    intro:
      "Der Cockpitträger, international Cross Car Beam (CCB) genannt, trägt Lenksäule, Instrumententafel, Airbags und HVAC-Modul. Er besteht aus Rohren, Blechhaltern und Konsolen, die über 100 bis 200 kurze Schweißnähte verbunden sind, typischerweise rund 150. Die Schweißnahtprüfung am Cockpitträger entscheidet deshalb direkt über Sicherheit und Passgenauigkeit im Innenraum. IUNA AI prüft diese Nähte vollautomatisch und inline, deutlich schneller als laserbasierte Prüfsysteme.",
    heroAlt: "Schweißnahtprüfung Cockpitträger: robotergeführte Kamera prüft die Schweißnähte eines Cross Car Beam",
    galleryAlts: [
      "Rendering der Schweißnahtprüfung am Cockpitträger mit Industrieroboter und Kamera",
      "Schnittstellenanbindung des IUNA Weld Inspector an die Kunden-SPS bei robotergeführter Kamera",
    ],
    challengeTitle: "Die Herausforderung: komplexe Geometrie und kurze Taktzeiten",
    challenge: [
      "Cockpitträger sind sperrige Bauteile mit Nähten in vielen Winkeln und Ebenen. Laserbasierte Prüfsysteme müssen jede Naht abfahren und brauchen dafür viel Zeit, oft mehr, als die Taktzeit einer Hochvolumenlinie zulässt.",
      "Die Folge sind Stichproben, Offline-Prüfplätze oder manuelle Sichtkontrollen mit allen bekannten Nachteilen: schwankende Qualität, Ermüdung, fehlende Dokumentation.",
    ],
    solutionTitle: "Die Lösung: kamerabasierte Prüfung mit Drehtrommel",
    solution: [
      "Der IUNA Weld Inspector arbeitet mit Industriekameras statt Laserlinien. Eine Aufnahme dauert rund 0,5 Sekunden und erfasst eine oder mehrere Nähte vollständig, statt sie Linie für Linie abzutasten. Die Prüfzeit ergibt sich damit aus den Aufnahmen und, bei Robotern, den Verfahrwegen dazwischen.",
      "Bei rund 150 Nähten pro Bauteil entscheidet das Zellenkonzept über die Taktzeit. In der Praxis haben sich zwei Konzepte bewährt, beide mit einer 360-Grad-Drehtrommel, die den Cockpitträger um seine Längsachse dreht. Beim ersten Konzept führen zwei Roboter je eine Kamera und fahren die Nähte parallel an. Beim zweiten Konzept erfasst eine statische Kamerawolke aus vielen fest montierten Kameras alle Nähte, während die Trommel dreht, ganz ohne Roboter.",
      "Die KI erkennt Fehler wie Poren, Risse, Bindefehler, Durchbrand und Spritzer und klassifiziert sie nach DIN EN ISO 6520-1. Zusätzlich werden Lage und Länge jeder Naht gegen die Sollvorgabe gemessen. So fällt auch eine fehlende oder zu kurze Naht sofort auf. Im Regelbetrieb liegt die Erkennungsgenauigkeit üblicherweise bei über 99 Prozent.",
    ],
    steps: [
      "Der Cockpitträger verlässt die Schweißstation und erreicht die Prüfposition.",
      "Die Drehtrommel dreht das Bauteil um 360 Grad, zwei Roboter mit Kamera oder eine statische Kamerawolke nehmen alle Nähte auf.",
      "Der IUNA AI Server wertet die Bilder nahezu in Echtzeit aus.",
      "Das Ergebnis geht an die SPS, n. i. O.-Teile werden ausgeschleust.",
      "Die Bedienoberfläche zeigt den Fehler mit Bild, Position und Fehlerklasse, für schnelle Nacharbeit.",
    ],
    benefits: [
      "Deutlich kürzere Prüfzeiten als mit Laserprüfung: rund 0,5 Sekunden pro Aufnahme, oft mit mehreren Nähten im Bild.",
      "Vollständige Inline-Prüfung statt Stichprobe.",
      "Zwei erprobte Zellenkonzepte: Drehtrommel mit zwei Robotern oder Drehtrommel mit statischer Kamerawolke.",
      "Rückverfolgbare Prüfberichte pro Bauteil mit einem Klick.",
      "Optimiert für hochvolumige Automobilproduktion.",
    ],
    faq: [
      {
        question: "Warum ist eine Kamera schneller als ein Lasersensor?",
        answer:
          "Ein Lasersensor tastet eine Naht Linie für Linie ab. Eine Kamera erfasst die ganze Naht mit einer Aufnahme, häufig sogar mehrere Nähte auf einmal. Bei vielen kurzen Nähten wie am Cockpitträger spart das viel Zeit.",
      },
      {
        question: "Kann das System auch Aluminium-Cockpitträger prüfen?",
        answer:
          "Die Bewertung unterscheidet nach Materialart, etwa Stahl nach DIN EN ISO 5817 und Aluminium nach DIN EN ISO 10042.",
      },
      {
        question: "Was passiert mit einem Teil, das als fehlerhaft erkannt wird?",
        answer:
          "Die SPS bekommt das Ergebnis sofort. Das Teil wird ausgeschleust, und der Nacharbeiter sieht in der 3D-Ansicht, welche Naht betroffen ist.",
      },
      {
        question: "Brauchen wir dafür eine neue Anlage?",
        answer:
          "Nein. Die Kamera kann an einen vorhandenen Roboter montiert oder in eine bestehende Station integriert werden. Auf Wunsch liefern wir die komplette Prüfzelle.",
      },
    ],
    ctaTitle: "Ihre Laserprüfung bremst die Linie?",
  },

  "bumper-beam": {
    cardTitle: "Schweißnahtprüfung am Stoßfängerquerträger",
    cardTeaser:
      "Crashrelevante Nähte an Querträger und Crashboxen werden zu 100 % geprüft, mit statischen oder robotergeführten Kameras.",
    metaTitle: "Schweißnahtprüfung Stoßfängerquerträger | IUNA AI",
    metaDescription:
      "Alle Schweißnähte an Stoßfängerquerträger und Crashbox automatisch prüfen, mit statischen oder robotergeführten Kameras und KI. Beratung anfragen.",
    serviceType: "Schweißnahtprüfung an Stoßfängerquerträgern mit KI-Bildverarbeitung",
    h1: "Automatische Schweißnahtprüfung für Stoßfängerquerträger",
    intro:
      "Der Stoßfängerquerträger, im Werk oft einfach Bumper genannt, ist das erste Bauteil, das bei einem Frontal- oder Heckaufprall Energie aufnimmt. Zusammen mit den Crashboxen leitet er die Kräfte gezielt in die Karosserie. Halten die Schweißnähte zwischen Querträger, Crashboxen und Anschraubplatten nicht, versagt das ganze Crashmanagement. Der IUNA Weld Inspector übernimmt die Schweißnahtprüfung am Stoßfängerquerträger vollautomatisch und dokumentiert jedes Teil.",
    heroAlt:
      "Schweißnahtprüfung Stoßfängerquerträger: schematische Darstellung mit statischen Kameras über Querträger und Crashboxen",
    galleryAlts: [
      "Vermessung einer Schweißnaht in Millimetern durch den IUNA Weld Inspector",
      "Schnittstellenanbindung des IUNA Weld Inspector an die Kunden-SPS bei statischem Kamera-Setup",
    ],
    challengeTitle: "Die Herausforderung: crashrelevante Nähte an gekrümmten Bauteilen",
    challenge: [
      "Stoßfängerquerträger sind lang, gebogen und haben Nähte an beiden Enden in unterschiedlichen Winkeln. Eine einzelne Kamera sieht nicht alle Nähte. Manuelle Sichtprüfung ist möglich, aber bei hohen Stückzahlen und wechselnden Varianten fehleranfällig.",
      "Zerstörende Prüfungen erfassen nur Stichproben, obwohl jedes Teil crashrelevant ist.",
    ],
    solutionTitle: "Die Lösung: statische oder robotergeführte Kameras mit KI-Auswertung",
    solution: [
      "Wie beim Cockpitträger sind zwei Aufbauten möglich. Beim statischen Aufbau erfassen mehrere fest montierte Kameras alle Nähte gleichzeitig, das ist die schnellste Variante und wird in der Serie häufig bevorzugt. Beim robotergeführten Aufbau fährt eine Kamera am Roboterarm die Prüfpositionen am eingespannten Querträger an, das ist flexibler bei vielen Varianten.",
      "Eine Drehtrommel wie beim Cockpitträger ist beim Stoßfängerquerträger in der Regel nicht nötig, weil die Nähte von wenigen Seiten aus sichtbar sind.",
      "Die KI erkennt und klassifiziert Fehler wie Poren, Risse, Bindefehler, Durchbrand und Spritzer. Regelbasierte Algorithmen prüfen Länge und Lage jeder Naht in Millimetern. Im Regelbetrieb liegt die Erkennungsgenauigkeit üblicherweise bei über 99 Prozent.",
    ],
    steps: [
      "Der Querträger kommt aus der Schweißzelle und wird in der Prüfvorrichtung gespannt.",
      "Statische Kameras oder eine robotergeführte Kamera nehmen alle Nähte auf, jede Aufnahme dauert rund 0,5 Sekunden.",
      "Der IUNA AI Server bewertet jede Naht als OK oder NG.",
      "Die SPS erhält das Ergebnis und schleust n. i. O.-Teile aus.",
      "Die 3D-Ansicht zeigt dem Nacharbeiter genau, welche Naht betroffen ist.",
    ],
    benefits: [
      "100 % Prüfung aller crashrelevanten Nähte statt Stichprobe.",
      "Aufbau nach Bedarf: statische Kameras für kürzeste Taktzeit oder robotergeführte Kamera für hohe Variantenvielfalt.",
      "Bewertung nach DIN EN ISO 5817 für Stahl bzw. DIN EN ISO 10042 für Aluminium.",
      "Lückenlose Dokumentation pro Bauteil für OEM-Audits.",
      "Schlüsselfertig mit Kamera, Beleuchtung, Server, SPS und auf Wunsch Prüfzelle.",
    ],
    faq: [
      {
        question: "Werden auch die Nähte an den Crashboxen geprüft?",
        answer:
          "Geprüft werden alle Nähte, die für die Kameras sichtbar sind, typischerweise zwischen Querträger, Crashboxen und Anschraubplatten. Welche Nähte im Einzelnen erfasst werden, legen wir in der Use-Case-Bewertung fest.",
      },
      {
        question: "Funktioniert die Prüfung bei Aluminium-Querträgern?",
        answer:
          "Die Bewertung unterscheidet nach Material: Stahl wird nach DIN EN ISO 5817 bewertet, Aluminium nach DIN EN ISO 10042.",
      },
      {
        question: "Kann eine Zelle mehrere Varianten prüfen?",
        answer: "Ja. Die Variante wird von der SPS übergeben, das System lädt dann das passende Prüfprogramm.",
      },
      {
        question: "Brauchen wir für die Prüfung einen Roboter?",
        answer:
          "Nein. Mit statischen Kameras kommt die Prüfung ohne Roboter aus. Ist ein Roboter vorhanden oder gewünscht, kann die Kamera daran montiert werden, wir unterstützen alle großen Robotermarken.",
      },
    ],
    ctaTitle: "Sie fertigen Stoßfängerquerträger und wollen jede Naht absichern?",
  },

  "excavator-cab": {
    cardTitle: "Schweißnahtprüfung an Baggerkabinen",
    cardTeaser:
      "Rund 600 MAG-Schweißnähte pro Kabine, einzeln vom Roboter angefahren und geprüft. Bereits umgesetzt bei einem der größten Hersteller der Welt.",
    metaTitle: "Schweißnahtprüfung Baggerkabine | IUNA AI",
    metaDescription:
      "Rund 600 MAG-Schweißnähte an Kabinen für Bau- und Landmaschinen automatisch prüfen und dokumentieren, mit Kameras und KI. Jetzt Beratung anfragen.",
    serviceType: "Schweißnahtprüfung an Fahrerkabinen für Baumaschinen mit KI-Bildverarbeitung",
    h1: "Automatische Schweißnahtprüfung für Baggerkabinen",
    intro:
      "Die Kabine eines Baggers schützt den Fahrer, wenn die Maschine kippt oder Material herabfällt. Ihr geschweißter Stahlrahmen muss deshalb halten, und er besteht aus mehreren hundert MAG-Schweißnähten. Der IUNA Weld Inspector prüft diese Nähte automatisch, bewertet jede einzelne und dokumentiert das Ergebnis pro Kabine. Kabinenprojekte haben wir bereits bei einem der größten Hersteller der Welt umgesetzt.",
    heroAlt:
      "Schweißnahtprüfung Baggerkabine: schematische Darstellung eines Kabinenrahmens mit robotergeführter Kamera und markierten Schweißnähten",
    galleryAlts: [
      "Schnittstellenanbindung des IUNA Weld Inspector an die Kunden-SPS bei robotergeführter Kamera",
      "Vermessung einer Schweißnaht in Millimetern durch den IUNA Weld Inspector",
    ],
    challengeTitle: "Die Herausforderung: hunderte Nähte an einer großen Baugruppe",
    challenge: [
      "Eine Kabine ist groß, räumlich komplex und hat Nähte auf allen Seiten, innen wie außen. Bei rund 600 Nähten pro Kabine ist eine vollständige Sichtprüfung durch Werker kaum durchzuhalten: Sie dauert lange, ermüdet, und einzelne Nähte werden leicht übersehen.",
      "Gleichzeitig sind die Anforderungen hoch. Kabinen müssen Überroll- und Steinschlagprüfungen (ROPS und FOPS) bestehen, und Hersteller wollen nachweisen können, dass jede Naht geprüft wurde.",
    ],
    solutionTitle: "Die Lösung: Ein Roboter fährt jede Naht an, die KI bewertet sie",
    solution: [
      "Bei Kabinen führt ein Roboter die Kamera. Die Taktzeit ist hier meist weniger kritisch als in der Automobilfertigung, deshalb kann der Roboter jede Naht einzeln und aus dem optimalen Blickwinkel anfahren. Das Ergebnis ist eine sehr genaue Prüfung jeder einzelnen Naht, die trotzdem deutlich schneller ist als ein laserbasiertes Prüfsystem. Eine Bildaufnahme dauert rund 0,5 Sekunden.",
      "Die KI erkennt und klassifiziert Fehler wie Poren, Risse, Durchbrand und Spritzer. Regelbasierte Algorithmen prüfen, ob jede Naht vorhanden ist, und messen Länge und Lage in Millimetern. Im Regelbetrieb liegt die Erkennungsgenauigkeit üblicherweise bei über 99 Prozent.",
      "Das Prinzip ist nicht auf Bagger beschränkt. Es gilt genauso für Kabinen von Radladern, Traktoren und anderen Bau- und Landmaschinen sowie für ähnliche große Schweißbaugruppen.",
    ],
    steps: [
      "Die geschweißte Kabine fährt in die Prüfstation und wird positioniert.",
      "Der Roboter fährt mit der Kamera jede Naht an, jede Aufnahme dauert rund 0,5 Sekunden.",
      "Der IUNA AI Server bewertet jede der rund 600 Nähte als OK oder NG.",
      "Das Ergebnis geht an die SPS und wird pro Kabine gespeichert.",
      "Die 3D-Ansicht zeigt dem Nacharbeiter, welche Nähte betroffen sind und warum.",
    ],
    benefits: [
      "100 % Prüfung aller Nähte, auch bei mehreren hundert Nähten pro Bauteil.",
      "Keine übersehenen oder fehlenden Nähte mehr an sicherheitsrelevanten Strukturen.",
      "Lückenlose Dokumentation pro Kabine als Nachweis gegenüber Kunden und Auditoren.",
      "Sehr genaue Prüfung jeder Naht und trotzdem deutlich schneller als laserbasierte Systeme.",
      "Erfahrung aus Kabinenprojekten bei einem der größten Hersteller der Welt.",
    ],
    faq: [
      {
        question: "Wie viele Schweißnähte lassen sich an einer Kabine prüfen?",
        answer:
          "In umgesetzten Projekten werden rund 600 MAG-Schweißnähte pro Kabine geprüft. Die Zahl der Nähte ist nicht begrenzt, sie bestimmt nur die Zahl der Bildaufnahmen und damit die Prüfzeit.",
      },
      {
        question: "Funktioniert die Prüfung auch für andere Kabinen und große Schweißbaugruppen?",
        answer:
          "Ja. Das System eignet sich für Kabinen von Baggern, Radladern und Traktoren ebenso wie für andere große Schweißbaugruppen aus Stahl, etwa Rahmen und Ausleger.",
      },
      {
        question: "Wie lange dauert die Prüfung einer Kabine?",
        answer:
          "Die Prüfzeit ergibt sich aus der Bewegungszeit des Roboters plus rund 0,5 Sekunden pro Bildaufnahme. Weil die Taktzeit bei Kabinen meist weniger kritisch ist als in der Automobilfertigung, fahren wir jede Naht sehr genau an und sind dennoch deutlich schneller als ein Lasersystem.",
      },
      {
        question: "Wie viele Teile braucht die KI zum Einlernen?",
        answer:
          "Die meisten Unregelmäßigkeiten erkennt unser Foundation-Modell an Ihren Teilen sofort, ganz ohne Einlernen. Für das kundenspezifische Einlernen empfehlen wir, wenn möglich, etwa 10 reale Schweißnähte mit Fehlern je relevanter Fehlerklasse. Je mehr, desto besser.",
      },
    ],
    ctaTitle: "Sie fertigen Kabinen oder große Schweißbaugruppen?",
  },

  "body-in-white": {
    cardTitle: "Schweißnahtprüfung an der Karosserie",
    cardTeaser:
      "Vorhandensein, Länge und Fehler jeder Naht werden über mehrere Stationen automatisch geprüft, in der Serie mit über 200 Kameras.",
    metaTitle: "Schweißnahtprüfung Karosserie | IUNA AI",
    metaDescription:
      "Poren, Risse und Durchbrände an der Rohkarosserie automatisch erkennen, über mehrere Stationen, für MIG und MAG. Referenz: über 200 Kameras bei Audi.",
    serviceType: "Schweißnahtprüfung im Karosseriebau mit KI-Bildverarbeitung",
    h1: "KI-Schweißnahtprüfung im Karosseriebau",
    intro:
      "In einer Rohkarosserie stecken hunderte Fügestellen, darunter viele MIG- und MAG-Schweißnähte an tragenden Strukturen. Fehler wie Poren, Risse oder Durchbrand bleiben ohne Prüfung oft bis zum Kunden unentdeckt. Der IUNA Weld Inspector automatisiert die Schweißnahtprüfung an der Karosserie über mehrere Stationen hinweg. Er prüft, ob jede Naht vorhanden ist, ob sie die richtige Länge hat und ob Schweißfehler vorliegen.",
    heroAlt: "Schweißnahtprüfung Karosserie: Kamerasystem prüft die Schweißnähte einer Fahrzeugkarosserie im Lichttunnel",
    galleryAlts: [
      "IUNA Auto Scanner im Karosseriebau: Bedienoberfläche mit Karosserieansichten vor dem Lichttunnel",
      "Automatische Erkennung einer Schweißnaht durch die IUNA Software",
    ],
    challengeTitle: "Die Herausforderung: Qualität über die ganze Karosserie sichern",
    challenge: [
      "Im Karosseriebau werden Nähte an unterschiedlichen Stationen gesetzt, von Unterbau bis Seitenwand. Manuelle Sichtprüfung am fahrenden Band ist kaum vollständig möglich.",
      "Fehler, die spät entdeckt werden, verursachen teure Nacharbeit oder im schlimmsten Fall Rückrufe. Gleichzeitig verlangen OEM-Qualitätsvorgaben eine dokumentierte Prüfung.",
    ],
    solutionTitle: "Die Lösung: Prüfung an jeder relevanten Station",
    solution: [
      "IUNA AI hat die automatische Karosserieprüfung als Entwicklungspartner der Audi AG mit aufgebaut, vom ersten Auto Scanner bis zur heutigen Version im Karosseriebau. In diesem Projekt sind insgesamt über 200 Industriekameras im Einsatz, verteilt über mehrere Stationen im Fertigungsprozess. Jede einzelne Naht wird dort geprüft, wo sie entsteht. Die Kameras sind statisch montiert oder robotergeführt.",
      "Die Software prüft drei Dinge: Vorhandensein der Naht, Nahtlänge und Schweißfehler wie Poren, Risse und Durchbrände. Unterstützt werden MIG- und MAG-Verfahren. Fehler werden automatisch erkannt und nach Fehlerart klassifiziert. Im Regelbetrieb liegt die Erkennungsgenauigkeit üblicherweise bei über 99 Prozent.",
    ],
    reference: {
      lead: "Unser Kamerapartner Basler beschreibt das Projekt ausführlich:",
      label: "Basler Customer Story: Schweißnahtprüfung mit über 200 Kameras",
      url: "https://www.baslerweb.com/de-de/use-cases/iuna-ai-systems/",
    },
    steps: [
      "Die Karosserie erreicht eine Prüfstation, zum Beispiel einen Lichttunnel.",
      "Die Kameras der Station nehmen die definierten Nähte auf.",
      "Die KI bewertet jede Naht und vergleicht sie mit Soll-Position und Soll-Länge.",
      "Ergebnisse gehen an die Steuerung und in die Qualitätsdatenbank.",
      "Werker sehen in der Bedienoberfläche, welche Naht wo nachgearbeitet werden muss.",
    ],
    benefits: [
      "Vollständige Prüfung der gesamten Karosserie statt einzelner Stichproben.",
      "Fehler werden an der Station erkannt, an der sie entstehen, nicht erst am Bandende.",
      "Einheitliche Bewertung nach DIN EN ISO 5817 und DIN EN ISO 17637 über alle Schichten.",
      "Dokumentation pro Fahrzeug für Audits und Rückverfolgbarkeit.",
      "Erprobt in der Serienfertigung eines Premium-OEM mit über 200 Kameras.",
    ],
    faq: [
      {
        question: "Kann der Weld Inspector auch Schweißpunkte prüfen?",
        answer:
          "Ja. Das System erkennt fehlende oder falsch positionierte Schweißpunkte und bewertet Elektrodeneindrücke und Spritzer.",
      },
      {
        question: "Wie viele Stationen braucht man?",
        answer:
          "Das hängt davon ab, wo die kritischen Nähte entstehen. Wir legen die Stationen gemeinsam in der Use-Case-Bewertung fest.",
      },
      {
        question: "Werden Lötnähte auch geprüft?",
        answer: "Ja, Hartlötverbindungen etwa an Heckklappen werden nach DIN EN ISO 18279 bewertet.",
      },
    ],
    ctaTitle: "Sie wollen Schweißfehler im Karosseriebau früher finden?",
  },

  "spot-weld": {
    cardTitle: "Prüfung von Schweißpunkten",
    cardTeaser:
      "Anwesenheit, Position und Abstände jedes Schweißpunkts werden mit Kameras zu 100 % geprüft. Bereits produktiv im Einsatz bei einem der größten Automobilhersteller der Welt.",
    metaTitle: "Schweißpunktprüfung mit Kamera und KI | IUNA AI",
    metaDescription:
      "Punktschweißverbindungen automatisch prüfen: Anwesenheit, Position, Rand- und Punktabstand jedes Schweißpunkts nach OEM-Prüfvorschrift. Beratung anfragen.",
    serviceType: "Optische Prüfung von Punktschweißverbindungen mit KI-Bildverarbeitung",
    h1: "Automatische Prüfung von Schweißpunkten",
    intro:
      "Im Karosseriebau halten tausende Schweißpunkte die Blechteile zusammen. Fehlt ein Punkt oder sitzt er zu nah am Rand, ist die Verbindung schwächer als ausgelegt. Der IUNA Weld Inspector prüft Punktschweißverbindungen mit Kameras direkt in der Linie: Ist jeder Schweißpunkt vorhanden, sitzt er an der richtigen Stelle und stimmen die Abstände? Wir prüfen Schweißpunkte bereits produktiv bei einem der größten Automobilhersteller der Welt.",
    heroAlt:
      "Schweißpunktprüfung: schematische Darstellung mit statischen Kameras über einem Blechbauteil, Schweißpunkte als i. O. und n. i. O. markiert",
    galleryAlts: [],
    challengeTitle: "Die Herausforderung: viele Punkte, wenig Zeit, Prüfung nur in Stichproben",
    challenge: [
      "Ein einzelnes Blechbauteil trägt oft weit über hundert Schweißpunkte. Die Prüfvorschriften der Hersteller verlangen für jeden Punkt, dass er vorhanden ist, an der gezeichneten Position sitzt und Mindestabstände zum Blechrand, zum Radius und zum Nachbarpunkt einhält.",
      "In der Praxis prüfen Werker das mit dem Auge und mit Schablonen, meist nur an Stichproben. Ein fehlender Punkt nach einem Kappenwechsel, einer Programmänderung oder einem Zangenfehler fällt so manchmal erst viele Teile später auf.",
    ],
    solutionTitle: "Die Lösung: Kameras finden und vermessen jeden Schweißpunkt",
    solution: [
      "Kameras nehmen alle Flansche des Bauteils auf. Die KI findet den Elektrodeneindruck jedes Schweißpunkts im Bild, auch bei wechselndem Glanz, Öl oder Zinkschicht. Regelbasierte Algorithmen vergleichen anschließend Anzahl und Position mit dem Sollzustand und messen die Abstände zum Rand, zum Radius und zum Nachbarpunkt.",
      "Je nach Bauteil und Taktzeit arbeitet die Prüfung mit fest montierten Kameras oder mit einer Kamera am Roboter. Die Grenzwerte übernehmen wir aus Ihrer Prüfvorschrift oder Zeichnung.",
      "Die Kameraprüfung bewertet die äußeren Merkmale. Die Festigkeit der Verbindung weisen Sie weiterhin mit Meißelprüfung oder Ultraschall nach, allerdings gezielter, weil jedes Bauteil bereits lückenlos auf Anwesenheit und Lage geprüft ist.",
    ],
    steps: [
      "Das Bauteil kommt aus der Schweißstation und liegt in der Vorrichtung oder am Greifer.",
      "Statische Kameras oder eine robotergeführte Kamera nehmen alle Flansche mit Schweißpunkten auf.",
      "Der IUNA AI Server findet jeden Schweißpunkt und prüft Anwesenheit, Position und Abstände.",
      "Die SPS erhält pro Bauteil das Ergebnis OK oder NG und schleust n. i. O.-Teile aus.",
      "Die Bedienoberfläche zeigt, welcher Schweißpunkt betroffen ist und warum.",
    ],
    benefits: [
      "100 % Prüfung aller sichtbaren Schweißpunkte statt Stichprobe.",
      "Fehlende oder falsch gesetzte Punkte fallen am ersten betroffenen Bauteil auf, nicht erst im Audit.",
      "Prüfung nach den äußeren Qualitätsmerkmalen Ihrer OEM-Prüfvorschrift.",
      "Bild und Ergebnis jedes Schweißpunkts werden pro Bauteil dokumentiert.",
      "Schlüsselfertig mit Kamera, Beleuchtung, Server und SPS-Anbindung.",
    ],
    faq: [
      {
        question: "Kann eine Kamera die Festigkeit eines Schweißpunkts prüfen?",
        answer:
          "Nein. Linsendurchmesser und Festigkeit liegen im Inneren der Verbindung und werden weiterhin per Meißelprüfung, Ultraschall oder zerstörender Prüfung nachgewiesen. Die Kamera prüft die äußeren Merkmale an jedem Bauteil: Anwesenheit, Position und Abstände.",
      },
      {
        question: "Nach welcher Norm wird geprüft?",
        answer:
          "Für Schweißpunkte gelten meist herstellereigene Prüfvorschriften. Wir richten die Prüfung nach der Vorschrift ein, die für Ihr Bauteil gilt, und übernehmen die Grenzwerte daraus.",
      },
      {
        question: "Wie viele Schweißpunkte kann das System pro Bauteil prüfen?",
        answer:
          "Eine feste Obergrenze gibt es nicht. Eine Aufnahme erfasst in der Regel mehrere Schweißpunkte gleichzeitig. Wie viele Kameras oder Roboterpositionen nötig sind, hängt von Bauteilgröße, Zugänglichkeit und Taktzeit ab.",
      },
      {
        question: "Funktioniert das auch bei verzinkten oder geölten Blechen?",
        answer:
          "Ja. Die KI ist auf unterschiedliche Oberflächen trainiert. Wichtig ist, dass der Elektrodeneindruck an der Oberfläche sichtbar und nicht durch Dichtmasse oder andere Bauteile verdeckt ist.",
      },
      {
        question: "Gibt es eine Referenz?",
        answer:
          "Ja. Wir prüfen Schweißpunkte bereits produktiv bei einem der größten Automobilhersteller der Welt. Details zum Projekt unterliegen der Vertraulichkeit.",
      },
    ],
    ctaTitle: "Sie wollen jeden Schweißpunkt absichern?",
  },

  "presence-check": {
    cardTitle: "Anwesenheitskontrolle in der Montage",
    cardTeaser:
      "Muttern, Schrauben, Bolzen, Clips und Bohrungen werden in einem einzigen Prüfzyklus kontrolliert.",
    metaTitle: "Anwesenheitskontrolle in der Montage | IUNA AI",
    metaDescription:
      "Muttern, Schrauben, Bolzen, Clips und Bohrungen in einem Prüfzyklus kontrollieren. KI-Kamerasystem für die Linie. Jetzt Demo anfragen.",
    serviceType: "Anwesenheitskontrolle mit KI-Bildverarbeitung",
    h1: "Anwesenheitskontrolle in der Montage mit KI-Bildverarbeitung",
    intro:
      "Eine fehlende Mutter, ein vergessener Clip oder eine nicht gesetzte Schraube: Solche Montagefehler sind klein, aber teuer, wenn sie erst beim Kunden auffallen. Die Anwesenheitskontrolle von IUNA AI prüft automatisch, ob alle erforderlichen Komponenten verbaut sind. Muttern, Schrauben, Bolzen, Clips und Bohrungen werden im selben Prüfzyklus kontrolliert, direkt in der Linie.",
    heroAlt: "Anwesenheitskontrolle in der Montage: Kamera prüft, ob alle Komponenten am Bauteil vorhanden sind",
    galleryAlts: ["Anwesenheitskontrolle von Kleinteilen an einem Bauteil mit dem IUNA Assembly Inspector"],
    challengeTitle: "Die Herausforderung: viele Merkmale, viele Varianten",
    challenge: [
      "Moderne Baugruppen haben dutzende Kleinteile, und mit jeder Fahrzeugvariante ändert sich, welche Teile vorhanden sein müssen.",
      "Klassische regelbasierte Bildverarbeitung stößt hier schnell an Grenzen: Reflexionen, wechselnde Oberflächen und Lagetoleranzen führen zu Fehlalarmen oder übersehenen Fehlern. Manuelle Kontrolle ist bei hoher Stückzahl kaum zuverlässig.",
    ],
    solutionTitle: "Die Lösung: KI-Modelle, trainiert auf Ihre Bauteile",
    solution: [
      "Der IUNA Assembly Inspector kombiniert hochauflösende Industriekameras mit KI-Modellen, die wir individuell auf Ihre Bauteile trainieren. Das System lernt, wie ein korrekt verbautes Teil aussieht, und erkennt zuverlässig, wenn etwas fehlt oder falsch sitzt.",
      "Mehrere Merkmale werden in einer einzigen Aufnahme geprüft. Durch Multi-GPU-Verarbeitung hält das System auch kurze Taktzeiten ein.",
    ],
    steps: [
      "Das Bauteil erreicht die Prüfposition, die Kamera löst aus.",
      "Die KI prüft alle definierten Merkmale gleichzeitig.",
      "Das Ergebnis OK oder NOK geht an die SPS.",
      "Die Bedienoberfläche markiert fehlende Teile direkt im Bild.",
      "Neue Varianten werden per Konfiguration ergänzt, ohne neue Hardware.",
    ],
    benefits: [
      "Vermeidet kostspielige Montagefehler, Nacharbeit und Reklamationen.",
      "Prüft viele Merkmale in einem Zyklus statt nacheinander.",
      "Robust gegenüber Reflexionen und Toleranzen dank KI statt starrer Regeln.",
      "Anpassbar an neue Bauteile und Montagekonfigurationen.",
      "Einfache Integration über PROFINET oder EtherNet/IP.",
    ],
    examples:
      "Im Karosserie- und Komponentenbau prüft die Anwesenheitskontrolle zum Beispiel, ob alle Einpressmuttern und Schweißbolzen an einem Blechteil gesetzt sind. In der Montage kontrolliert sie Clips an Verkleidungen, Stopfen in Bohrungen oder Schrauben an Halterungen. Auch Bohrungen selbst lassen sich prüfen: Ist das Loch vorhanden, frei und an der richtigen Stelle?",
    faq: [
      {
        question: "Welche Teile kann die Anwesenheitskontrolle erkennen?",
        answer:
          "Typisch sind Muttern, Schrauben, Bolzen, Clips, Bohrungen, Stopfen und Steckverbinder. Grundsätzlich kann jedes sichtbare Merkmal geprüft werden.",
      },
      {
        question: "Wie viele Bilder brauchen Sie zum Training?",
        answer:
          "Das hängt vom Anwendungsfall ab. Meist reichen rund 10 Gutteile (i. O.) und 10 Fehlerteile (n. i. O.) für den Start.",
      },
      {
        question: "Kann eine Station mehrere Varianten prüfen?",
        answer:
          "Ja. Die Variante wird von der SPS oder per Code übergeben, das System prüft dann die passenden Merkmale.",
      },
      {
        question: "Was unterscheidet das von klassischer Bildverarbeitung?",
        answer:
          "Klassische Systeme arbeiten mit festen Schwellwerten. Die KI lernt aus Beispielen und bleibt bei wechselnden Bedingungen stabil.",
      },
    ],
    ctaTitle: "Sie wollen Montagefehler vor dem Versand stoppen?",
  },

  ocr: {
    cardTitle: "OCR in der Industrie",
    cardTeaser:
      "Datumscodes, Seriennummern und Teilekennungen werden sicher gelesen, auch bei Lasergravur und Nadelprägung.",
    metaTitle: "OCR in der Industrie: Codes sicher lesen | IUNA AI",
    metaDescription:
      "Datumscodes, Seriennummern und Teilekennungen lesen, auch bei Lasergravur und Nadelprägung. Für lückenlose Rückverfolgbarkeit.",
    serviceType: "Industrielle OCR und Code-Lesung mit KI-Bildverarbeitung",
    h1: "OCR in der Industrie für lückenlose Rückverfolgbarkeit",
    intro:
      "Datumscodes, Seriennummern und Teilekennungen sind die Grundlage für Rückverfolgbarkeit in der Fertigung. Werden sie falsch gelesen oder gar nicht erfasst, fehlt im Reklamationsfall der Nachweis. Das OCR-System von IUNA AI liest und prüft Klarschrift und Codes auf Bauteilen automatisch, auch auf schwierigen Oberflächen. So wird OCR in der Industrie zu einem verlässlichen Baustein der Qualitätssicherung.",
    heroAlt: "OCR in der Industrie: IUNA System liest Seriennummer und Datumscode auf einem Bauteil",
    galleryAlts: [],
    challengeTitle: "Die Herausforderung: schwer lesbare Markierungen",
    challenge: [
      "Industrielle Kennzeichnungen sind selten sauber gedruckt. Lasergravuren auf Metall, Nadelprägungen mit wenig Kontrast, verschmutzte oder gekrümmte Oberflächen bringen Standard-OCR schnell an ihre Grenzen.",
      "Manuelles Abtippen ist fehleranfällig und kostet Zeit.",
    ],
    solutionTitle: "Die Lösung: KI-OCR für industrielle Markierungen",
    solution: [
      "Der IUNA Assembly Inspector nutzt KI-Modelle, die auf industrielle Schriften und Oberflächen trainiert sind. Er verarbeitet unterschiedliche Schriftarten, Größen und Markierungsverfahren wie Lasergravur, Nadelprägung und Druck.",
      "Zusätzlich liest er QR-Codes, Data-Matrix-Codes und Barcodes. Die Ergebnisse werden mit Sollwerten abgeglichen, so fällt ein falsches Teil sofort auf.",
    ],
    steps: [
      "Die Kamera erfasst die Markierung am Bauteil.",
      "Die KI liest Text und Codes aus.",
      "Das System prüft Format und Inhalt gegen die Vorgabe, etwa die erwartete Teilenummer.",
      "Das Ergebnis geht an SPS und auf Wunsch an MES oder ERP.",
      "Jedes Bauteil ist damit eindeutig dokumentiert.",
    ],
    benefits: [
      "Lückenlose Rückverfolgbarkeit vom Bauteil bis zur Charge.",
      "Verwechslungen werden erkannt, bevor ein falsches Teil verbaut wird.",
      "Kein manuelles Abtippen mehr.",
      "Funktioniert auf Metall, Kunststoff und Etiketten.",
      "Anbindung an MES- und ERP-Systeme.",
    ],
    examples:
      "In der Automobilzulieferung liest das System Datumscodes auf Gussteilen, Seriennummern auf Sitz- und Strukturbauteilen oder Teilenummern auf Etiketten von Kabelbäumen. Vor der Montage stellt es sicher, dass die richtige Teilevariante verbaut wird. Nach der Montage verknüpft es die Seriennummern aller Komponenten mit der Baugruppe. So lässt sich im Reklamationsfall genau eingrenzen, welche Teile betroffen sind, statt ganze Produktionstage zurückzurufen.",
    faq: [
      {
        question: "Kann das System nadelgeprägte Zeichen lesen?",
        answer: "Ja. Nadelprägung, Lasergravur und Druck werden unterstützt.",
      },
      {
        question: "Liest das System auch Codes?",
        answer: "Ja, QR-Codes, Data-Matrix-Codes und Barcodes, inklusive Prüfung der Lesbarkeit.",
      },
      {
        question: "Was passiert bei einem unleserlichen Code?",
        answer: "Das Teil wird als NOK gemeldet und kann manuell nachgeprüft werden.",
      },
      {
        question: "Ist OCR auch mit anderen Prüfungen kombinierbar?",
        answer: "Ja. In derselben Station kann zum Beispiel zusätzlich eine Anwesenheitskontrolle laufen.",
      },
    ],
    ctaTitle: "Sie brauchen sichere Rückverfolgbarkeit?",
  },

  "dimensional-measurement": {
    cardTitle: "Optische Maßprüfung in der Linie",
    cardTeaser:
      "Kritische Maße werden mit Submillimeter-Genauigkeit gegen die CAD-Vorgabe geprüft, bei jedem Bauteil.",
    metaTitle: "Optische Maßprüfung inline | IUNA AI",
    metaDescription:
      "Kritische Maße mit Submillimeter-Genauigkeit gegen CAD prüfen, direkt in der Linie, mit Messbericht pro Bauteil. Jetzt Beratung anfragen.",
    serviceType: "Optische Maßprüfung mit Computer Vision",
    h1: "Optische Maßprüfung direkt in der Produktionslinie",
    intro:
      "Wenn Bohrungen, Abstände oder Winkel nicht stimmen, passen Bauteile in der Montage nicht zusammen. Meist fällt das erst spät auf, oft erst beim Kunden. Die optische Maßprüfung von IUNA AI misst kritische Maße direkt in der Linie und vergleicht sie mit den CAD-Vorgaben, mit Submillimeter-Genauigkeit.",
    heroAlt: "Optische Maßprüfung: Kamera vermisst ein Bauteil mit eingeblendeter Maßskala",
    galleryAlts: [
      "Rendering der optischen Maßprüfung mit Messskala am Bauteil",
      "Vermessung einer Schweißnaht in Millimetern",
    ],
    challengeTitle: "Die Herausforderung: messen, ohne den Takt zu bremsen",
    challenge: [
      "Koordinatenmessmaschinen sind genau, aber langsam und stehen im Messraum. Geprüft wird deshalb nur eine Stichprobe. Abweichungen, die zwischen zwei Stichproben entstehen, etwa durch Werkzeugverschleiß oder verrutschte Spannvorrichtungen, bleiben lange unentdeckt.",
      "Manuelle Lehren sind schnell, liefern aber keine Messwerte für die Prozessregelung.",
    ],
    solutionTitle: "Die Lösung: Computer Vision mit CAD-Abgleich",
    solution: [
      "Der IUNA Assembly Inspector nutzt hochauflösende Industriekameras und fortschrittliche Computer Vision, um Maße direkt am Bauteil zu bestimmen. Gemessen werden Lochabstände, Durchmesser, Winkel, Spalte sowie Maß- und Lagetoleranzen.",
      "Mehrere Dimensionen werden gleichzeitig erfasst. Abweichungen von den CAD-Spezifikationen werden sofort erkannt und im Messbericht dokumentiert.",
    ],
    steps: [
      "Das Bauteil wird in der Linie in definierter Lage erfasst.",
      "Die Software misst alle definierten Merkmale gleichzeitig.",
      "Die Messwerte werden mit den Toleranzen aus der CAD-Vorgabe verglichen.",
      "Das Ergebnis geht an die SPS, Teile außerhalb der Toleranz werden ausgeschleust.",
      "Alle Messwerte fließen in einen Messbericht für die Qualitätssicherung.",
    ],
    benefits: [
      "100 % Messung in der Linie statt Stichprobe im Messraum.",
      "Frühe Erkennung von Prozessdrift, bevor Ausschuss entsteht.",
      "Messwerte statt nur i. O./n. i. O., als Grundlage für SPC und Prozessoptimierung.",
      "Umfassende Messberichte für Kunden und Audits.",
      "Geeignet für Karosserieteile, Strukturbauteile und komplexe Komponenten.",
    ],
    examples:
      "Typische Aufgaben sind die Lageprüfung von Bohrungen in Blechteilen, die Messung von Abständen zwischen Befestigungspunkten an Strukturbauteilen oder die Kontrolle von Spaltmaßen an Baugruppen. Auch die Maße von Schweißnähten selbst, etwa Länge und Breite in Millimetern, misst das System, dann über den Weld Inspector.",
    faq: [
      {
        question: "Wie genau misst das System?",
        answer:
          "Kritische Maße werden mit Submillimeter-Genauigkeit gemessen. Die konkrete Genauigkeit hängt von Bauteilgröße und Kamera ab.",
      },
      {
        question: "Ersetzt das die Koordinatenmessmaschine?",
        answer:
          "Nicht vollständig. Die optische Maßprüfung ergänzt die KMM: Sie prüft jedes Teil in der Linie, die KMM bleibt für Erstmuster und Detailanalysen.",
      },
      {
        question: "Brauchen Sie CAD-Daten?",
        answer: "Ja, die Sollmaße und Toleranzen kommen idealerweise direkt aus den CAD- oder Zeichnungsdaten.",
      },
      {
        question: "Lassen sich Messwerte exportieren?",
        answer: "Ja, die Messberichte können gespeichert und an Qualitätssysteme übergeben werden.",
      },
    ],
    ctaTitle: "Sie wollen jedes Teil messen statt nur Stichproben?",
  },

  "assembly-verification": {
    cardTitle: "Montagekontrolle mit KI",
    cardTeaser:
      "Das System prüft, ob Baugruppen vollständig, richtig positioniert und korrekt verbunden sind, inklusive Kabeln und Schläuchen.",
    metaTitle: "Montagekontrolle mit KI-Kamerasystem | IUNA AI",
    metaDescription:
      "Prüfen, ob Baugruppen vollständig, richtig positioniert und korrekt verbunden sind, inklusive Kabel- und Schlauchverlegung. Demo anfragen.",
    serviceType: "Montagekontrolle mit KI-Bildverarbeitung",
    h1: "Montagekontrolle mit KI: Baugruppen automatisch verifizieren",
    intro:
      "Komplexe Baugruppen bestehen aus vielen Teilen, Leitungen und Steckverbindungen. Ein Teil kann vorhanden, aber verdreht sein, ein Kabel kann richtig gesteckt, aber falsch verlegt sein. Die Montagekontrolle mit KI von IUNA AI prüft deshalb nicht nur, ob Teile da sind, sondern auch, ob sie richtig positioniert, ausgerichtet und verbunden sind.",
    heroAlt: "Montagekontrolle mit KI: Baugruppe eines Cockpitträgers als Beispiel für die automatische Verifikation",
    galleryAlts: [],
    challengeTitle: "Die Herausforderung: Fehler, die man nicht auf den ersten Blick sieht",
    challenge: [
      "Montagefehler wie vertauschte Varianten, falsch verlegte Schläuche oder nicht eingerastete Stecker sind für Werker im Takt schwer zu erkennen.",
      "Sie führen zu Funktionsfehlern, Geräuschen oder Ausfällen im Feld. Mit wachsender Variantenvielfalt steigt das Risiko weiter.",
    ],
    solutionTitle: "Die Lösung: KI-gestützte Verifikation der gesamten Baugruppe",
    solution: [
      "Der IUNA Assembly Inspector vergleicht jede Baugruppe mit ihrem Sollzustand. Die KI prüft Anwesenheit, Position und Ausrichtung jedes Teils sowie die Verlegung von Kabeln und Schläuchen.",
      "Ein Beispiel aus der Praxis: Bei der Rad- und Reifenmontage für OEMs vergleicht das System Farbe und Form von Ventil und Ventilkappe mit dem Sollwert aus der Datenbank. So werden falsche Kombinationen vor der Auslieferung erkannt.",
    ],
    steps: [
      "Die fertige Baugruppe erreicht die Prüfstation.",
      "Eine oder mehrere Kameras erfassen die Baugruppe.",
      "Die KI prüft alle Merkmale gegen den Sollzustand der jeweiligen Variante.",
      "Das Ergebnis geht an die SPS, Abweichungen werden im Bild markiert.",
      "Der Werker korrigiert gezielt, statt den Fehler an der ganzen Baugruppe zu suchen.",
    ],
    benefits: [
      "Weniger Funktionsfehler und Feldausfälle.",
      "Sicher bei hoher Variantenvielfalt, da die Variante automatisch übergeben wird.",
      "Prüfung von Position, Ausrichtung und Verlegung in einem Schritt.",
      "Vermeidet Rücksendungen, bevor das Teil das Werk verlässt.",
      "Individuell trainierte KI-Modelle für Ihre Baugruppen.",
    ],
    faq: [
      {
        question: "Was ist der Unterschied zur Anwesenheitskontrolle?",
        answer:
          "Die Anwesenheitskontrolle prüft, ob ein Teil da ist. Die Montagekontrolle prüft zusätzlich, ob es richtig sitzt, richtig ausgerichtet und richtig verbunden ist.",
      },
      {
        question: "Kann das System Kabel- und Schlauchverlegung prüfen?",
        answer: "Ja, die Verlegung von Kabeln und Schläuchen gehört zu den Standardprüfungen.",
      },
      {
        question: "Funktioniert das auch bei vielen Varianten?",
        answer:
          "Ja. Die Variante kommt von der SPS oder aus einem gelesenen Code, das System wählt den passenden Sollzustand.",
      },
      {
        question: "Wie läuft ein Projekt ab?",
        answer:
          "In vier Schritten: Bewertung des Anwendungsfalls, Installation der Hardware, Training und Konfiguration der KI-Modelle, danach autonome Prüfung.",
      },
    ],
    ctaTitle: "Sie wollen Montagefehler sicher ausschließen?",
  },
}
