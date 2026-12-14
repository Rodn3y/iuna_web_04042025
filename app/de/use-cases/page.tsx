import { UseCaseHub, hubCopy } from "@/components/use-case-hub"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: "/use-cases",
  locale: "de",
  title: hubCopy.de.metaTitle,
  description: hubCopy.de.metaDescription,
})

export default function UseCasesPage() {
  return <UseCaseHub locale="de" />
}
