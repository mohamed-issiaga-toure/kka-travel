// Coordonnées et canaux de contact officiels de l’agence.
import type { Metadata } from "next"
import { useLocale, useTranslations } from "next-intl"
import { KkaLayout } from "@/components/site/KkaLayout"
import { getSiteData } from "@/lib/queries"
import { getLocalizedMetadata } from "@/lib/localized-metadata"
import type { Locale } from "@/data/schema"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return getLocalizedMetadata(locale, "contact")
}

export default function ContactPage() {
  const locale: Locale = useLocale() === "en" ? "en" : "fr"
  const t = useTranslations("contact")
  const site = getSiteData()
  const facebook = site.socialLinks[0]

  return (
    <KkaLayout>
      <section className="container mx-auto max-w-5xl overflow-x-hidden px-4 py-12 sm:py-16 lg:py-24">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t("eyebrow")}</p>
        <h1 className="mt-3 break-words font-display text-3xl font-extrabold sm:text-4xl lg:text-6xl">{t("heading")}</h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <article className="rounded-xl border border-border p-5">
            <h2 className="font-semibold">{t("phone")}</h2>
            <div className="mt-2 flex flex-col gap-1">
              {site.contacts.primaryPhones.map((phone) => (
                <a key={phone} className="text-primary" href={`tel:${phone.replace(/\s+/g, "")}`}>
                  {phone}
                </a>
              ))}
            </div>
          </article>
          <article className="rounded-xl border border-border p-5">
            <h2 className="font-semibold">{t("email")}</h2>
            <a className="mt-2 inline-block text-primary" href={`mailto:${site.contacts.primaryEmail}`}>
              {site.contacts.primaryEmail}
            </a>
          </article>
          <article className="rounded-xl border border-border p-5">
            <h2 className="font-semibold">{t("address")}</h2>
            <p className="mt-2 text-muted-foreground">{site.contacts.address[locale]}</p>
          </article>
          <article className="rounded-xl border border-border p-5">
            <h2 className="font-semibold">{facebook.label[locale]}</h2>
            <p className="mt-2 text-muted-foreground">{t("notPublished")}</p>
          </article>
        </div>
      </section>
    </KkaLayout>
  )
}
