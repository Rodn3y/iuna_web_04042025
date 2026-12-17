import { QuotePage } from "@/components/quote-page"
import { QUOTE_PATHS } from "@/lib/quote-form"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: QUOTE_PATHS.en,
  localizedPaths: QUOTE_PATHS,
  locale: "en",
  title: "Request a Budget Quote for Automated Weld Inspection | IUNA AI",
  description:
    "Fill in our weld inspection questionnaire online: part, welds, cycle time and defects to detect. We send you a budget quote and a proposed setup.",
})

export default function RequestQuotePage() {
  return <QuotePage locale="en" />
}
