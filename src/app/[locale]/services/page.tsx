// Page de présentation des services de l’agence.
import type { Metadata } from "next"
import { useLocale, useTranslations } from "next-intl"
import { KkaLayout } from "@/components/site/KkaLayout"
import { getServiceData } from "@/lib/queries"
import { getLocalizedMetadata } from "@/lib/localized-metadata"
import type { Locale } from "@/data/schema"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return getLocalizedMetadata(locale, "services")
}

export default function ServicesPage() {
  const locale: Locale = useLocale() === "en" ? "en" : "fr"
  const t = useTranslations("services")
  const services = getServiceData()

  return (
    <KkaLayout>
      <section className="container mx-auto max-w-7xl overflow-x-hidden px-4 py-12 sm:py-16 lg:py-24">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t("eyebrow")}</p>
        <h1 className="mt-3 break-words font-display text-3xl font-extrabold sm:text-4xl lg:text-6xl">{t("heading")}</h1>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.id} className="rounded-xl border border-border p-6">
              <h2 className="font-display text-xl font-bold">{service.name[locale]}</h2>
              <p className="mt-3 text-muted-foreground">{service.description[locale]}</p>
            </article>
          ))}
        </div>
      </section>
    </KkaLayout>
  )
}
