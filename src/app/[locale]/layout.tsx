// Mise en page localisée avec pied de page et coordonnées de l’agence.
import { hasLocale } from "next-intl"
import { NextIntlClientProvider } from "next-intl"
import { notFound } from "next/navigation"
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server"
import { Footer } from "@/components/site/Footer"
import { MotionProvider } from "@/components/motion/MotionProvider"
import { WhatsAppButton } from "@/components/site/WhatsAppButton"
import { SiteSchema, type Locale } from "@/data/schema"
import siteData from "@/data/site.json"
import { routing } from "@/i18n/routing"

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  setRequestLocale(locale)
  const activeLocale: Locale = locale === "en" ? "en" : "fr"
  const site = SiteSchema.parse(siteData)
  const [messages, footerT, navT] = await Promise.all([
    getMessages(),
    getTranslations({ locale: activeLocale, namespace: "footer" }),
    getTranslations({ locale: activeLocale, namespace: "nav" }),
  ])
  const email =
    typeof site.contacts.primaryEmail === "string"
      ? site.contacts.primaryEmail
      : site.contacts.primaryEmail[activeLocale]
  const footerData = {
    name: site.name[activeLocale],
    slogan: site.slogans.primary[activeLocale],
    address: site.contacts.address[activeLocale],
    phones: site.contacts.primaryPhones,
    email,
    businessAxes: site.businessAxes.map((axis) => ({ id: axis.id, name: axis.name[activeLocale] })),
    services: site.services.map((service) => ({ id: service.id, name: service.name[activeLocale] })),
  }
  const footerLabels = {
    navigation: footerT("navigation"),
    home: navT("home"),
    about: navT("about"),
    services: navT("services"),
    booking: navT("booking"),
    contact: navT("contact"),
    businessAxes: footerT("businessAxes"),
    serviceList: footerT("services"),
    copyright: footerT("copyright", { year: new Date().getFullYear(), brand: site.name[activeLocale] }),
  }
  const whatsappPhone = site.contacts.primaryPhones[0]
  if (!whatsappPhone) throw new Error("Missing primary phone number in site data")

  return (
    <NextIntlClientProvider messages={messages}>
      <MotionProvider>
        <div className="flex min-h-dvh flex-col">
          <div className="flex-1">{children}</div>
          <Footer data={footerData} labels={footerLabels} />
        </div>
        <WhatsAppButton phone={whatsappPhone} label={navT("whatsapp")} />
      </MotionProvider>
    </NextIntlClientProvider>
  )
}