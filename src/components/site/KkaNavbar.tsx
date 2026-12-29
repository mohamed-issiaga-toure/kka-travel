"use client"

// Navigation responsive avec logo, sélecteur de langue et commande du thème.
import { useState } from "react"
import Image from "next/image"
import { Menu, Phone, X } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { Link, usePathname, useRouter } from "@/i18n/navigation"
import type { Locale, SiteData } from "@/data/schema"
import { ThemeToggle } from "@/components/site/ThemeToggle"

const locales: Locale[] = ["fr", "en"]
const links = [
  { key: "home", href: "/" },
  // { key: "about", href: "/about" },
  // { key: "services", href: "/services" },
  // { key: "booking", href: "/booking" },
  // { key: "blog", href: "/blog" },
  { key: "contact", href: "/contact" },
] as const

export function KkaNavbar({
  site,
  logoSrc = "/assets/images/nav-bar/logo.png",
}: {
  site: SiteData
  logoSrc?: string
}) {
  const pathname = usePathname()

  return (
    <KkaNavbarContent
      key={pathname}
      site={site}
      logoSrc={logoSrc}
      pathname={pathname}
    />
  )
}

function KkaNavbarContent({
  site,
  logoSrc = "/assets/images/nav-bar/logo.png",
  pathname,
}: {
  site: SiteData
  logoSrc?: string
  pathname: string
}) {
  const t = useTranslations("nav")
  const activeLocale = useLocale()
  const locale: Locale = activeLocale === "en" ? "en" : "fr"
  const router = useRouter()
  const phone = site.contacts.primaryPhones[0]
  const [isOpen, setIsOpen] = useState(false)

  function changeLocale(nextLocale: Locale) {
    if (nextLocale === locale) return
    setIsOpen(false)
    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <header className="sticky top-0 z-50 w-full gap-4 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <nav
        aria-label={t("label")}
        className="container mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6"
      >
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 text-foreground transition-colors hover:text-primary"
        >
          <span className="relative h-9 w-9 shrink-0 sm:h-10 sm:w-10">
            <Image
              src={logoSrc}
              alt={site.name[locale]}
              fill
              priority
              sizes="40px"
              className="object-contain"
            />
          </span>
          <span className="truncate font-display text-lg font-extrabold sm:text-2xl">
            {site.name[locale]}
          </span>
        </Link>

        <div className="hidden items-center gap-3 lg:flex xl:gap-6">
          {links.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-primary ${
                pathname === href ? "font-semibold text-primary" : "text-foreground/80"
              }`}
            >
              {t(key)}
            </Link>
          ))}
          {phone && (
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              aria-label={t("call")}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Phone aria-hidden="true" className="size-3.5" />
              <span>{phone}</span>
            </a>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <div
            role="group"
            aria-label={t("language")}
            className="flex items-center gap-0.5 rounded-lg border border-border bg-card p-0.5"
          >
            {locales.map((item) => (
              <button
                key={item}
                type="button"
                aria-label={item === "fr" ? t("switchToFrench") : t("switchToEnglish")}
                aria-pressed={locale === item}
                onClick={() => changeLocale(item)}
                className="rounded px-1.5 py-1 text-xs font-semibold transition-colors aria-pressed:bg-primary aria-pressed:text-primary-foreground sm:px-2"
              >
                {t(item === "fr" ? "french" : "english")}
              </button>
            ))}
          </div>

          <ThemeToggle toggleLabel={t("toggleTheme")} />

          <button
            type="button"
            aria-controls="mobile-navigation-menu"
            aria-expanded={isOpen}
            aria-label={isOpen ? t("closeMenu") : t("openMenu")}
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex items-center justify-center rounded-lg border border-border p-2 text-foreground transition-colors hover:bg-accent lg:hidden"
          >
            {isOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation-menu"
        hidden={!isOpen}
        className="border-t border-border bg-background px-4 py-6 shadow-xl lg:hidden"
      >
        <div className="flex flex-col gap-4">
          {links.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setIsOpen(false)}
              className={`text-base font-medium transition-colors hover:text-primary ${
                pathname === href ? "font-bold text-primary" : "text-foreground"
              }`}
            >
              {t(key)}
            </Link>
          ))}
          {phone && (
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              aria-label={t("call")}
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Phone aria-hidden="true" className="size-4" />
              <span>{phone}</span>
            </a>
          )}
        </div>
      </div>
    </header>
  )
}