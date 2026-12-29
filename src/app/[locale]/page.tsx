// Accueil KKA TRAVEL et composition des sections éditoriales.
import type { Metadata } from "next"
import { useLocale, useTranslations } from "next-intl"
import { KkaLayout } from "@/components/site/KkaLayout"
import { HeroSection } from "@/components/site/HeroSection"
import { PresentationSection } from "@/components/site/PresentationSection"
import { FeaturedDestinationsSection } from "@/components/site/FeaturedDestinationsSection"
import { ProcessSection } from "@/components/site/ProcessSection"
import { CTASection } from "@/components/site/CTASection"
import { getLocalizedMetadata } from "@/lib/localized-metadata"
import { getDestinationData, getSiteData } from "@/lib/queries"
import type { Locale } from "@/data/schema"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return getLocalizedMetadata(locale, "home")
}

export default function HomePage() {
  const locale: Locale = useLocale() === "en" ? "en" : "fr"
  const t = useTranslations("home")
  const common = useTranslations("common")
  const site = getSiteData()
  const rawDestinations = getDestinationData()

  const heroHighlights = site.businessAxes.map((axis) => ({
    id: axis.id,
    title: axis.name[locale],
    subtitle: t("businessTravelAndPurchasing"),
  }))

  const presentationPillars = [
    t("presentationPillar1"),
    t("presentationPillar2"),
    t("presentationPillar3"),
  ]

  const presentationServices = site.services.map((service) => ({
    id: service.id,
    name: service.name[locale],
  }))

  const featuredDestinations = rawDestinations.map((dest) => ({
    id: dest.id,
    imageUrl: dest.imageUrl,
    location: dest.location[locale],
    flag: dest.flag,
    stats: dest.stats[locale],
    href: dest.href,
    themeColor: dest.themeColor,
    ariaLabel: dest.location[locale],
  }))

  const processSteps = [
    {
      step: 1,
      label: t("processStep1Label"),
      title: t("processStep1Title"),
      description: t("processStep1Desc"),
    },
    {
      step: 2,
      label: t("processStep2Label"),
      title: t("processStep2Title"),
      description: t("processStep2Desc"),
    },
    {
      step: 3,
      label: t("processStep3Label"),
      title: t("processStep3Title"),
      description: t("processStep3Desc"),
    },
    {
      step: 4,
      label: t("processStep4Label"),
      title: t("processStep4Title"),
      description: t("processStep4Desc"),
    },
  ]

  return (
    <KkaLayout>
      <HeroSection
        badge={`${site.name[locale]} — ${site.contacts.address[locale]}`}
        title={site.slogans.primary[locale]}
        description={site.presentation[locale]}
        primaryCtaLabel={common("discoverServices")}
        primaryCtaHref="/services"
        secondaryCtaLabel={common("contactUs")}
        secondaryCtaHref="/contact"
        highlights={heroHighlights}
      />

      <PresentationSection
        eyebrow={t("presentationEyebrow")}
        title={t("presentationHeading")}
        description={site.presentation[locale]}
        pillars={presentationPillars}
        services={presentationServices}
        businessPriceLabel={site.pricing.businessPrice[locale]}
        ctaLabel={common("discoverServices")}
        ctaHref="/services"
        imageSrc="/assets/images/about/about.jpeg"
        imageAlt={t("presentationImageAlt")}
      />

      <FeaturedDestinationsSection
        title={t("featuredDestinationsHeading")}
        subtitle={t("featuredDestinationsSubtitle")}
        ctaLabel={common("requestQuote")}
        destinations={featuredDestinations}
      />

      <ProcessSection
        eyebrow={t("processEyebrow")}
        title={t("processHeading")}
        subtitle={t("processSubtitle")}
        steps={processSteps}
      />

      <CTASection
        badge={{ text: site.contacts.address[locale] }}
        title={t("ctaHeading")}
        description={t("ctaSubtitle")}
        action={{
          text: t("ctaButton"),
          href: "/contact",
          variant: "default",
        }}
      />
    </KkaLayout>
  )
}
