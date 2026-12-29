import type { Metadata } from "next"
import { KkaLayout } from "@/components/site/KkaLayout"
import { ContactWithGlobe } from "@/components/site/ContactWithGlobe"
import { getLocalizedMetadata } from "@/lib/localized-metadata"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return getLocalizedMetadata(locale, "contact")
}

export default function ContactPage() {
  return (
    <KkaLayout>
      <ContactWithGlobe />
    </KkaLayout>
  )
}