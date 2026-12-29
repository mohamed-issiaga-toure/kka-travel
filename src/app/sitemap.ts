import type { MetadataRoute } from "next"
import type { Locale } from "@/data/schema"
import { getSiteData } from "@/lib/queries"

const paths = ["", "/about", "/services", "/booking", "/blog", "/contact"] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const domain = getSiteData().domain
  if (domain === "[À FOURNIR]") {
    return []
  }

  const baseUrl = domain.includes("://") ? domain : `https://${domain}`
  const pageUrl = (locale: Locale, path: string) =>
    new URL(`/${locale}${path}`, baseUrl).toString()

  return paths.flatMap((path) => {
    const languages = {
      fr: pageUrl("fr", path),
      en: pageUrl("en", path),
    }

    return (["fr", "en"] as const).map((locale) => ({
      url: languages[locale],
      alternates: { languages },
      changeFrequency: path === "" || path === "/blog" ? "weekly" as const : "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    }))
  })
}
