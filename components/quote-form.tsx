"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Download, FileText, Paperclip, Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SetupSketch, type SetupId } from "@/components/setup-sketch"
import { NDA_PATH, QUESTIONNAIRE_PATH } from "@/components/budget-quote"
import type { Locale } from "@/lib/seo"
import {
  MAX_UPLOAD_BYTES,
  MAX_UPLOAD_FILES,
  OTHER_SUFFIX,
  UPLOAD_EXTENSIONS,
  isChoice,
  isMissing,
  quoteSteps,
  type ChoiceField,
  type InputField,
  type QuoteField,
  type QuoteValues,
  type SetupField,
} from "@/lib/quote-form"

// Loaded only on the last step, so nothing is requested from Google before that.
const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), { ssr: false }) as React.ComponentType<{
  sitekey: string
  hl?: string
  onChange: (value: string | null) => void
}>

const RECAPTCHA_SITE_KEY = "6Lc2tAArAAAAAIN9CObjWB7raxn0LfbJu-QHOhr0"
const DRAFT_KEY = "iuna-quote-form-draft"

const copy = {
  en: {
    step: "Step",
    of: "of",
    required: "required",
    optional: "Everything on this step is optional.",
    other: "Other / details",
    back: "Back",
    next: "Next",
    submit: "Send request",
    sending: "Sending…",
    missing: "Please fill in the marked fields.",
    captcha: "Please confirm that you are not a robot.",
    error: "That did not work. Please try again or write to sales@iuna.ai.",
    uploadTitle: "Photos, drawings and CAD files",
    uploadText:
      "Photos of the part and the welds help us most. Drawings with weld specification, a STEP model, examples of typical defects or a layout of the cell are welcome too.",
    uploadButton: "Select files",
    uploadDrop: "or drop them here",
    uploadLimit: "Up to 8 files, 4 MB in total. Photos are reduced in size automatically.",
    uploadLarge: "For larger files or videos, add a download link below or send them to sales@iuna.ai afterwards.",
    uploadTooLarge: "These files are too large together (4 MB in total). Please share a download link instead:",
    uploadType: "This file type is not supported:",
    uploadCount: "You can attach up to 8 files.",
    remove: "Remove",
    linkLabel: "Download link to further files (optional)",
    ndaLead: "Our NDA template (Word):",
    ndaLink: "Download NDA template",
    privacyLead: "We use your details only to answer this request and treat them confidentially. See our",
    privacyLink: "privacy policy",
    privacyPath: "/privacy-policy",
    successTitle: "Thank you, your request has been sent.",
    successText:
      "We will review your information and send you a budget quote with a proposed setup. If anything is unclear, we will get in touch by email.",
    successHome: "Back to the Weld Inspector",
    productPath: "/products/weld-inspector",
  },
  de: {
    step: "Schritt",
    of: "von",
    required: "Pflichtfeld",
    optional: "Alle Angaben in diesem Schritt sind freiwillig.",
    other: "Sonstiges / Details",
    back: "Zurück",
    next: "Weiter",
    submit: "Anfrage senden",
    sending: "Wird gesendet…",
    missing: "Bitte füllen Sie die markierten Felder aus.",
    captcha: "Bitte bestätigen Sie, dass Sie kein Roboter sind.",
    error: "Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an sales@iuna.ai.",
    uploadTitle: "Fotos, Zeichnungen und CAD-Dateien",
    uploadText:
      "Am meisten helfen uns Fotos des Bauteils und der Nähte. Gern auch Zeichnungen mit Schweißnahtangaben, ein STEP-Modell, Beispiele typischer Fehler oder ein Layout der Zelle.",
    uploadButton: "Dateien auswählen",
    uploadDrop: "oder hierher ziehen",
    uploadLimit: "Bis zu 8 Dateien, zusammen 4 MB. Fotos werden automatisch verkleinert.",
    uploadLarge: "Für größere Dateien oder Videos tragen Sie unten einen Download-Link ein oder senden sie anschließend an sales@iuna.ai.",
    uploadTooLarge: "Diese Dateien sind zusammen zu groß (maximal 4 MB). Bitte teilen Sie stattdessen einen Download-Link:",
    uploadType: "Dieser Dateityp wird nicht unterstützt:",
    uploadCount: "Sie können bis zu 8 Dateien anhängen.",
    remove: "Entfernen",
    linkLabel: "Download-Link zu weiteren Dateien (optional)",
    ndaLead: "Unsere NDA-Vorlage (Word, englisch):",
    ndaLink: "NDA-Vorlage herunterladen",
    privacyLead: "Wir verwenden Ihre Angaben nur, um diese Anfrage zu beantworten, und behandeln sie vertraulich. Details in der",
    privacyLink: "Datenschutzerklärung",
    privacyPath: "/de/privacy-policy",
    successTitle: "Vielen Dank, Ihre Anfrage ist bei uns eingegangen.",
    successText:
      "Wir sehen uns Ihre Angaben an und senden Ihnen ein Budgetangebot mit einem Vorschlag für den Aufbau. Bei Rückfragen melden wir uns per E-Mail.",
    successHome: "Zurück zum Weld Inspector",
    productPath: "/de/products/weld-inspector",
  },
}

function track(event: string, params: Record<string, unknown>) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", event, { form: "budget_quote_form", ...params })
  }
}

/** Shrinks large photos in the browser so several of them fit into one request. */
async function shrinkImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 400 * 1024) return file
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement("canvas")
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    const context = canvas.getContext("2d")
    if (!context) return file
    context.fillStyle = "#fff"
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.8))
    if (!blob || blob.size >= file.size) return file
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" })
  } catch {
    return file
  }
}

function formatSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} kB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

const inputClass =
  "w-full rounded-md border bg-white px-3 py-2.5 text-base text-gray-900 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
const spanClass = { 2: "sm:col-span-2", 3: "sm:col-span-3", 4: "sm:col-span-4", 6: "sm:col-span-6" }

export function QuoteForm({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const [values, setValues] = useState<QuoteValues>({})
  const [stepIndex, setStepIndex] = useState(0)
  const [reached, setReached] = useState(0)
  const [invalid, setInvalid] = useState<string[]>([])
  const [files, setFiles] = useState<File[]>([])
  const [fileMessage, setFileMessage] = useState("")
  const [dragging, setDragging] = useState(false)
  const [token, setToken] = useState<string | null>(null)
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")
  const [message, setMessage] = useState("")
  const topRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const started = useRef(false)
  const [restored, setRestored] = useState(false)

  const step = quoteSteps[stepIndex]
  const isLast = stepIndex === quoteSteps.length - 1
  const stepFields = step.groups.flatMap((group) => group.fields)
  const hasRequired = stepFields.some((field) => field.required)

  // Keep a draft for this browser tab, so a reload does not wipe a half filled form.
  useEffect(() => {
    try {
      const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null")
      if (draft && typeof draft === "object" && draft.values) {
        setValues(draft.values)
        const index = Math.min(Number(draft.step) || 0, quoteSteps.length - 1)
        setStepIndex(index)
        setReached(index)
      }
    } catch {}
    setRestored(true)
  }, [])

  useEffect(() => {
    if (!restored || status === "done") return
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ values, step: stepIndex }))
    } catch {}
  }, [restored, values, stepIndex, status])

  function update(id: string, value: string | string[]) {
    if (!started.current) {
      started.current = true
      track("form_start", {})
    }
    setValues((current) => ({ ...current, [id]: value }))
    setInvalid((current) => current.filter((item) => item !== id && item + OTHER_SUFFIX !== id))
  }

  function toggle(field: ChoiceField | SetupField, optionId: string) {
    const current = Array.isArray(values[field.id]) ? (values[field.id] as string[]) : []
    const picked = current.includes(optionId)
    if (field.type === "single") return update(field.id, picked ? [] : [optionId])
    update(field.id, picked ? current.filter((id) => id !== optionId) : [...current, optionId])
  }

  function goTo(index: number) {
    setStepIndex(index)
    setReached((current) => Math.max(current, index))
    setMessage("")
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  function validateStep(index: number): boolean {
    const missing = quoteSteps[index].groups
      .flatMap((group) => group.fields)
      .filter((field) => field.required && isMissing(field, values))
      .map((field) => field.id)
    setInvalid(missing)
    if (missing.length > 0) {
      setMessage(t.missing)
      document.getElementById(`quote-${missing[0]}`)?.scrollIntoView({ behavior: "smooth", block: "center" })
      return false
    }
    return true
  }

  function handleNext() {
    if (!validateStep(stepIndex)) return
    track("quote_form_step", { step: stepIndex + 2, step_name: quoteSteps[stepIndex + 1].id })
    goTo(stepIndex + 1)
  }

  async function addFiles(list: FileList | null) {
    if (!list) return
    setFileMessage("")
    const next = [...files]
    for (const original of Array.from(list)) {
      const extension = original.name.split(".").pop()?.toLowerCase() ?? ""
      if (!UPLOAD_EXTENSIONS.includes(extension)) {
        setFileMessage(`${t.uploadType} ${original.name}`)
        continue
      }
      if (next.length >= MAX_UPLOAD_FILES) {
        setFileMessage(t.uploadCount)
        break
      }
      const file = await shrinkImage(original)
      const total = next.reduce((sum, item) => sum + item.size, 0) + file.size
      if (total > MAX_UPLOAD_BYTES) {
        setFileMessage(`${t.uploadTooLarge} ${original.name}`)
        continue
      }
      next.push(file)
    }
    setFiles(next)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!isLast) return handleNext()
    for (let index = 0; index < quoteSteps.length; index++) {
      if (!validateStep(index)) {
        if (index !== stepIndex) setStepIndex(index)
        return
      }
    }
    if (!token) return setMessage(t.captcha)

    setStatus("sending")
    setMessage("")
    try {
      const body = new FormData()
      body.append("values", JSON.stringify(values))
      body.append("language", locale)
      body.append("page", new URLSearchParams(window.location.search).get("from") ?? "")
      body.append("recaptchaToken", token)
      files.forEach((file) => body.append("files", file, file.name))
      const response = await fetch("/api/quote-request", { method: "POST", body })
      if (!response.ok) throw new Error("Request failed")
      setStatus("done")
      try {
        sessionStorage.removeItem(DRAFT_KEY)
      } catch {}
      track("generate_lead", { files: files.length })
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    } catch {
      setStatus("idle")
      setMessage(t.error)
    }
  }

  function renderLabel(field: QuoteField, htmlFor?: string) {
    const Tag = htmlFor ? "label" : "p"
    return (
      <Tag {...(htmlFor ? { htmlFor } : {})} className="mb-1.5 block text-sm font-semibold text-gray-900">
        {field.label[locale]}
        {field.required && (
          <span className="ml-1 text-primary" title={t.required}>
            *
          </span>
        )}
      </Tag>
    )
  }

  function renderInput(field: InputField) {
    const id = `quote-${field.id}`
    const bad = invalid.includes(field.id)
    const shared = {
      id,
      name: field.id,
      value: (values[field.id] as string) ?? "",
      placeholder: field.placeholder?.[locale],
      autoComplete: field.autoComplete ?? "off",
      "aria-invalid": bad,
      "aria-required": field.required,
      className: `${inputClass} ${bad ? "border-primary ring-1 ring-primary" : "border-gray-300"}`,
    }
    return (
      <div key={field.id} className={`col-span-6 ${spanClass[field.span ?? 3]}`}>
        {renderLabel(field, id)}
        {field.type === "textarea" ? (
          <textarea {...shared} rows={3} onChange={(event) => update(field.id, event.target.value)} />
        ) : (
          <input {...shared} type={field.type} onChange={(event) => update(field.id, event.target.value)} />
        )}
      </div>
    )
  }

  function renderOther(field: ChoiceField) {
    const id = field.id + OTHER_SUFFIX
    return (
      <input
        type="text"
        name={id}
        aria-label={`${field.label[locale]}: ${t.other}`}
        placeholder={t.other}
        value={(values[id] as string) ?? ""}
        onChange={(event) => update(id, event.target.value)}
        className={`${inputClass} mt-2 border-gray-300 text-sm`}
      />
    )
  }

  function renderChoice(field: ChoiceField) {
    const picked = Array.isArray(values[field.id]) ? (values[field.id] as string[]) : []
    const bad = invalid.includes(field.id)
    return (
      <div key={field.id} id={`quote-${field.id}`} className="col-span-6" role="group" aria-label={field.label[locale]}>
        {renderLabel(field)}
        {field.hint && <p className="-mt-1 mb-2 text-sm text-gray-500">{field.hint[locale]}</p>}
        <div className={`flex flex-wrap gap-2 ${bad ? "rounded-md p-1 ring-1 ring-primary" : ""}`}>
          {field.options.map((option) => {
            const on = picked.includes(option.id)
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(field, option.id)}
                className={`flex items-center gap-2 rounded-md border px-3 py-2 text-left text-sm transition-colors ${
                  on ? "border-primary bg-primary/5 font-medium text-gray-900" : "border-gray-300 bg-white text-gray-700 hover:border-gray-500"
                }`}
              >
                <span
                  className={`flex h-4 w-4 flex-shrink-0 items-center justify-center border ${
                    field.type === "single" ? "rounded-full" : "rounded-sm"
                  } ${on ? "border-primary bg-primary text-white" : "border-gray-400 bg-white"}`}
                >
                  {on && <Check className="h-3 w-3" strokeWidth={3} />}
                </span>
                {option.label[locale]}
              </button>
            )
          })}
        </div>
        {field.other && renderOther(field)}
      </div>
    )
  }

  function renderSetup(field: SetupField) {
    const picked = Array.isArray(values[field.id]) ? (values[field.id] as string[]) : []
    return (
      <div key={field.id} id={`quote-${field.id}`} className="col-span-6" role="group" aria-label={field.label[locale]}>
        {renderLabel(field)}
        {field.hint && <p className="-mt-1 mb-2 text-sm text-gray-500">{field.hint[locale]}</p>}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {field.options.map((option) => {
            const on = picked.includes(option.id)
            const open = option.id === "open"
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(field, option.id)}
                className={`relative rounded-lg border-2 text-left transition-colors ${open ? "col-span-2 lg:col-span-4" : ""} ${
                  on ? "border-primary bg-primary/5" : "border-gray-200 bg-white hover:border-gray-400"
                }`}
              >
                {!open && (
                  <span className="block rounded-t-md bg-gray-100 px-3 py-2">
                    <SetupSketch setup={option.id as SetupId} className="mx-auto h-24 w-full max-w-[180px]" />
                  </span>
                )}
                <span className="flex items-start gap-2 px-3 py-3 text-sm text-gray-900">
                  <span
                    className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-sm border ${
                      on ? "border-primary bg-primary text-white" : "border-gray-400 bg-white"
                    }`}
                  >
                    {on && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span className={on ? "font-medium" : ""}>{option.label[locale]}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  function renderField(field: QuoteField) {
    if (field.type === "setup") return renderSetup(field)
    if (isChoice(field)) return renderChoice(field as ChoiceField)
    return renderInput(field)
  }

  if (status === "done") {
    return (
      <div ref={topRef} role="status" className="scroll-mt-28 rounded-lg border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" />
        <h2 className="mt-4 text-2xl font-bold text-gray-900">{t.successTitle}</h2>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">{t.successText}</p>
        <Button asChild size="lg" className="mt-8">
          <Link href={t.productPath}>{t.successHome}</Link>
        </Button>
      </div>
    )
  }

  const totalBytes = files.reduce((sum, file) => sum + file.size, 0)

  return (
    <div ref={topRef} className="scroll-mt-28 rounded-lg border border-gray-200 bg-white shadow-sm">
      {/* Progress */}
      <div className="border-b border-gray-200 px-5 py-5 sm:px-8">
        <ol className="flex gap-1.5 sm:gap-2">
          {quoteSteps.map((item, index) => {
            const current = index === stepIndex
            const available = index <= reached && !current
            return (
              <li key={item.id} className="min-w-0 flex-1">
                <button
                  type="button"
                  disabled={!available}
                  onClick={() => goTo(index)}
                  aria-current={current ? "step" : undefined}
                  className={`block w-full text-left ${available ? "cursor-pointer" : "cursor-default"}`}
                >
                  <span className={`block h-1.5 rounded-full ${index <= stepIndex ? "bg-primary" : index <= reached ? "bg-primary/40" : "bg-gray-200"}`} />
                  <span
                    className={`mt-2 hidden truncate text-xs sm:block ${
                      current ? "font-semibold text-gray-900" : available ? "text-gray-600 underline-offset-2 hover:underline" : "text-gray-400"
                    }`}
                  >
                    {index + 1}. {item.short[locale]}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
        <p className="mt-3 text-sm text-gray-500 sm:hidden">
          {t.step} {stepIndex + 1} {t.of} {quoteSteps.length}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="px-5 py-6 sm:px-8 sm:py-8">
        <p className="hidden text-sm text-gray-500 sm:block">
          {t.step} {stepIndex + 1} {t.of} {quoteSteps.length}
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:mt-1">{step.title[locale]}</h2>
        {step.intro && <p className="mt-2 max-w-3xl text-gray-600">{step.intro[locale]}</p>}
        {!hasRequired && <p className="mt-2 text-sm text-gray-500">{t.optional}</p>}

        {isLast && (
          <div className="mt-6">
            <p className="text-sm font-semibold text-gray-900">{t.uploadTitle}</p>
            <p className="mt-1 max-w-3xl text-sm text-gray-600">{t.uploadText}</p>
            <div
              onDragOver={(event) => {
                event.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {
                event.preventDefault()
                setDragging(false)
                addFiles(event.dataTransfer.files)
              }}
              className={`mt-3 rounded-lg border-2 border-dashed px-4 py-6 text-center ${dragging ? "border-primary bg-primary/5" : "border-gray-300 bg-gray-50"}`}
            >
              <Upload className="mx-auto h-7 w-7 text-gray-400" />
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-sm text-gray-600">
                <Button type="button" variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                  {t.uploadButton}
                </Button>
                <span>{t.uploadDrop}</span>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                accept={UPLOAD_EXTENSIONS.map((extension) => `.${extension}`).join(",")}
                onChange={(event) => addFiles(event.target.files)}
              />
              <p className="mt-3 text-xs text-gray-500">
                {t.uploadLimit} {t.uploadLarge}
              </p>
            </div>
            {fileMessage && (
              <p role="alert" className="mt-2 text-sm text-primary">
                {fileMessage}
              </p>
            )}
            {files.length > 0 && (
              <ul className="mt-3 space-y-2">
                {files.map((file, index) => (
                  <li key={`${file.name}-${index}`} className="flex items-center gap-3 rounded-md border border-gray-200 px-3 py-2 text-sm">
                    <Paperclip className="h-4 w-4 flex-shrink-0 text-gray-400" />
                    <span className="min-w-0 flex-1 truncate text-gray-900">{file.name}</span>
                    <span className="flex-shrink-0 text-gray-500">{formatSize(file.size)}</span>
                    <button
                      type="button"
                      aria-label={`${t.remove}: ${file.name}`}
                      onClick={() => setFiles((current) => current.filter((_, i) => i !== index))}
                      className="flex-shrink-0 text-gray-400 hover:text-primary"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
                <li className="text-xs text-gray-500">
                  {formatSize(totalBytes)} / {formatSize(MAX_UPLOAD_BYTES)}
                </li>
              </ul>
            )}
            <div className="mt-4">
              <label htmlFor="quote-fileLink" className="mb-1.5 block text-sm font-semibold text-gray-900">
                {t.linkLabel}
              </label>
              <input
                id="quote-fileLink"
                type="url"
                name="fileLink"
                placeholder="https://"
                value={(values.fileLink as string) ?? ""}
                onChange={(event) => update("fileLink", event.target.value)}
                className={`${inputClass} border-gray-300`}
              />
            </div>
          </div>
        )}

        {step.groups.map((group, index) => (
          <div key={index} className={index === 0 ? "mt-6" : "mt-8 border-t border-gray-200 pt-6"}>
            {group.title && <h3 className="mb-4 text-lg font-semibold text-gray-900">{group.title[locale]}</h3>}
            <div className="grid grid-cols-6 gap-x-4 gap-y-5">{group.fields.map(renderField)}</div>
          </div>
        ))}

        {isLast && (
          <>
            <p className="mt-3 flex flex-wrap items-center gap-x-2 text-sm text-gray-600">
              <FileText className="h-4 w-4 text-gray-400" />
              {t.ndaLead}
              <a href={NDA_PATH} download className="font-medium text-gray-900 underline hover:text-primary">
                {t.ndaLink}
              </a>
            </p>
            <div className="mt-8 min-h-[78px] overflow-hidden">
              <ReCAPTCHA
                sitekey={RECAPTCHA_SITE_KEY}
                hl={locale}
                onChange={(value: string | null) => {
                  setToken(value)
                  if (value) setMessage("")
                }}
              />
            </div>
          </>
        )}

        {message && (
          <p role="alert" className="mt-5 text-sm font-medium text-primary">
            {message}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-6">
          {stepIndex > 0 ? (
            <Button type="button" variant="outline" size="lg" onClick={() => goTo(stepIndex - 1)}>
              <ArrowLeft className="mr-1 h-4 w-4" />
              {t.back}
            </Button>
          ) : (
            <span />
          )}
          {isLast ? (
            <Button type="submit" size="lg" disabled={status === "sending"}>
              {status === "sending" ? t.sending : t.submit}
            </Button>
          ) : (
            <Button type="button" size="lg" onClick={handleNext}>
              {t.next}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          )}
        </div>

        {isLast && (
          <p className="mt-4 text-xs text-gray-500">
            {t.privacyLead}{" "}
            <Link href={t.privacyPath} className="underline hover:text-gray-900">
              {t.privacyLink}
            </Link>
            .
          </p>
        )}
      </form>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-gray-200 bg-gray-50 px-5 py-4 text-sm text-gray-600 sm:px-8">
        <Download className="h-4 w-4 text-gray-400" />
        <PdfNote locale={locale} />
      </div>
    </div>
  )
}

const pdfCopy = {
  en: { lead: "Need to pass it around internally first?", link: "Download the questionnaire as PDF", note: "(3 pages)" },
  de: { lead: "Möchten Sie den Fragebogen erst intern weitergeben?", link: "Fragebogen als PDF herunterladen", note: "(3 Seiten, englisch)" },
}

function PdfNote({ locale }: { locale: Locale }) {
  const t = pdfCopy[locale]
  return (
    <>
      {t.lead}
      <a
        href={QUESTIONNAIRE_PATH}
        download
        onClick={() => {
          if (typeof window.gtag === "function") {
            window.gtag("event", "file_download", {
              file_name: QUESTIONNAIRE_PATH.split("/").pop(),
              form: "budget_quote_questionnaire",
              page: "Request quote",
            })
          }
        }}
        className="font-medium text-gray-900 underline hover:text-primary"
      >
        {t.link}
      </a>
      {t.note}
    </>
  )
}
