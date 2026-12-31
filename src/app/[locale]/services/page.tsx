// Page de présentation des services de l’agence (Server Component).
import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { KkaLayout } from "@/components/site/KkaLayout"
import { HeroService } from "@/components/site/hero-service"
import { ServicesGrid, type ServiceCardItem } from "@/components/site/services-grid"
import { ServicesProcess, type ProcessStepItem } from "@/components/site/services-process"
import { ServicesCta } from "@/components/site/services-cta"
import { getLocalizedMetadata } from "@/lib/localized-metadata"
import siteData from "@/data/site.json"
import { SiteSchema, type Locale } from "@/data/schema"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return getLocalizedMetadata(locale, "services")
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  // Résolution sécurisée de la locale active pour next-intl
  const { locale } = await params
  const activeLocale: Locale = locale === "en" ? "en" : "fr"
  setRequestLocale(activeLocale)

  const t = await getTranslations({ locale: activeLocale, namespace: "servicesPage" })
  const site = SiteSchema.parse(siteData)

  // Mapping des services validés vers le format attendu par ServicesGrid (icônes résolues côté client via id)
  const serviceCards: ServiceCardItem[] = site.services.map((service) => ({
    id: service.id,
    title: service.name[activeLocale],
    description: service.description[activeLocale] ?? t("defaultServiceDescription"),
  }))

  const processSteps = t.raw("process.steps") as ProcessStepItem[]

  // Préparation des liens localisés et du numéro WhatsApp principal
  const contactHref = `/${activeLocale}/contact`
  const primaryPhone = site.contacts.primaryPhones[0] ?? "+224 610 55 25 87"

  return (
    <KkaLayout>
      <div className="w-full overflow-x-hidden">
        <HeroService
          trustBadge={{ text: t("hero.trustBadge") }}
          headline={{
            line1: t("hero.headlineLine1"),
            line2: t("hero.headlineLine2"),
          }}
          subtitle={t("hero.subtitle")}
          buttons={{
            primary: {
              text: t("hero.primaryCta"),
              href: contactHref,
            },
            secondary: {
              text: t("hero.secondaryCta"),
              href: "#services-grid",
            },
          }}
        />

        <ServicesGrid
          services={serviceCards}
          title={t("grid.title")}
          subtitle={t("grid.subtitle")}
          exploreLabel={t("grid.exploreLabel")}
          loadingLabel={t("grid.loadingLabel")}
        />

        <ServicesProcess
          badge={t("process.badge")}
          title={t("process.title")}
          subtitle={t("process.subtitle")}
          steps={processSteps}
        />

        <ServicesCta
          badge={t("cta.badge")}
          title={t("cta.title")}
          subtitle={t("cta.subtitle")}
          primaryButton={{
            label: t("cta.primaryLabel"),
            href: contactHref,
          }}
          whatsappButton={{
            label: t("cta.whatsappLabel"),
            phone: primaryPhone,
          }}
        />
      </div>
    </KkaLayout>
  )
}
