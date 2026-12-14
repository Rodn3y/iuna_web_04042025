import { UseCaseHub, hubCopy } from "@/components/use-case-hub"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: "/use-cases",
  locale: "en",
  title: hubCopy.en.metaTitle,
  description: hubCopy.en.metaDescription,
})

export default function UseCasesPage() {
  return <UseCaseHub locale="en" />
}
