// Génère les métadonnées localisées (titre, description, Open Graph) de chaque page.
import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { LocaleSchema } from "@/data/schema"
import { getSiteData } from "@/lib/queries"

const pageKeys = {
  home: ["homeTitle", "homeDescription"],
  about: ["aboutTitle", "aboutDescription"],
  services: ["servicesTitle", "servicesDescription"],
  booking: ["bookingTitle", "bookingDescription"],
  blog: ["blogTitle", "blogDescription"],
  contact: ["contactTitle", "contactDescription"],
} as const

type PageKey = keyof typeof pageKeys

export async function getLocalizedMetadata(localeValue: string, page: PageKey): Promise<Metadata> {
  const parsed = LocaleSchema.safeParse(localeValue)
  if (!parsed.success) {
    return {}
  }

  const locale = parsed.data
  const t = await getTranslations({ locale, namespace: "metadata" })
  const [titleKey, descriptionKey] = pageKeys[page]
  const title = t(titleKey)
  const description = t(descriptionKey)
  const site = getSiteData()

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: site.name[locale],
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
  }
}