"use client"

import Image from "next/image"
import {
  Check,
  Zap,
  Shield,
  Cpu,
  DollarSign,
  Target,
  Gauge,
  Camera,
  Eye,
  Server,
  Monitor,
  Globe,
  Lightbulb,
  ChevronRight,
  ChevronLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"
import { UseCaseLinks } from "@/components/use-case-links"
import { ProductFaq } from "@/components/product-faq"

const integrationOptions = [
  {
    id: 1,
    title: "Robotergeführte Industriekamera",
    description:
      "Die Industriekamera ist am Roboterarm montiert und ermöglicht eine flexible Inspektion stationärer Teile aus mehreren Winkeln.",
    image: "/images/interface-weld-inspector-robot-mounted.jpg",
  },
  {
    id: 2,
    title: "Statische Kamera mit Roboter-Handling",
    description:
      "Eine statisch montierte Kamera inspiziert Teile, die von einem Produkthandhabungsroboter präsentiert werden.",
    image: "/images/interface-weld-inspector-static-camera.jpg",
  },
  {
    id: 3,
    title: "Vollständig statisches Multi-Kamera-Setup",
    description:
      "Mehrere statisch montierte Kameras inspizieren Teile ohne Roboter. Ideal für Anwendungen mit hohem Durchsatz.",
    image: "/images/interface-weld-inspector-complete-static.jpg",
  },
]

export default function AssemblyInspectorPage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % integrationOptions.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + integrationOptions.length) % integrationOptions.length)
  }

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] w-full">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/header-ai-scanner.jpeg"
            alt="IUNA Assembly Inspector - Automatisiertes visuelles Inspektionssystem"
            fill
            className="object-cover brightness-[0.4]"
            priority
          />
        </div>
        <div className="container relative z-10 flex min-h-[60vh] flex-col justify-center px-4 pb-12 pt-32 sm:px-6 lg:px-8">
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Automatisierte Montagekontrolle mit KI: der IUNA Assembly Inspector
          </h1>
          <div className="mt-4 h-1 w-32 bg-primary md:mt-6 md:w-48"></div>
          <p className="mt-6 max-w-2xl text-xl text-gray-200 sm:text-2xl">
            Komplettsystem für die Montage- und Anwesenheitskontrolle: Kameras, Beleuchtung, Software und KI-Modelle
            aus einer Hand, in Betrieb genommen durch uns oder unsere Integrationspartner.
          </p>
          <div className="mt-8">
            <Link href="/de/contact#contact-form">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90">
                Vertrieb kontaktieren
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* System, not a toolkit */}
      <section className="bg-gray-50 py-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Komplettsystem statt Baukasten</h2>
            <p className="mt-4 text-lg text-gray-600">Viele KI-Angebote für die visuelle Prüfung sind Software-Frameworks oder Smart-Kameras: Sie bekommen die Werkzeuge, konfigurieren, labeln und trainieren aber selbst, und ob die Prüfung zuverlässig funktioniert, zeigt sich erst im eigenen Projekt. Von IUNA bekommen Sie eine Montagekontrolle, die in Ihrer Produktion läuft.</p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <h3 className="text-xl font-bold text-gray-900">Software-Framework oder Smart-Kamera</h3>
              <p className="mt-1 text-sm text-gray-500">Sie konfigurieren und trainieren selbst</p>
              <ul className="mt-6 space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400"></span>
                    <span className="text-gray-600">Kameras und Beleuchtung auswählen und das System selbst einrichten</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400"></span>
                    <span className="text-gray-600">Bilddaten sammeln, labeln und die Modelle selbst trainieren</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400"></span>
                    <span className="text-gray-600">Begrenzte Rechenleistung einer Smart-Kamera beschränkt die Größe der KI-Modelle</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400"></span>
                    <span className="text-gray-600">Anbindung an SPS und Linie, Inbetriebnahme und Ergebnis bleiben bei Ihnen</span>
                  </li>
              </ul>
            </div>
            <div className="rounded-2xl border-2 border-primary bg-primary/5 p-8 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900">IUNA Assembly Inspector</h3>
              <p className="mt-1 text-sm font-medium text-primary">Komplettsystem aus einer Hand</p>
              <ul className="mt-6 space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-gray-800">Kameras, Beleuchtung, KI-Server und SPS: Hardware von uns ausgewählt und geliefert</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-gray-800">Wir labeln die Bilder und trainieren die KI-Modelle für Ihre Teile, Sie müssen nichts selbst trainieren</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-gray-800">IUNA AI Server mit NVIDIA-GPU führt weit größere neuronale Netze aus als eine Smart-Kamera</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-gray-800">Inbetriebnahme durch uns oder unsere Integrationspartner, bis die Prüfung in Ihrer Linie läuft</span>
                  </li>
              </ul>
            </div>
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-lg font-medium text-gray-900">Ob durch uns oder einen unserer Integrationspartner: Die Inbetriebnahme endet erst, wenn die automatisierte Prüfung in Ihrer Produktion läuft.</p>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="bg-white py-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Vorteile des IUNA Assembly Inspector</h2>
            <p className="mt-4 text-lg text-gray-600">
              Der IUNA Assembly Inspector bietet zahlreiche Vorteile für Ihre Produktion
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Maximale Präzision</h3>
              <p className="text-gray-600">
                Unsere KI-Modelle sind für höchste Präzision trainiert und liefern zuverlässige Inspektionsergebnisse.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Schnelle Integration</h3>
              <p className="text-gray-600">
                Unsere Systeme können nahtlos in bestehende Produktionslinien integriert werden.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Zuverlässige Ergebnisse</h3>
              <p className="text-gray-600">Konsistente Qualitätskontrolle durch objektive KI-basierte Inspektion.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Kosteneffizienz</h3>
              <p className="text-gray-600">
                Mit dem Assembly Inspector sparen Sie Arbeitszeit und Geld. Gleichzeitig sind die Kosten kalkulierbar
                und transparent.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                <Gauge className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Schnelle Taktzeiten</h3>
              <p className="text-gray-600">
                Sie nennen uns Ihre Taktzeit, wir legen das System darauf aus, zum Beispiel mit einer starken
                NVIDIA-GPU und einer schnellen Kameraanbindung.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                <Cpu className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Individuelle KI-Modelle</h3>
              <p className="text-gray-600">
                Unsere KI-Modelle werden individuell für Ihre spezifischen Anforderungen trainiert und optimiert.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="bg-gray-50 py-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Das intelligente Kamerasystem für Ihre Qualitätssicherung
          </h2>
          <div className="mt-6 prose prose-lg max-w-none text-gray-600">
            <p>
              Mit dem IUNA Assembly Inspector bieten wir Ihnen ein System, das flexibel in der Qualitätssicherung
              eingesetzt werden kann. Jeder Assembly Inspector wird individuell für Ihren Fertigungsprozess
              konfiguriert. Durch die optimale Abstimmung von Software und Hardware maximieren wir die Zuverlässigkeit
              der Inspektion.
            </p>
            <p>
              Für unseren Assembly Inspector kombinieren wir hochauflösende Industriekameras und maßgeschneiderte
              KI-Modelle. So können wir Ihnen automatisierte Prüfungen mit maximaler Präzision anbieten.
            </p>
          </div>
        </div>
      </section>

      {/* Areas of Application Section */}
      <section className="bg-white py-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Anwendungsbereiche</h2>
            <p className="mt-4 text-lg text-gray-600">
              Der IUNA Assembly Inspector bietet vielseitige Lösungen für eine breite Palette von Herausforderungen in
              der Qualitätssicherung in der Fertigung
            </p>
          </div>

          {/* Presence Check */}
          <div className="grid gap-16 items-center md:grid-cols-2 mb-20">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Anwesenheitsprüfung</h3>
              <p className="text-lg text-gray-600 mb-6">
                Unser Assembly Inspector zeichnet sich durch die Überprüfung der Anwesenheit kritischer Komponenten in
                komplexen Baugruppen aus. Das System kann selbst kleine Teile wie Muttern, Schrauben, Clips und
                Steckverbinder mit hoher Präzision erkennen.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Überprüfung von Muttern, Schrauben, Bolzen und Clips</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Erkennung fehlender oder falsch installierter Komponenten</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Inspektion mehrerer Merkmale in einem einzigen Zyklus</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Vermeidung kostspieliger Montagefehler und Nacharbeit</span>
                </li>
              </ul>
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-xl bg-gray-800 p-4">
              <Image
                src="/images/presence-check-rendering-camera-red.png"
                alt="IUNA Assembly Inspector - Anwesenheitsprüfung von Automobilkomponenten"
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Dimensional Measurement */}
          <div className="grid gap-16 items-center md:grid-cols-2 mb-20">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Dimensionale Messung</h3>
              <p className="text-lg text-gray-600 mb-6">
                Unser Assembly Inspector liefert präzise Maßmessungen kritischer Komponenten und stellt sicher, dass sie
                den exakten Spezifikationen entsprechen. Das System kann Abstände, Winkel, Durchmesser und andere
                geometrische Parameter mit Submillimeter-Genauigkeit messen.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Überprüfung von Maß- und Lagetoleranzen</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Messung von Lochabständen, Winkeln und Spalten</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Vergleich mit CAD-Spezifikationen</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Gleichzeitige Messung mehrerer Dimensionen in der Linie</span>
                </li>
              </ul>
            </div>
            <div className="order-1 md:order-2 relative rounded-lg overflow-hidden shadow-xl bg-gray-800 p-4">
              <Image
                src="/images/dimensional-measurement-rendering-measure-large.png"
                alt="IUNA Assembly Inspector - Dimensionale Messung von Automobilkomponenten"
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* OCR and Additional Applications */}
          <div className="grid gap-12 md:grid-cols-2 mt-12">
            {/* OCR */}
            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Optische Zeichenerkennung (OCR)</h3>
              <p className="text-lg text-gray-600 mb-6">
                Lesen und überprüfen Sie Texte, Seriennummern und Etiketten auf Bauteilen. Unser OCR-System verarbeitet
                verschiedene Schriftarten, Größen und Oberflächen mit hoher Genauigkeit.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Text- und Seriennummererkennung</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Unterstützung verschiedener Schriftarten und Oberflächen</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Etikettenverifizierung und Qualitätskontrolle</span>
                </li>
              </ul>
            </div>

            {/* Code Reading */}
            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Code-Erkennung</h3>
              <p className="text-lg text-gray-600 mb-6">
                Der Assembly Inspector liest und verifiziert zuverlässig QR-Codes, Datamatrix-Codes und Barcodes. Dies
                ermöglicht eine lückenlose Rückverfolgbarkeit und automatische Identifikation von Komponenten während
                des gesamten Produktionsprozesses.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Lesen von QR-Codes, Datamatrix-Codes und Barcodes</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Komponenten-Rückverfolgbarkeit während der Produktion</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Verifizierung der Code-Lesbarkeit und des Inhalts</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-gray-600">Integration mit MES- und ERP-Systemen</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* System Components Section */}
      <section className="bg-gray-50 py-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Systemarchitektur
            </span>
            <h2 className="text-4xl font-bold tracking-tight text-gray-900">
              Modulares Design für maximale Flexibilität
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Das Komplettsystem enthält alle Hardware- und Softwarekomponenten für eine zuverlässige visuelle
              Inspektion, alles aus einer Hand
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 items-start mb-16">
            {/* Left: Featured User Interface */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/5 rounded-2xl blur-2xl opacity-50"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
                <div className="bg-gray-900 px-4 py-2 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-gray-400 text-sm ml-2">IUNA Control Center</span>
                </div>
                <div className="relative aspect-video">
                  <Image
                    src="/images/ai-scanner-software.png"
                    alt="IUNA Assembly Inspector Benutzeroberfläche mit Inspektionsergebnissen"
                    fill
                    className="object-contain bg-gray-100"
                  />
                </div>
              </div>
            </div>

            {/* Right: Vision Software Description */}
            <div className="flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-primary font-medium mb-4">
                <Monitor className="h-5 w-5" />
                <span>Vision Software</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Intuitive Benutzeroberfläche</h3>
              <p className="text-gray-600 mb-6">
                Die Benutzeroberfläche wird direkt auf dem IUNA AI Server gehostet und kann über jeden Webbrowser
                von jedem PC mit Netzwerkverbindung zum Server aufgerufen werden. Keine zusätzliche Softwareinstallation
                erforderlich.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Eye className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Echtzeit-Visualisierung</h4>
                    <p className="text-sm text-gray-600">
                      Bediener sehen Inspektionsergebnisse sofort mit klaren OK/NOK-Statusanzeigen.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Sofortige Ergebnisse</h4>
                    <p className="text-sm text-gray-600">
                      Schnelle KI-Inferenz liefert Inspektionsergebnisse mit detaillierten Fehlerinformationen.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Globe className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Browserbasierter Zugriff</h4>
                    <p className="text-sm text-gray-600">
                      Zugriff von jedem vernetzten Gerät - keine Client-Software-Installation erforderlich.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hardware Components Grid */}
          <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            {/* Industrial Camera */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-6 p-6">
                <div className="relative w-28 h-28 flex-shrink-0">
                  <Image
                    src="/images/high-res-industrial-camera.webp"
                    alt="Hochauflösende Industriekamera für visuelle Inspektion"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 text-primary font-medium mb-2">
                    <Camera className="h-4 w-4" />
                    <span className="text-sm">Bilderfassung</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Industriekamera</h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>Hochauflösende Industriekameras</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>Inklusive Objektive und Montage</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* IUNA AI Server */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-6 p-6">
                <div className="relative w-28 h-28 flex-shrink-0">
                  <Image
                    src="/images/ai-station.png"
                    alt="IUNA AI Server für visuelle Inspektion"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 text-primary font-medium mb-2">
                    <Server className="h-4 w-4" />
                    <span className="text-sm">Verarbeitungseinheit</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">IUNA AI Server</h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>KI-Inferenz für Bildverarbeitung</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>Verfügbar im 19″ Rackgehäuse</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* PLC */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-6 p-6">
                <div className="relative w-28 h-28 flex-shrink-0">
                  <Image
                    src="/images/simatic-s7-plc.jpg"
                    alt="Siemens SIMATIC S7 SPS für Systemintegration"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 text-primary font-medium mb-2">
                    <Cpu className="h-4 w-4" />
                    <span className="text-sm">Steuereinheit</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">SPS</h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>PROFINET Simatic oder EtherNet/IP</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>Nahtlose Linienintegration</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Vision Light */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-6 p-6">
                <div className="relative w-28 h-28 flex-shrink-0">
                  <Image
                    src="/images/smart-vision-light.jpg"
                    alt="Smart Vision Light für optimale Beleuchtung"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 text-primary font-medium mb-2">
                    <Lightbulb className="h-4 w-4" />
                    <span className="text-sm">Beleuchtung</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Vision Light</h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>Industrielle LED-Beleuchtung</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>Optimale Bauteilsichtbarkeit</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flexible System Integration Options Section */}
      <section className="bg-white py-24">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Flexible Systemintegrationsoptionen</h2>
            <p className="mt-4 text-lg text-gray-600">
              Der IUNA Assembly Inspector lässt sich über die mitgelieferte SPS einfach in Ihre bestehende
              Produktionsumgebung integrieren. Wählen Sie aus drei flexiblen Kamerakonfigurationsoptionen, die zu Ihren
              spezifischen Produktionsanforderungen passen.
            </p>
          </div>

          {/* Image Slider */}
          <div className="relative max-w-5xl mx-auto">
            {integrationOptions.map((option, index) => (
              <div
                key={option.id}
                hidden={index !== currentSlide}
                className="relative bg-gray-100 rounded-lg overflow-hidden shadow-xl"
              >
                <div className="relative h-[400px] md:h-[500px]">
                  <Image
                    src={option.image}
                    alt={option.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="bg-white p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {index + 1}. {option.title}
                  </h3>
                  <p className="text-gray-600">{option.description}</p>
                </div>
              </div>
            ))}

            {/* Slider Controls */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
              aria-label="Vorheriges Bild"
            >
              <ChevronLeft className="h-6 w-6 text-gray-700" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
              aria-label="Nächstes Bild"
            >
              <ChevronRight className="h-6 w-6 text-gray-700" />
            </button>

            {/* Slide Indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {integrationOptions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-3 w-3 rounded-full transition-colors ${
                    index === currentSlide ? "bg-primary" : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Zu Bild ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* PLC and Robot Compatibility */}
          <div className="mt-16 grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">SPS-Kompatibilität</h3>
              <p className="text-gray-600 mb-4">
                Der IUNA Assembly Inspector unterstützt branchenübliche Kommunikationsprotokolle:
              </p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-600">PROFINET Simatic SPS</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-600">EtherNet/IP Allen-Bradley SPS</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Roboter-Kompatibilität</h3>
              <p className="text-gray-600 mb-4">Volle Unterstützung für alle großen Industrieroboter-Marken:</p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-600">KUKA</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-600">FANUC</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-600">ABB</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-600">Yaskawa</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-600">Universal Robots (UR)</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-600">Dobot</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Complete system from one source */}
          <div className="mt-12 max-w-4xl mx-auto bg-primary/10 p-8 rounded-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Alles aus einer Hand: schlüsselfertig in Ihre Linie</h3>
            <p className="text-gray-600 text-center mb-6">
              Wir liefern das komplette Hardware-Paket inklusive Industriekamera-Technologie und Zubehör wie Objektive
              und Stative, Lichtquellen, SPS und bei Bedarf das Gehäuse (Prüfzelle), zusammen mit der Prüfsoftware und
              den für Ihre Teile trainierten KI-Modellen. Die Inbetriebnahme in Ihrer Linie übernehmen wir oder unsere
              Integrationspartner, so erhalten Sie eine produktionsreife Prüfung, ohne eigenes KI- oder
              Bildverarbeitungs-Know-how aufbauen zu müssen.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white px-4 py-2 rounded-full text-sm text-gray-700 shadow-sm">Industriekameras</span>
              <span className="bg-white px-4 py-2 rounded-full text-sm text-gray-700 shadow-sm">
                Objektive & Stative
              </span>
              <span className="bg-white px-4 py-2 rounded-full text-sm text-gray-700 shadow-sm">Lichtquellen</span>
              <span className="bg-white px-4 py-2 rounded-full text-sm text-gray-700 shadow-sm">SPS-Integration</span>
              <span className="bg-white px-4 py-2 rounded-full text-sm text-gray-700 shadow-sm">Prüfzelle</span>
              <span className="bg-white px-4 py-2 rounded-full text-sm text-gray-700 shadow-sm">
                Inbetriebnahme vor Ort
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Process Section */}
      <section className="bg-gray-50 py-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Unser Implementierungsprozess</h2>
            <p className="mt-4 text-lg text-gray-600">
              Unser bewährter Implementierungsprozess gewährleistet eine reibungslose Integration des IUNA Assembly
              Inspector in Ihre Produktionsumgebung
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Bewertung des Anwendungsfalls</h3>
              <p className="text-gray-600">
                Wir analysieren Ihre Anforderungen und entwickeln ein maßgeschneidertes Lösungskonzept.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Systeminstallation</h3>
              <p className="text-gray-600">
                Wir installieren die komplette Hardware inkl. Industriekamera, IUNA AI Server, SPS, Lichttechnik
                und bei Bedarf Prüfzelle vor Ort.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">KI-Modell Anlernen & Konfiguration</h3>
              <p className="text-gray-600">
                Wir trainieren und konfigurieren die KI-Modelle speziell für Ihre Inspektionsaufgabe.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary">4</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Autonome Prüfung</h3>
              <p className="text-gray-600">
                Von nun an übernimmt der Assembly Inspector Ihre Inspektion vollautomatisch. Mit Hilfe der
                Benutzeroberfläche können Sie die Ergebnisse jederzeit verfolgen und auswerten.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProductFaq locale="de" product="assembly-inspector" />

      <UseCaseLinks locale="de" product="assembly-inspector" />

      {/* CTA Section */}
      <section className="bg-primary py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Bereit, Ihre Qualitätssicherung zu optimieren?
            </h2>
            <p className="mt-4 text-xl text-white/90">
              Kontaktieren Sie unser Team, um eine persönliche Demonstration des IUNA Assembly Inspector zu vereinbaren.
            </p>
            <div className="mt-10 flex flex-col justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Link href="/de/contact#schedule-consultation">
                <Button size="lg" variant="secondary">
                  Beratung vereinbaren
                </Button>
              </Link>
              <Link href="/de/contact#contact-form">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-300 bg-gray-200 text-gray-900 hover:bg-gray-300"
                >
                  Demo anfragen
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
