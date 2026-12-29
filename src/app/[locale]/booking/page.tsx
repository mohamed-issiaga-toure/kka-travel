// Page de demande de réservation et de devis.
import type { Metadata } from "next"
import { useLocale, useTranslations } from "next-intl"
import { KkaLayout } from "@/components/site/KkaLayout"
import { getPackageData, getSiteData } from "@/lib/queries"
import { getLocalizedMetadata } from "@/lib/localized-metadata"
import type { Locale } from "@/data/schema"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return getLocalizedMetadata(locale, "booking")
}

export default function BookingPage() {
  const locale: Locale = useLocale() === "en" ? "en" : "fr"
  const t = useTranslations("booking")
  const common = useTranslations("common")
  const site = getSiteData()
  const packages = getPackageData()
  const primaryEmail =
    typeof site.contacts.primaryEmail === "string"
      ? site.contacts.primaryEmail
      : site.contacts.primaryEmail[locale]

  return (
    <KkaLayout>
      <section className="container mx-auto max-w-5xl overflow-x-hidden px-4 py-12 sm:py-16 lg:py-24">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t("eyebrow")}</p>
        <h1 className="mt-3 break-words font-display text-3xl font-extrabold sm:text-4xl lg:text-6xl">{t("heading")}</h1>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">{t("intro")}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border p-5">
            <h2 className="font-semibold">{t("phone")}</h2>
            <div className="mt-2 flex flex-col gap-1">
              {site.contacts.primaryPhones.map((phone) => (
                <a key={phone} className="text-primary" href={`tel:${phone.replace(/\s+/g, "")}`}>
                  {phone}
                </a>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-border p-5">
            <h2 className="font-semibold">{t("email")}</h2>
            <a className="mt-2 inline-block text-primary" href={`mailto:${primaryEmail}`}>
              {primaryEmail}
            </a>
          </div>
        </div>
        <div className="mt-12">
          <h2 className="font-display text-2xl font-bold">{t("packagesHeading")}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{common("exampleNotice")}</p>
          <p className="mt-1 text-sm text-muted-foreground">{site.pricing.currencyDecision[locale]}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {packages.map((item) => (
              <article key={item.id} className="rounded-xl border border-border p-5">
                <h3 className="font-semibold">{item.name[locale]}</h3>
                {item.durationDays !== null && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    {common("duration", { days: item.durationDays })}
                  </p>
                )}
                <p className="mt-2">{t("packagePrice")}: {item.priceLabel[locale]}</p>
                {item.requiresConfirmation && (
                  <p className="mt-2 text-xs text-muted-foreground">{t("packageNeedsConfirmation")}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </KkaLayout>
  )
}