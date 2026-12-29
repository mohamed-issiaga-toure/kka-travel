// Présentation de l’agence et de sa méthode d’accompagnement.
import type { Metadata } from "next"
import { useLocale, useTranslations } from "next-intl"
import { KkaLayout } from "@/components/site/KkaLayout"
import { AboutStory } from "@/components/site/AboutStory"
import TravelProcess from "@/components/site/TravelProcess"
import { getSiteData } from "@/lib/queries"
import { getLocalizedMetadata } from "@/lib/localized-metadata"
import type { Locale } from "@/data/schema"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return getLocalizedMetadata(locale, "about")
}

export default function AboutPage() {
  const locale: Locale = useLocale() === "en" ? "en" : "fr"
  const t = useTranslations("about")
  const site = getSiteData()
  const steps = [
    {
      title: t("processStep1Title"),
      description: t("processStep1Description"),
    },
    {
      title: t("processStep2Title"),
      description: t("processStep2Description"),
    },
    {
      title: t("processStep3Title"),
      description: t("processStep3Description"),
    },
    {
      title: t("processStep4Title"),
      description: t("processStep4Description"),
    },
  ]

  return (
    <KkaLayout>
      <AboutStory
        eyebrow={t("eyebrow")}
        heading={t("heading")}
        description={site.aboutPresentation[locale]}
      />
      <TravelProcess
        eyebrow={t("processEyebrow")}
        title={t("processHeading")}
        subtitle={t("processSubtitle")}
        steps={steps}
      />
    </KkaLayout>
  )
}
